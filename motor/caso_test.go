package main

import (
	"encoding/json"
	"testing"
)

// Todo caso gerado precisa ter exatamente um culpado dedutível, e ele tem que ser
// o culpado que o gerador escolheu.
func TestSolucaoUnica(t *testing.T) {
	for d := 1; d <= 3; d++ {
		for s := uint64(0); s < 3000; s++ {
			c := Gerar(s, d)
			nome, unico := Resolver(c)
			if !unico || nome != c.Fatos.Culpado {
				t.Fatalf("semente %d dificuldade %d: resolvido %q (único=%v), esperado %q", s, d, nome, unico, c.Fatos.Culpado)
			}
		}
	}
}

// Toda mentira aponta para uma prova que existe, e toda prova citada é única.
func TestMentirasTemProva(t *testing.T) {
	for d := 1; d <= 3; d++ {
		for s := uint64(0); s < 1000; s++ {
			c := Gerar(s, d)
			ids := map[string]bool{}
			for _, p := range c.Provas {
				if ids[p.ID] {
					t.Fatalf("semente %d: prova repetida %s", s, p.ID)
				}
				ids[p.ID] = true
			}
			for _, p := range c.Pessoas {
				for _, dep := range p.Depoimentos {
					if dep.Tipo == "m" && !ids[dep.Prova] {
						t.Fatalf("semente %d: mentira sem prova (%q)", s, dep.Fala)
					}
					if dep.Tipo != "m" && dep.Prova != "" {
						t.Fatalf("semente %d: só mentiras citam prova", s)
					}
					if dep.Leitura == "" || dep.Explicacao == "" {
						t.Fatalf("semente %d: depoimento incompleto", s)
					}
				}
			}
		}
	}
}

// A acusação traz o culpado como primeira opção, sem opções repetidas.
func TestAcusacao(t *testing.T) {
	for s := uint64(0); s < 1000; s++ {
		c := Gerar(s, 1+int(s%3))
		if c.Acusacao[0].Opcoes[0] != c.Fatos.Culpado {
			t.Fatalf("semente %d: culpado não é a primeira opção", s)
		}
		for _, q := range c.Acusacao {
			vistos := map[string]bool{}
			for _, o := range q.Opcoes {
				if vistos[o] {
					t.Fatalf("semente %d: opção repetida %q em %s", s, o, q.Rotulo)
				}
				vistos[o] = true
			}
		}
	}
}

// A mesma semente sempre gera o mesmo caso (o caso do dia depende disso).
func TestDeterminismo(t *testing.T) {
	if Gerar(42, 2).JSON() != Gerar(42, 2).JSON() {
		t.Fatal("mesma semente gerou casos diferentes")
	}
	if Gerar(42, 2).JSON() == Gerar(43, 2).JSON() {
		t.Fatal("sementes diferentes geraram o mesmo caso")
	}
}

// O JSON tem o formato que o jogo em TypeScript espera.
func TestFormatoJSON(t *testing.T) {
	var v struct {
		ID     string              `json:"id"`
		Rand   bool                `json:"rand"`
		Ev     [][3]string         `json:"ev"`
		People []Suspeito          `json:"people"`
		Acc    [][]json.RawMessage `json:"acc"`
		Out    string              `json:"out"`
	}
	if err := json.Unmarshal([]byte(Gerar(7, 3).JSON()), &v); err != nil {
		t.Fatal(err)
	}
	if !v.Rand || len(v.Ev) < 5 || len(v.People) != 5 || len(v.Acc) != 3 || v.Out == "" {
		t.Fatalf("formato inesperado: %+v", v)
	}
}

func BenchmarkGerar(b *testing.B) {
	for i := 0; i < b.N; i++ {
		_ = Gerar(uint64(i), 3).JSON()
	}
}
