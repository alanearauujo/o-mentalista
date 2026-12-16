package main

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestIPUsaUltimoDoProxy(t *testing.T) {
	r := httptest.NewRequest("GET", "/", nil)
	r.Header.Set("X-Forwarded-For", "1.2.3.4, 9.9.9.9")
	if ip := ipDe(r); ip != "9.9.9.9" {
		t.Fatalf("devia usar o IP que o proxy acrescentou, deu %q", ip)
	}
}

func TestLimitadorNaoZeraQuemEstaNaJanela(t *testing.T) {
	l := novoLimitador(1, time.Hour)
	l.permite("alvo")
	for i := 0; i < 20001; i++ {
		l.marcas[string(rune(i))+"x"] = []time.Time{time.Now().Add(-2 * time.Hour)}
	}
	l.permite("outro") // passa de 20000 e dispara a limpeza
	if l.permite("alvo") {
		t.Fatal("a limpeza zerou o limite de quem ainda está na janela")
	}
	if len(l.marcas) > 10 {
		t.Fatalf("marcas velhas não foram limpas: %d", len(l.marcas))
	}
}

func TestSegurancaHTTP(t *testing.T) {
	arm := NovoArmazemMemoria()
	p, _ := NovoPlacar(arm, []byte(`{"camp":[{"nome":"duda","pontos":8050,"data":"2026-12-15"}]}`))
	c, _ := NovasContas(arm)
	c.Criar("Alane", "segredo123")
	as := Assinador{[]byte("segredo-de-teste-123456")}
	srv := httptest.NewServer(NovoServidor(Config{Placar: p, Progressos: NovosProgressos(arm), Contas: c, Assinador: as, Origens: []string{"*"}, JanelaPlacar: time.Millisecond, LimiteEntrar: 100, LimiteContas: 100}))
	defer srv.Close()
	pedir := func(metodo, rota, tok, corpo, ip string) (int, map[string]any) {
		req, _ := http.NewRequest(metodo, srv.URL+rota, bytes.NewBufferString(corpo))
		if tok != "" {
			req.Header.Set("Authorization", "Bearer "+tok)
		}
		if ip != "" {
			req.Header.Set("X-Forwarded-For", ip)
		}
		r, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer r.Body.Close()
		var m map[string]any
		json.NewDecoder(r.Body).Decode(&m)
		return r.StatusCode, m
	}

	// nome que já está no ranking sem conta não pode virar conta nova
	if st, _ := pedir("POST", "/api/conta", "", `{"nome":"Duda","senha":"segredo123"}`, ""); st != 409 {
		t.Fatalf("tomou a pontuação antiga de outra pessoa, deu %d", st)
	}

	// sair de todos os aparelhos derruba os tokens antigos
	_, m := pedir("POST", "/api/entrar", "", `{"nome":"alane","senha":"segredo123"}`, "")
	tok, _ := m["token"].(string)
	if st, _ := pedir("GET", "/api/eu", tok, "", ""); st != 200 {
		t.Fatalf("token novo não vale: %d", st)
	}
	if st, _ := pedir("POST", "/api/sair-todos", tok, "", ""); st != 204 {
		t.Fatalf("sair-todos deu %d", st)
	}
	if st, _ := pedir("GET", "/api/eu", tok, "", ""); st != 401 {
		t.Fatalf("token antigo continuou valendo: %d", st)
	}
	_, m = pedir("POST", "/api/entrar", "", `{"nome":"alane","senha":"segredo123"}`, "")
	if st, _ := pedir("GET", "/api/eu", m["token"].(string), "", ""); st != 200 {
		t.Fatalf("login depois de sair-todos não vale: %d", st)
	}

	// trocar o IP inventado não dribla o limite por conta
	bloqueou := false
	for i := 0; i < 25; i++ {
		if st, _ := pedir("POST", "/api/entrar", "", `{"nome":"alane","senha":"errada99"}`, string(rune('a'+i))+", 5.5.5.5"); st == 429 {
			bloqueou = true
			break
		}
	}
	if !bloqueou {
		t.Fatal("chutes de senha numa conta nunca foram barrados")
	}
}
