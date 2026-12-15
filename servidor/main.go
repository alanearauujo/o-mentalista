// Servidor do ranking online de O Mentalista.
//
//	GET  /api/placar?modo=surv&limite=10   melhores de um modo
//	POST /api/placar  {"modo","nome","pontos"} registra uma pontuação
//	GET  /saude                             verificação de funcionamento
//
// Variáveis de ambiente:
//
//	PORT      porta (padrão 8080)
//	DADOS     arquivo JSON do placar (padrão dados/placar.json)
//	ORIGENS   origens liberadas no CORS, separadas por vírgula (padrão *)
package main

import (
	"encoding/json"
	"log"
	"net"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

// limitador simples: um envio a cada 5 segundos por IP.
type limitador struct {
	mu     sync.Mutex
	ultimo map[string]time.Time
	janela time.Duration
}

func (l *limitador) permite(ip string) bool {
	l.mu.Lock()
	defer l.mu.Unlock()
	agora := time.Now()
	if t, ok := l.ultimo[ip]; ok && agora.Sub(t) < l.janela {
		return false
	}
	l.ultimo[ip] = agora
	if len(l.ultimo) > 10000 { // limpeza ocasional
		for k, t := range l.ultimo {
			if agora.Sub(t) > l.janela {
				delete(l.ultimo, k)
			}
		}
	}
	return true
}

func ipDe(r *http.Request) string {
	if f := r.Header.Get("X-Forwarded-For"); f != "" {
		return strings.TrimSpace(strings.Split(f, ",")[0])
	}
	h, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return h
}

func responder(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

// NovoServidor monta as rotas. Separado do main para os testes usarem.
func NovoServidor(p *Placar, origens []string, janela time.Duration) http.Handler {
	lim := &limitador{ultimo: map[string]time.Time{}, janela: janela}
	mux := http.NewServeMux()
	mux.HandleFunc("GET /saude", func(w http.ResponseWriter, r *http.Request) {
		responder(w, 200, map[string]string{"status": "ok"})
	})
	mux.HandleFunc("GET /api/placar", func(w http.ResponseWriter, r *http.Request) {
		limite, _ := strconv.Atoi(r.URL.Query().Get("limite"))
		itens, err := p.Top(r.URL.Query().Get("modo"), limite)
		if err != nil {
			responder(w, 400, map[string]string{"erro": err.Error()})
			return
		}
		responder(w, 200, map[string]any{"itens": itens})
	})
	mux.HandleFunc("POST /api/placar", func(w http.ResponseWriter, r *http.Request) {
		if !lim.permite(ipDe(r)) {
			responder(w, 429, map[string]string{"erro": "calma, um envio a cada poucos segundos"})
			return
		}
		var in struct {
			Modo   string `json:"modo"`
			Nome   string `json:"nome"`
			Pontos int    `json:"pontos"`
		}
		r.Body = http.MaxBytesReader(w, r.Body, 1024)
		if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
			responder(w, 400, map[string]string{"erro": "JSON inválido"})
			return
		}
		pos, err := p.Enviar(in.Modo, in.Nome, in.Pontos)
		if err != nil {
			responder(w, 400, map[string]string{"erro": err.Error()})
			return
		}
		responder(w, 201, map[string]any{"posicao": pos})
	})
	return cors(mux, origens)
}

func cors(h http.Handler, origens []string) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origem := r.Header.Get("Origin")
		for _, o := range origens {
			if o == "*" || o == origem {
				if o == "*" {
					w.Header().Set("Access-Control-Allow-Origin", "*")
				} else {
					w.Header().Set("Access-Control-Allow-Origin", origem)
					w.Header().Set("Vary", "Origin")
				}
				w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
				w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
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
	arquivo := os.Getenv("DADOS")
	if arquivo == "" {
		arquivo = "dados/placar.json"
	}
	origens := []string{"*"}
	if o := os.Getenv("ORIGENS"); o != "" {
		origens = strings.Split(o, ",")
	}
	p, err := NovoPlacar(arquivo)
	if err != nil {
		log.Fatalf("não consegui abrir o placar: %v", err)
	}
	srv := &http.Server{Addr: ":" + porta, Handler: NovoServidor(p, origens, 5*time.Second), ReadHeaderTimeout: 5 * time.Second}
	log.Printf("ranking no ar na porta %s, salvando em %s", porta, arquivo)
	log.Fatal(srv.ListenAndServe())
}
