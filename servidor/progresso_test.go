package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestProgressoConflito(t *testing.T) {
	p := NovosProgressos(NovoArmazemMemoria())
	if _, ok, _ := p.Ler("Alane"); ok {
		t.Fatal("não devia existir ainda")
	}
	if _, err := p.Gravar("Alane", 0, Salvo{100, json.RawMessage(`{"xp":5}`)}); err != nil {
		t.Fatal(err)
	}
	// outro aparelho, ainda achando que o servidor está vazio
	atual, err := p.Gravar("alane", 0, Salvo{90, json.RawMessage(`{"xp":1}`)})
	if !errors.Is(err, ErrConflito) || atual.SalvoEm != 100 {
		t.Fatalf("esperava conflito com a versão 100, veio %v %v", atual.SalvoEm, err)
	}
	if _, err := p.Gravar("ALANE", 100, Salvo{200, json.RawMessage(`{"xp":9}`)}); err != nil {
		t.Fatal(err)
	}
	s, _, _ := p.Ler("Alane")
	if s.SalvoEm != 200 || string(s.Dados) != `{"xp":9}` {
		t.Fatalf("leu %v %s", s.SalvoEm, s.Dados)
	}
	for _, ruim := range []string{`[]`, `"x"`, `{quebrado`} {
		if _, err := p.Gravar("Alane", 200, Salvo{300, json.RawMessage(ruim)}); !errors.Is(err, ErrProgressoRuim) {
			t.Fatalf("aceitou %s", ruim)
		}
	}
	grande := append([]byte(`{"a":"`), bytes.Repeat([]byte("x"), tamanhoMaxProgresso)...)
	grande = append(grande, `"}`...)
	if _, err := p.Gravar("Alane", 200, Salvo{300, grande}); !errors.Is(err, ErrProgressoRuim) {
		t.Fatal("aceitou progresso grande demais")
	}
}

func TestProgressoHTTP(t *testing.T) {
	arm := NovoArmazemMemoria()
	p, _ := NovoPlacar(arm, nil)
	c, _ := NovasContas(arm)
	as := Assinador{[]byte("segredo-de-teste-123456")}
	srv := httptest.NewServer(NovoServidor(Config{Placar: p, Progressos: NovosProgressos(arm), Contas: c, Assinador: as, Origens: []string{"*"}, JanelaPlacar: time.Millisecond, LimiteEntrar: 5, LimiteContas: 5}))
	defer srv.Close()
	pedir := func(metodo, token, corpo string) (int, map[string]any) {
		req, _ := http.NewRequest(metodo, srv.URL+"/api/progresso", bytes.NewBufferString(corpo))
		if token != "" {
			req.Header.Set("Authorization", "Bearer "+token)
		}
		r, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer r.Body.Close()
		var m map[string]any
		_ = json.NewDecoder(r.Body).Decode(&m)
		return r.StatusCode, m
	}
	if st, _ := pedir("GET", "", ""); st != 401 {
		t.Fatalf("sem token devia dar 401, deu %d", st)
	}
	tok := as.Emitir("Alane", time.Hour)
	if st, m := pedir("GET", tok, ""); st != 200 || m["salvoEm"].(float64) != 0 {
		t.Fatalf("vazio: %d %v", st, m)
	}
	if st, _ := pedir("PUT", tok, `{"base":0,"salvoEm":10,"dados":{"xp":3}}`); st != 200 {
		t.Fatalf("gravar: %d", st)
	}
	if st, m := pedir("PUT", tok, `{"base":0,"salvoEm":11,"dados":{"xp":1}}`); st != 409 || m["salvoEm"].(float64) != 10 {
		t.Fatalf("conflito: %d %v", st, m)
	}
	// o progresso de uma conta não aparece para outra
	if _, m := pedir("GET", as.Emitir("duda", time.Hour), ""); m["salvoEm"].(float64) != 0 {
		t.Fatal("vazou progresso entre contas")
	}
	if _, m := pedir("GET", tok, ""); m["dados"].(map[string]any)["xp"].(float64) != 3 {
		t.Fatalf("leitura: %v", m)
	}
}
