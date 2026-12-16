// Servidor do ranking online de O Mentalista.
//
//	GET  /saude                              verificação de funcionamento
//	GET  /api/placar?modo=surv&limite=10     melhores de um modo (público)
//	POST /api/conta   {"nome","senha"}       cria uma conta e devolve um token
//	POST /api/entrar  {"nome","senha"}       entra numa conta e devolve um token
//	GET  /api/eu                             confere o token (Authorization: Bearer)
//	GET  /api/placar/eu?modo=camp            posição de quem está logado (precisa de token)
//	POST /api/avatar {"avatar"}               salva o boneco da conta (precisa de token)
//	POST /api/apelido {"apelido"}             troca o nome que aparece no ranking (precisa de token)
//	POST /api/sair-todos                     derruba o login em todos os aparelhos (precisa de token)
//	POST /api/placar  {"modo","pontos"}      registra uma pontuação (precisa de token)
//	GET  /api/progresso                      progresso salvo da conta (precisa de token)
//	PUT  /api/progresso {"base","salvoEm","dados"} salva o progresso; 409 se outro aparelho salvou antes
//
// Variáveis de ambiente (nenhuma delas vai para o GitHub):
//
//	PORT                       porta (padrão 8080)
//	SEGREDO                    chave que assina os tokens de sessão
//	UPSTASH_REDIS_REST_URL     endereço do banco Upstash (armazenamento permanente)
//	UPSTASH_REDIS_REST_TOKEN   token do banco Upstash
//	DADOS                      pasta para guardar em arquivo quando não há Upstash (padrão dados)
//	ORIGENS                    origens liberadas no CORS, separadas por vírgula (padrão *)
package main

import (
	"crypto/rand"
	"crypto/subtle"
	_ "embed"
	"encoding/json"
	"errors"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"sync"
	"syscall"
	"time"
)

//go:embed semente.json
var semente []byte

const validadeSessao = 90 * 24 * time.Hour

// limitador: no máximo n ações por janela de tempo, por IP.
type limitador struct {
	mu     sync.Mutex
	marcas map[string][]time.Time
	n      int
	janela time.Duration
}

func novoLimitador(n int, janela time.Duration) *limitador {
	return &limitador{marcas: map[string][]time.Time{}, n: n, janela: janela}
}

func (l *limitador) permite(ip string) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	agora := time.Now()
	recentes := l.marcas[ip][:0]
	for _, t := range l.marcas[ip] {
		if agora.Sub(t) < l.janela {
			recentes = append(recentes, t)
		}
	}
	if len(recentes) >= l.n {
		l.marcas[ip] = recentes
		return false
	}
	l.marcas[ip] = append(recentes, agora)
	if len(l.marcas) > 20000 { // limpa só quem já saiu da janela, sem zerar os limites de todos
		for k, ts := range l.marcas {
			if agora.Sub(ts[len(ts)-1]) >= l.janela {
				delete(l.marcas, k)
			}
		}
	}
	return true
}

// ipDe usa o ÚLTIMO valor do X-Forwarded-For: é o que o proxy do Render acrescenta.
// Os anteriores vêm de quem fez o pedido e podem ser inventados para driblar os limites.
func ipDe(r *http.Request) string {
	if f := r.Header.Get("X-Forwarded-For"); f != "" {
		partes := strings.Split(f, ",")
		return strings.TrimSpace(partes[len(partes)-1])
	}
	h, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return h
}

