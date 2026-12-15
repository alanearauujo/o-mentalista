package main

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestLimparNome(t *testing.T) {
	casos := map[string]string{"  Alane  ": "Alane", "Jane<script>": "Janescript", "Teresa   Lisbon": "Teresa Lisbon", "abcdefghijklmnopqrstu": "abcdefghijklmnop", "João_7": "João_7"}
	for in, quer := range casos {
		if got := LimparNome(in); got != quer {
			t.Errorf("LimparNome(%q) = %q, queria %q", in, got, quer)
		}
	}
}

func TestEnviarETop(t *testing.T) {
	p, _ := NovoPlacar(NovoArmazemMemoria(), nil)
	p.Enviar("surv", "Cho", 500)
	p.Enviar("surv", "Rigsby", 900)
	pos, err := p.Enviar("surv", "cho", 1200)
	if err != nil || pos != 1 {
		t.Fatalf("posicao %d err %v", pos, err)
	}
	p.Enviar("surv", "Cho", 100)
	top, _ := p.Top("surv", 10)
	if len(top) != 2 || top[0].Pontos != 1200 || top[1].Nome != "Rigsby" {
		t.Fatalf("top inesperado: %+v", top)
	}
}

func TestLimites(t *testing.T) {
	p, _ := NovoPlacar(NovoArmazemMemoria(), nil)
	if _, err := p.Enviar("xadrez", "Jane", 10); err != ErrModo {
		t.Error("modo desconhecido deveria falhar")
	}
	if _, err := p.Enviar("pend", "J", 10); err != ErrNome {
		t.Error("nome curto deveria falhar")
	}
	if _, err := p.Enviar("pend", "Jane", 99999); err != ErrPontos {
		t.Error("pontuação impossível deveria falhar")
	}
}

func TestPersistenciaESemente(t *testing.T) {
	arm := ArmazemArquivo{t.TempDir()}
	p, err := NovoPlacar(arm, semente)
	if err != nil {
		t.Fatal(err)
	}
	if top, _ := p.Top("camp", 5); len(top) != 2 || top[0].Nome != "Alane" {
		t.Fatalf("semente não carregou: %+v", top)
	}
	p.Enviar("lis", "Lisbon", 500)
	q, _ := NovoPlacar(arm, nil) // reabre: tem que vir do arquivo, não da semente
	top, _ := q.Top("lis", 5)
	if len(top) != 3 || top[0].Nome != "Lisbon" {
		t.Fatalf("não recarregou do armazém: %+v", top)
	}
}

func TestContas(t *testing.T) {
	c, _ := NovasContas(NovoArmazemMemoria())
	if _, err := c.Criar("Alane", "123"); err != ErrSenhaCurta {
		t.Error("senha curta deveria falhar")
	}
	if n, err := c.Criar(" Alane ", "segredo123"); err != nil || n != "Alane" {
		t.Fatalf("criar: %q %v", n, err)
	}
	if _, err := c.Criar("alane", "outrasenha"); err != ErrNomeEmUso {
		t.Error("nome repetido (sem diferença de maiúsculas) deveria falhar")
	}
	if n, err := c.Verificar("ALANE", "segredo123"); err != nil || n != "Alane" {
		t.Fatalf("verificar: %q %v", n, err)
	}
	if _, err := c.Verificar("Alane", "errada"); err != ErrLoginErrado {
		t.Error("senha errada deveria falhar")
	}
	if _, err := c.Verificar("ninguem", "segredo123"); err != ErrLoginErrado {
		t.Error("nome inexistente deveria falhar igual à senha errada")
	}
	for _, u := range c.usuarios {
		if strings.Contains(string(u.Hash), "segredo123") || len(u.Sal) != 16 {
			t.Fatal("a senha não pode ser guardada em texto")
		}
	}
}

func TestToken(t *testing.T) {
	a := Assinador{[]byte("um-segredo-de-teste-bem-longo")}
	tk := a.Emitir("Alane", time.Hour)
	if n, err := a.Validar(tk); err != nil || n != "Alane" {
		t.Fatalf("token válido recusado: %v", err)
	}
	outro := Assinador{[]byte("outro-segredo-qualquer-longo")}
	if _, err := outro.Validar(tk); err == nil {
		t.Error("token de outro segredo deveria falhar")
	}
	falso := strings.Replace(tk, tk[:5], "eyJuI", 1)
	if _, err := a.Validar(falso + "x"); err == nil {
		t.Error("token adulterado deveria falhar")
	}
	if _, err := a.Validar(a.Emitir("Alane", -time.Minute)); err == nil {
		t.Error("token vencido deveria falhar")
	}
}

