package main

import (
	"bytes"
	"encoding/json"
	"net/http/httptest"
	"testing"
	"time"
)

func TestEstatisticas(t *testing.T) {
	arm := NovoArmazemMemoria()
	st := NovasEstatisticas(arm)
	st.hoje = func() string { return "2026-12-15" }
	srv := NovoServidor(Config{Estatisticas: st, StatsSenha: "segredo-teste", Placar: mustPlacar(t, arm), Progressos: NovosProgressos(arm), Contas: mustContas(t, arm), Assinador: Assinador{[]byte("0123456789abcdef0123")}, Origens: []string{"*"}, JanelaPlacar: time.Second, LimiteEntrar: 8, LimiteContas: 5})
	envia := func(ev Evento) int {
		b, _ := json.Marshal(ev)
		req := httptest.NewRequest("POST", "/api/evento", bytes.NewReader(b))
		req.Header.Set("Content-Type", "text/plain;charset=UTF-8")
		rec := httptest.NewRecorder()
		srv.ServeHTTP(rec, req)
		return rec.Code
	}
	for i := 0; i < 3; i++ {
		envia(Evento{T: "visita", V: "abcdef123456", L: "pt", D: "cel"})
	}
	envia(Evento{T: "visita", V: "zzzzzzzz9999", L: "en", D: "pc"})
	envia(Evento{T: "modo", V: "hist"})
	envia(Evento{T: "cap", V: "jl1"})
	envia(Evento{T: "cap", V: "<script>"})
	envia(Evento{T: "tempo", S: 120})
	st.Salvar()
	if _, ok, _ := arm.Ler("stats:2026-12-15"); !ok {
		t.Fatal("não salvou o dia")
	}
	pedir := func(senha string) *httptest.ResponseRecorder {
		req := httptest.NewRequest("GET", "/api/estatisticas?dias=7", nil)
		req.Header.Set("Authorization", "Bearer "+senha)
		rec := httptest.NewRecorder()
		srv.ServeHTTP(rec, req)
		return rec
	}
	if pedir("errada").Code != 401 {
		t.Fatal("aceitou senha errada")
	}
	rec := pedir("segredo-teste")
	var out struct{ Dias []DiaResumo }
	_ = json.Unmarshal(rec.Body.Bytes(), &out)
	if len(out.Dias) != 7 {
		t.Fatalf("dias = %d", len(out.Dias))
	}
	h := out.Dias[6]
	if h.Visitas != 4 || h.Pessoas != 2 || h.Idioma["pt"] != 3 || h.Disp["pc"] != 1 || h.Modos["hist"] != 1 || h.Caps["jl1"] != 1 || len(h.Caps) != 1 || h.TempoSeg != 120 {
		t.Fatalf("resumo errado: %+v", h)
	}
	// recarrega do armazém, como depois de reiniciar
	st2 := NovasEstatisticas(arm)
	st2.hoje = func() string { return "2026-12-15" }
	if r := st2.Resumo(1)[0]; r.Pessoas != 2 || r.Visitas != 4 {
		t.Fatalf("depois de reiniciar: %+v", r)
	}
}

func mustPlacar(t *testing.T, arm Armazem) *Placar {
	p, err := NovoPlacar(arm, nil)
	if err != nil {
		t.Fatal(err)
	}
	return p
}
func mustContas(t *testing.T, arm Armazem) *Contas {
	c, err := NovasContas(arm)
	if err != nil {
		t.Fatal(err)
	}
	return c
}