func responder(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func erro(w http.ResponseWriter, status int, msg string) {
	responder(w, status, map[string]string{"erro": msg})
}

// Config agrupa o que o servidor precisa. Separado do main para os testes.
type Config struct {
	Placar       *Placar
	Progressos   *Progressos
	Contas       *Contas
	Assinador    Assinador
	Origens      []string
	JanelaPlacar time.Duration // intervalo mínimo entre envios do mesmo IP
	LimiteEntrar int           // tentativas de login por minuto por IP
	LimiteContas int           // contas novas por hora por IP
	Estatisticas *Estatisticas // nil = estatísticas desligadas
	StatsSenha   string        // senha da página de estatísticas (STATS_SENHA)
}

func NovoServidor(c Config) http.Handler {
	envios := novoLimitador(1, c.JanelaPlacar)
	logins := novoLimitador(c.LimiteEntrar, time.Minute)
	criacoes := novoLimitador(c.LimiteContas, time.Hour)
	loginsConta := novoLimitador(20, 10*time.Minute) // por conta, além do limite por IP
	gravacoes := novoLimitador(30, time.Minute)
	renomes := novoLimitador(5, time.Hour)

	lerCorpo := func(w http.ResponseWriter, r *http.Request, v any) bool {
		r.Body = http.MaxBytesReader(w, r.Body, 2048)
		if err := json.NewDecoder(r.Body).Decode(v); err != nil {
			erro(w, 400, "JSON inválido")
			return false
		}
		return true
	}
	quem := func(r *http.Request) (string, error) {
		h := r.Header.Get("Authorization")
		if !strings.HasPrefix(h, "Bearer ") {
			return "", ErrToken
		}
		t, err := c.Assinador.ler(strings.TrimPrefix(h, "Bearer "))
		if err != nil || t.V != c.Contas.Sessao(t.N) { // "sair de todos os aparelhos" muda a versão
			return "", ErrToken
		}
		return t.N, nil
	}
	sessao := func(w http.ResponseWriter, status int, nome string) {
		responder(w, status, map[string]string{"nome": nome, "apelido": c.Contas.Apelido(nome), "avatar": c.Contas.Avatar(nome), "token": c.Assinador.EmitirV(nome, c.Contas.Sessao(nome), validadeSessao)})
	}

	mux := http.NewServeMux()
	eventos := novoLimitador(120, time.Minute)
	tentativasStats := novoLimitador(10, time.Minute)
	mux.HandleFunc("POST /api/evento", func(w http.ResponseWriter, r *http.Request) {
		permitida := false
		for _, o := range c.Origens {
			if o = strings.TrimSpace(o); o == "*" || o == r.Header.Get("Origin") {
				permitida = true
			}
		}
		if c.Estatisticas == nil || !permitida || !eventos.permite(ipDe(r)) {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		r.Body = http.MaxBytesReader(w, r.Body, 512)
		var ev Evento
		if json.NewDecoder(r.Body).Decode(&ev) == nil {
			c.Estatisticas.Registrar(ev)
		}
		w.WriteHeader(http.StatusNoContent)
	})
	mux.HandleFunc("GET /api/estatisticas", func(w http.ResponseWriter, r *http.Request) {
		if c.Estatisticas == nil || c.StatsSenha == "" {
			erro(w, 503, "estatísticas desligadas: falta a STATS_SENHA no servidor")
			return
		}
		if !tentativasStats.permite(ipDe(r)) {
			erro(w, 429, "muitas tentativas, espere um minuto")
			return
		}
		dada := strings.TrimPrefix(r.Header.Get("Authorization"), "Bearer ")
		if subtle.ConstantTimeCompare([]byte(dada), []byte(c.StatsSenha)) != 1 {
			erro(w, 401, "senha errada")
			return
		}
		n, _ := strconv.Atoi(r.URL.Query().Get("dias"))
		if n < 1 || n > 90 {
			n = 30
		}
		responder(w, 200, map[string]any{"dias": c.Estatisticas.Resumo(n)})
	})
	mux.HandleFunc("GET /saude", func(w http.ResponseWriter, r *http.Request) {
		responder(w, 200, map[string]string{"status": "ok"})
	})
	mux.HandleFunc("GET /api/placar", func(w http.ResponseWriter, r *http.Request) {
		modo := r.URL.Query().Get("modo")
		limite, _ := strconv.Atoi(r.URL.Query().Get("limite"))
		itens, err := c.Placar.Top(modo, limite)
		if err != nil {
			erro(w, 400, err.Error())
			return
		}
		type publico struct {
			Nome   string `json:"nome"`
			Pontos int    `json:"pontos"`
			Data   string `json:"data"`
			Avatar string `json:"avatar,omitempty"`
		}
		out := make([]publico, len(itens))
		for i, it := range itens {
			out[i] = publico{it.Nome, it.Pontos, it.Data, ""}
			if it.Conta != "" {
				out[i].Avatar = c.Contas.Avatar(it.Conta) // o login nunca sai daqui
			}
		}
		responder(w, 200, map[string]any{"itens": out, "total": c.Placar.Total(modo)})
	})
	mux.HandleFunc("GET /api/placar/eu", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		pos, reg, total, err := c.Placar.Posicao(r.URL.Query().Get("modo"), nome)
		if err != nil {
			erro(w, 400, err.Error())
			return
		}
		responder(w, 200, map[string]any{"pos": pos, "pontos": reg.Pontos, "total": total})
	})
	mux.HandleFunc("POST /api/avatar", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		if !gravacoes.permite("v:" + strings.ToLower(nome)) {
			erro(w, 429, "calma, tente de novo daqui a pouco")
			return
		}
		var in struct{ Avatar string }
		if !lerCorpo(w, r, &in) {
			return
		}
		switch err := c.Contas.TrocarAvatar(nome, in.Avatar); {
		case errors.Is(err, ErrAvatar):
			erro(w, 400, err.Error())
		case errors.Is(err, ErrToken):
			erro(w, 401, err.Error())
		case err != nil:
			log.Printf("trocar avatar: %v", err)
			erro(w, 503, "não consegui salvar agora, tente de novo")
		default:
			responder(w, 200, map[string]string{"avatar": in.Avatar})
		}
	})
	mux.HandleFunc("POST /api/conta", func(w http.ResponseWriter, r *http.Request) {
		if !criacoes.permite(ipDe(r)) {
			erro(w, 429, "muitas contas criadas daqui, tente mais tarde")
			return
		}
		var in struct{ Nome, Senha string }
		if !lerCorpo(w, r, &in) {
			return
		}
		if c.Placar.NomeOcupado(in.Nome, "") { // pontuação antiga, sem conta: ninguém pode tomar
			erro(w, 409, ErrNomeEmUso.Error())
			return
		}
		nome, err := c.Contas.Criar(in.Nome, in.Senha)
		switch {
		case errors.Is(err, ErrNomeEmUso):
			erro(w, 409, err.Error())
		case errors.Is(err, ErrNome), errors.Is(err, ErrSenhaCurta):
			erro(w, 400, err.Error())
		case errors.Is(err, ErrContasCheio):
			erro(w, 503, err.Error())
		case err != nil:
			log.Printf("criar conta: %v", err)
			erro(w, 503, "não consegui salvar agora, tente de novo")
		default:
			sessao(w, 201, nome)
		}
	})
	mux.HandleFunc("POST /api/entrar", func(w http.ResponseWriter, r *http.Request) {
		if !logins.permite(ipDe(r)) {
			erro(w, 429, "muitas tentativas, espere um minuto")
			return
		}
		var in struct{ Nome, Senha string }
		if !lerCorpo(w, r, &in) {
			return
		}
		if !loginsConta.permite("c:" + strings.ToLower(LimparNome(in.Nome))) {
			erro(w, 429, "muitas tentativas nesta conta, espere alguns minutos")
			return
		}
		nome, err := c.Contas.Verificar(in.Nome, in.Senha)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		sessao(w, 200, nome)
	})
	mux.HandleFunc("GET /api/eu", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		responder(w, 200, map[string]string{"nome": nome, "apelido": c.Contas.Apelido(nome), "avatar": c.Contas.Avatar(nome)})
	})
	mux.HandleFunc("POST /api/sair-todos", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		if err := c.Contas.SairTodos(nome); err != nil {
			log.Printf("sair de todos: %v", err)
			erro(w, 503, "não consegui salvar agora, tente de novo")
			return
		}
		w.WriteHeader(http.StatusNoContent)
	})
	mux.HandleFunc("POST /api/apelido", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		if !renomes.permite("a:" + strings.ToLower(nome)) {
			erro(w, 429, "você já trocou o apelido muitas vezes, tente daqui a uma hora")
			return
		}
		var in struct{ Apelido string }
		if !lerCorpo(w, r, &in) {
			return
		}
		if c.Placar.NomeOcupado(in.Apelido, nome) {
			erro(w, 409, ErrApelidoUso.Error())
			return
		}
		novo, err := c.Contas.TrocarApelido(nome, in.Apelido)
		switch {
		case errors.Is(err, ErrApelidoUso):
			erro(w, 409, err.Error())
		case errors.Is(err, ErrNome):
			erro(w, 400, "o apelido precisa ter de 2 a 16 caracteres")
		case errors.Is(err, ErrToken):
			erro(w, 401, err.Error())
		case err != nil:
			log.Printf("trocar apelido: %v", err)
			erro(w, 503, "não consegui salvar agora, tente de novo")
		default:
			if err := c.Placar.Renomear(nome, novo); err != nil {
				log.Printf("renomear no placar: %v", err)
			}
			responder(w, 200, map[string]string{"apelido": novo})
		}
	})
	mux.HandleFunc("POST /api/placar", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		if !envios.permite(ipDe(r)) {
			erro(w, 429, "calma, um envio a cada poucos segundos")
			return
		}
		var in struct {
			Modo   string `json:"modo"`
			Pontos int    `json:"pontos"`
		}
		if !lerCorpo(w, r, &in) {
			return
		}
		pos, err := c.Placar.EnviarConta(in.Modo, nome, c.Contas.Apelido(nome), in.Pontos)
		switch {
		case errors.Is(err, ErrModo), errors.Is(err, ErrNome), errors.Is(err, ErrPontos):
			erro(w, 400, err.Error())
		case err != nil:
			log.Printf("salvar placar: %v", err)
			erro(w, 503, "não consegui salvar agora, tente de novo")
		default:
			responder(w, 201, map[string]any{"posicao": pos})
		}
	})
	mux.HandleFunc("GET /api/progresso", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		s, ok, err := c.Progressos.Ler(nome)
		switch {
		case err != nil:
			log.Printf("ler progresso: %v", err)
			erro(w, 503, "não consegui ler agora, tente de novo")
		case !ok:
			responder(w, 200, map[string]any{"salvoEm": 0})
		default:
			responder(w, 200, s)
		}
	})
	mux.HandleFunc("PUT /api/progresso", func(w http.ResponseWriter, r *http.Request) {
		nome, err := quem(r)
		if err != nil {
			erro(w, 401, err.Error())
			return
		}
		if !gravacoes.permite("p:" + strings.ToLower(nome)) {
			erro(w, 429, "salvando rápido demais, tente daqui a pouco")
			return
		}
		var in struct {
			Base    int64           `json:"base"`
			SalvoEm int64           `json:"salvoEm"`
			Dados   json.RawMessage `json:"dados"`
		}
		r.Body = http.MaxBytesReader(w, r.Body, tamanhoMaxProgresso+1024)
		if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
			erro(w, 400, "progresso grande demais ou inválido")
			return
		}
		s, err := c.Progressos.Gravar(nome, in.Base, Salvo{SalvoEm: in.SalvoEm, Dados: in.Dados})
		switch {
		case errors.Is(err, ErrConflito):
			responder(w, 409, s)
		case errors.Is(err, ErrProgressoRuim):
			erro(w, 400, err.Error())
		case err != nil:
			log.Printf("gravar progresso: %v", err)
			erro(w, 503, "não consegui salvar agora, tente de novo")
		default:
			responder(w, 200, map[string]int64{"salvoEm": s.SalvoEm})
		}
	})
	return cors(mux, c.Origens)
}