func TestUpstash(t *testing.T) {
	dados := map[string]string{}
	falso := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("Authorization") != "Bearer tok" {
			w.WriteHeader(401)
			io.WriteString(w, `{"error":"Unauthorized"}`)
			return
		}
		var cmd []string
		json.NewDecoder(r.Body).Decode(&cmd)
		switch cmd[0] {
		case "SET":
			dados[cmd[1]] = cmd[2]
			io.WriteString(w, `{"result":"OK"}`)
		case "GET":
			v, ok := dados[cmd[1]]
			if !ok {
				io.WriteString(w, `{"result":null}`)
				return
			}
			b, _ := json.Marshal(map[string]string{"result": v})
			w.Write(b)
		}
	}))
	defer falso.Close()
	a := NovoArmazemUpstash(falso.URL, "tok")
	if _, ok, err := a.Ler("x"); ok || err != nil {
		t.Fatalf("chave vazia: %v %v", ok, err)
	}
	if err := a.Gravar("x", []byte(`{"a":1}`)); err != nil {
		t.Fatal(err)
	}
	if b, ok, _ := a.Ler("x"); !ok || string(b) != `{"a":1}` {
		t.Fatalf("leu %q", b)
	}
	if _, ok := dados["mentalista:x"]; !ok {
		t.Error("as chaves deveriam ter o prefixo mentalista:")
	}
	if err := NovoArmazemUpstash(falso.URL, "errado").Gravar("x", nil); err == nil {
		t.Error("token errado deveria falhar")
	}
}

func TestHTTP(t *testing.T) {
	arm := NovoArmazemMemoria()
	p, _ := NovoPlacar(arm, nil)
	c, _ := NovasContas(arm)
	srv := httptest.NewServer(NovoServidor(Config{Placar: p, Progressos: NovosProgressos(NovoArmazemMemoria()), Contas: c, Assinador: Assinador{[]byte("segredo-de-teste-123456")}, Origens: []string{"https://alanearauujo.github.io"}, JanelaPlacar: 50 * time.Millisecond, LimiteEntrar: 3, LimiteContas: 5}))
	defer srv.Close()
	post := func(caminho, corpo, token string) (*http.Response, map[string]any) {
		req, _ := http.NewRequest("POST", srv.URL+caminho, strings.NewReader(corpo))
		req.Header.Set("Origin", "https://alanearauujo.github.io")
		if token != "" {
			req.Header.Set("Authorization", "Bearer "+token)
		}
		res, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		var m map[string]any
		json.NewDecoder(res.Body).Decode(&m)
		return res, m
	}

	// sem login não dá para enviar pontuação
	if res, _ := post("/api/placar", `{"modo":"pend","pontos":5}`, ""); res.StatusCode != 401 {
		t.Fatalf("envio sem token deveria dar 401, deu %d", res.StatusCode)
	}
	res, m := post("/api/conta", `{"nome":"Van Pelt","senha":"grace123"}`, "")
	if res.StatusCode != 201 || m["token"] == nil {
		t.Fatalf("criar conta: %d %v", res.StatusCode, m)
	}
	if res.Header.Get("Access-Control-Allow-Origin") != "https://alanearauujo.github.io" {
		t.Error("CORS não liberou a origem do jogo")
	}
	if res, _ := post("/api/conta", `{"nome":"van pelt","senha":"outra123"}`, ""); res.StatusCode != 409 {
		t.Errorf("nome repetido deveria dar 409, deu %d", res.StatusCode)
	}
	res, m = post("/api/entrar", `{"nome":"Van Pelt","senha":"grace123"}`, "")
	tok, _ := m["token"].(string)
	if res.StatusCode != 200 || tok == "" {
		t.Fatalf("entrar: %d %v", res.StatusCode, m)
	}
	// o nome do ranking vem do token, não do que o navegador mandar
	if res, _ := post("/api/placar", `{"modo":"pend","nome":"Outra Pessoa","pontos":17}`, tok); res.StatusCode != 201 {
		t.Fatalf("envio com token: %d", res.StatusCode)
	}
	if top, _ := p.Top("pend", 5); len(top) != 1 || top[0].Nome != "Van Pelt" {
		t.Fatalf("o envio deveria ir para Van Pelt: %+v", top)
	}
	if res, _ := post("/api/placar", `{"modo":"pend","pontos":18}`, tok); res.StatusCode != 429 {
		t.Errorf("envio imediato deveria dar 429, deu %d", res.StatusCode)
	}
	// tentativas de senha são limitadas
	for i := 0; i < 2; i++ {
		post("/api/entrar", `{"nome":"Van Pelt","senha":"errada"}`, "")
	}
	if res, _ := post("/api/entrar", `{"nome":"Van Pelt","senha":"errada"}`, ""); res.StatusCode != 429 {
		t.Errorf("excesso de tentativas deveria dar 429, deu %d", res.StatusCode)
	}
	// /api/eu confere o token
	req, _ := http.NewRequest("GET", srv.URL+"/api/eu", nil)
	req.Header.Set("Authorization", "Bearer "+tok)
	r2, _ := http.DefaultClient.Do(req)
	if r2.StatusCode != 200 {
		t.Errorf("/api/eu com token válido deu %d", r2.StatusCode)
	}
	// preflight do navegador libera o cabeçalho Authorization
	pre, _ := http.NewRequest("OPTIONS", srv.URL+"/api/placar", nil)
	pre.Header.Set("Origin", "https://alanearauujo.github.io")
	r3, _ := http.DefaultClient.Do(pre)
	if !strings.Contains(r3.Header.Get("Access-Control-Allow-Headers"), "Authorization") {
		t.Error("CORS precisa liberar Authorization")
	}
}
