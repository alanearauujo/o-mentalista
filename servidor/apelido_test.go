package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestApelido(t *testing.T) {
	arm := NovoArmazemMemoria()
	c, _ := NovasContas(arm)
	c.Criar("Alane", "segredo123")
	c.Criar("duda", "segredo123")
	if c.Apelido("alane") != "Alane" {
		t.Fatal("sem apelido devia mostrar o nome")
	}
	if _, err := c.TrocarApelido("Alane", "Duda"); !errors.Is(err, ErrApelidoUso) {
		t.Fatal("não pode usar o nome de outra conta")
	}
	if n, err := c.TrocarApelido("Alane", "  Agente   Cho "); err != nil || n != "Agente Cho" {
		t.Fatalf("trocar: %q %v", n, err)
	}
	if _, err := c.TrocarApelido("duda", "agente cho"); !errors.Is(err, ErrApelidoUso) {
		t.Fatal("não pode repetir o apelido de outra conta")
	}
	if _, err := c.Criar("Agente Cho", "segredo123"); !errors.Is(err, ErrNomeEmUso) {
		t.Fatal("conta nova não pode ter o nome de um apelido")
	}
	if _, err := c.TrocarApelido("Alane", "x"); !errors.Is(err, ErrNome) {
		t.Fatal("apelido curto demais")
	}
	// o login não muda
	if n, err := c.Verificar("alane", "segredo123"); err != nil || n != "Alane" {
		t.Fatalf("login quebrou: %q %v", n, err)
	}
	// e sobrevive a reiniciar o servidor
	c2, _ := NovasContas(arm)
	if c2.Apelido("ALANE") != "Agente Cho" {
		t.Fatal("apelido não foi salvo")
	}
}

func TestApelidoNoPlacar(t *testing.T) {
	arm := NovoArmazemMemoria()
	semente := []byte(`{"camp":[{"nome":"Alane","pontos":9626,"data":"2026-12-15"},{"nome":"duda","pontos":8050,"data":"2026-12-15"}]}`)
	p, _ := NovoPlacar(arm, semente)
	c, _ := NovasContas(arm)
	c.Criar("Alane", "segredo123")
	as := Assinador{[]byte("segredo-de-teste-123456")}
	srv := httptest.NewServer(NovoServidor(Config{Placar: p, Progressos: NovosProgressos(arm), Contas: c, Assinador: as, Origens: []string{"*"}, JanelaPlacar: time.Millisecond, LimiteEntrar: 5, LimiteContas: 5}))
	defer srv.Close()
	tok := as.Emitir("Alane", time.Hour)
	pedir := func(metodo, rota, corpo string) (int, string) {
		req, _ := http.NewRequest(metodo, srv.URL+rota, bytes.NewBufferString(corpo))
		req.Header.Set("Authorization", "Bearer "+tok)
		r, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer r.Body.Close()
		var b bytes.Buffer
		b.ReadFrom(r.Body)
		return r.StatusCode, b.String()
	}
	if st, b := pedir("POST", "/api/apelido", `{"apelido":"Mentalista X"}`); st != 200 || !strings.Contains(b, "Mentalista X") {
		t.Fatalf("trocar: %d %s", st, b)
	}
	_, b := pedir("GET", "/api/placar?modo=camp", "")
	if strings.Contains(b, "Alane") || strings.Contains(b, "alane") || !strings.Contains(b, `"Mentalista X"`) {
		t.Fatalf("o ranking ainda mostra o login ou não mostra o apelido: %s", b)
	}
	// pontuação nova vai para o mesmo registro, com o apelido
	pedir("POST", "/api/placar", `{"modo":"camp","pontos":9999}`)
	top, _ := p.Top("camp", 10)
	if len(top) != 2 || top[0].Nome != "Mentalista X" || top[0].Pontos != 9999 {
		t.Fatalf("registro duplicado ou errado: %+v", top)
	}
	var eu map[string]string
	_, b = pedir("GET", "/api/eu", "")
	json.Unmarshal([]byte(b), &eu)
	if eu["apelido"] != "Mentalista X" {
		t.Fatalf("/api/eu: %v", eu)
	}
	// duda ainda não criou conta, mas o nome dela já está no ranking: ninguém pode pegar
	if st, _ := pedir("POST", "/api/apelido", `{"apelido":"DUDA"}`); st != 409 {
		t.Fatalf("pegou o nome de quem já está no ranking, deu %d", st)
	}
	// voltar para o próprio nome de login é permitido
	if st, _ := pedir("POST", "/api/apelido", `{"apelido":"Alane"}`); st != 200 {
		t.Fatalf("voltar ao próprio nome deu %d", st)
	}
}