func cors(h http.Handler, origens []string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origem := r.Header.Get("Origin")
		for _, o := range origens {
			o = strings.TrimSpace(o)
			if o == "*" || o == origem {
				if o == "*" {
					w.Header().Set("Access-Control-Allow-Origin", "*")
				} else {
					w.Header().Set("Access-Control-Allow-Origin", origem)
					w.Header().Set("Vary", "Origin")
				}
				w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
				w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
				w.Header().Set("Access-Control-Max-Age", "86400")
				break
			}
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		h.ServeHTTP(w, r)
	})
}

func main() {
	porta := os.Getenv("PORT")
	if porta == "" {
		porta = "8080"
	}
	var arm Armazem
	if u, t := os.Getenv("UPSTASH_REDIS_REST_URL"), os.Getenv("UPSTASH_REDIS_REST_TOKEN"); u != "" && t != "" {
		arm = NovoArmazemUpstash(u, t)
	} else {
		pasta := os.Getenv("DADOS")
		if pasta == "" {
			pasta = "dados"
		}
		arm = ArmazemArquivo{pasta}
		log.Printf("AVISO: sem Upstash configurado, salvando em arquivo (no Render grátis isso se perde ao reiniciar)")
	}
	segredo := []byte(os.Getenv("SEGREDO"))
	if len(segredo) < 16 {
		segredo = make([]byte, 32)
		_, _ = rand.Read(segredo)
		log.Printf("AVISO: SEGREDO ausente ou curto; usando um temporário (todos precisarão entrar de novo após reiniciar)")
	}
	placar, err := NovoPlacar(arm, semente)
	if err != nil {
		log.Fatalf("não consegui ler o placar: %v", err)
	}
	contas, err := NovasContas(arm)
	if err != nil {
		log.Fatalf("não consegui ler as contas: %v", err)
	}
	origens := []string{"*"}
	if o := os.Getenv("ORIGENS"); o != "" {
		origens = strings.Split(o, ",")
	}
	stats := NovasEstatisticas(arm)
	go func() {
		for range time.Tick(30 * time.Second) {
			stats.Salvar()
		}
	}()
	go func() {
		sinal := make(chan os.Signal, 1)
		signal.Notify(sinal, syscall.SIGTERM, os.Interrupt)
		<-sinal
		stats.Salvar()
		os.Exit(0)
	}()
	h := NovoServidor(Config{Estatisticas: stats, StatsSenha: os.Getenv("STATS_SENHA"), Placar: placar, Progressos: NovosProgressos(arm), Contas: contas, Assinador: Assinador{segredo}, Origens: origens, JanelaPlacar: 3 * time.Second, LimiteEntrar: 8, LimiteContas: 5})
	srv := &http.Server{Addr: ":" + porta, Handler: h, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, WriteTimeout: 30 * time.Second, IdleTimeout: 60 * time.Second}
	log.Printf("ranking no ar na porta %s · armazenamento: %s · %d contas", porta, arm.Nome(), contas.Total())
	log.Fatal(srv.ListenAndServe())
}
