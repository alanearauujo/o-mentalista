package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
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
	p, _ := NovoPlacar("")
	p.Enviar("surv", "Cho", 500)
	p.Enviar("surv", "Rigsby", 900)
	pos, err := p.Enviar("surv", "cho", 1200) // mesmo nome: atualiza o recorde
	if err != nil || pos != 1 {
		t.Fatalf("posicao %d err %v", pos, err)
	}
	p.Enviar("surv", "Cho", 100) // pior que o recorde: ignorado
	top, _ := p.Top("surv", 10)
	if len(top) != 2 || top[0].Pontos != 1200 || top[1].Nome != "Rigsby" {
		t.Fatalf("top inesperado: %+v", top)
	}
}

func TestLimites(t *testing.T) {
	p, _ := NovoPlacar("")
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

func TestPersistencia(t *testing.T) {
	arq := filepath.Join(t.TempDir(), "placar.json")
	p, _ := NovoPlacar(arq)
	p.Enviar("lis", "Lisbon", 42)
	q, err := NovoPlacar(arq)
	if err != nil {
		t.Fatal(err)
	}
	top, _ := q.Top("lis", 5)
	if len(top) != 1 || top[0].Pontos != 42 {
		t.Fatalf("não recarregou do arquivo: %+v", top)
	}
}

func TestHTTP(t *testing.T) {
	p, _ := NovoPlacar("")
	srv := httptest.NewServer(NovoServidor(p, []string{"https://alanearauujo.github.io"}, 50*time.Millisecond))
	defer srv.Close()

	req, _ := http.NewRequest("POST", srv.URL+"/api/placar", strings.NewReader(`{"modo":"pend","nome":"Van Pelt","pontos":17}`))
	req.Header.Set("Origin", "https://alanearauujo.github.io")
	res, err := http.DefaultClient.Do(req)
	if err != nil || res.StatusCode != 201 {
		t.Fatalf("POST: %v %v", err, res.StatusCode)
	}
	if res.Header.Get("Access-Control-Allow-Origin") != "https://alanearauujo.github.io" {
		t.Error("CORS não liberou a origem do jogo")
	}
	// segundo envio imediato do mesmo IP é barrado
	res2, _ := http.Post(srv.URL+"/api/placar", "application/json", strings.NewReader(`{"modo":"pend","nome":"Cho","pontos":3}`))
	if res2.StatusCode != 429 {
		t.Errorf("esperava 429, veio %d", res2.StatusCode)
	}
	res3, _ := http.Get(srv.URL + "/api/placar?modo=pend")
	var out struct{ Itens []Registro }
	json.NewDecoder(res3.Body).Decode(&out)
	if len(out.Itens) != 1 || out.Itens[0].Nome != "Van Pelt" {
		t.Fatalf("GET devolveu %+v", out)
	}
	res4, _ := http.Get(srv.URL + "/api/placar?modo=nada")
	if res4.StatusCode != 400 {
		t.Errorf("modo inválido deveria dar 400, deu %d", res4.StatusCode)
	}
}
