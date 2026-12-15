package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestTop10EPosicao(t *testing.T) {
	arm := NovoArmazemMemoria()
	p, _ := NovoPlacar(arm, nil)
	c, _ := NovasContas(arm)
	for i := 1; i <= 25; i++ {
		p.EnviarConta("surv", fmt.Sprintf("jog%d", i), fmt.Sprintf("Jogador %d", i), i*100)
	}
	c.Criar("jog3", "segredo123")
	c.TrocarAvatar("jog3", "f2.c4.r1")
	as := Assinador{[]byte("segredo-de-teste-123456")}
	srv := httptest.NewServer(NovoServidor(Config{Placar: p, Progressos: NovosProgressos(arm), Contas: c, Assinador: as, Origens: []string{"*"}, JanelaPlacar: time.Millisecond, LimiteEntrar: 5, LimiteContas: 5}))
	defer srv.Close()
	ler := func(rota, tok string) (int, map[string]any, string) {
		req, _ := http.NewRequest("GET", srv.URL+rota, nil)
		if tok != "" {
			req.Header.Set("Authorization", "Bearer "+tok)
		}
		r, err := http.DefaultClient.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer r.Body.Close()
		var m map[string]any
		json.NewDecoder(r.Body).Decode(&m)
		j, _ := json.Marshal(m)
		return r.StatusCode, m, string(j)
	}
	_, m, corpo := ler("/api/placar?modo=surv&limite=100", "")
	if n := len(m["itens"].([]any)); n != 10 {
		t.Fatalf("a lista pública devia ter 10, tem %d", n)
	}
	if m["total"].(float64) != 25 || strings.Contains(corpo, "jog2") {
		t.Fatalf("total errado ou login vazou: %s", corpo)
	}
	// quem está fora do top 10 vê a própria posição
	_, m, _ = ler("/api/placar/eu?modo=surv", as.Emitir("jog3", time.Hour))
	if m["pos"].(float64) != 23 || m["pontos"].(float64) != 300 || m["total"].(float64) != 25 {
		t.Fatalf("posição: %v", m)
	}
	if st, _, _ := ler("/api/placar/eu?modo=surv", ""); st != 401 {
		t.Fatal("posição sem login devia dar 401")
	}
	_, m, _ = ler("/api/placar/eu?modo=lis", as.Emitir("jog3", time.Hour))
	if m["pos"].(float64) != 0 {
		t.Fatal("quem não pontuou devia vir com posição 0")
	}
	// avatar aparece no ranking
	for i := 1; i <= 30; i++ {
		p.EnviarConta("pend", fmt.Sprintf("x%d", i), fmt.Sprintf("X %d", i), 1)
	}
	p.EnviarConta("pend", "jog3", "Jogador 3", 400)
	_, _, corpo = ler("/api/placar?modo=pend", "")
	if !strings.Contains(corpo, `"avatar":"f2.c4.r1"`) {
		t.Fatalf("avatar não saiu no ranking: %s", corpo)
	}
	if err := c.TrocarAvatar("jog3", "<script>"); err == nil {
		t.Fatal("aceitou avatar inválido")
	}
}
