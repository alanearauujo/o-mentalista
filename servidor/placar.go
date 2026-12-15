package main

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
	"unicode"
)

// Limites por modo: pontuações acima disso são recusadas como impossíveis.
var limites = map[string]int{
	"surv":  200000,
	"camp":  60000,
	"pend":  500,
	"shell": 200,
	"lis":   1000,
}

const maxPorModo = 100

// Registro é uma linha do ranking.
type Registro struct {
	Nome   string `json:"nome"`
	Pontos int    `json:"pontos"`
	Data   string `json:"data"`
}

// Placar guarda os melhores de cada modo e salva tudo num arquivo JSON.
type Placar struct {
	mu      sync.Mutex
	modos   map[string][]Registro
	arquivo string
	agora   func() time.Time
}

// NovoPlacar abre o arquivo (se existir) ou começa vazio.
func NovoPlacar(arquivo string) (*Placar, error) {
	p := &Placar{modos: map[string][]Registro{}, arquivo: arquivo, agora: time.Now}
	if arquivo == "" {
		return p, nil
	}
	b, err := os.ReadFile(arquivo)
	if errors.Is(err, os.ErrNotExist) {
		return p, nil
	}
	if err != nil {
		return nil, err
	}
	if err := json.Unmarshal(b, &p.modos); err != nil {
		return nil, err
	}
	return p, nil
}

// LimparNome deixa só letras, números, espaço e _ . - e corta em 16 caracteres.
func LimparNome(s string) string {
	var b strings.Builder
	for _, r := range strings.TrimSpace(s) {
		if unicode.IsLetter(r) || unicode.IsDigit(r) || r == ' ' || r == '_' || r == '.' || r == '-' {
			b.WriteRune(r)
		}
	}
	out := []rune(strings.Join(strings.Fields(b.String()), " "))
	if len(out) > 16 {
		out = out[:16]
	}
	return string(out)
}

var (
	ErrModo   = errors.New("modo desconhecido")
	ErrNome   = errors.New("nome precisa ter de 2 a 16 caracteres")
	ErrPontos = errors.New("pontuação fora do limite")
)

// Enviar registra uma pontuação. Cada nome guarda só o seu melhor resultado por modo.
func (p *Placar) Enviar(modo, nome string, pontos int) (int, error) {
	lim, ok := limites[modo]
	if !ok {
		return 0, ErrModo
	}
	nome = LimparNome(nome)
	if len([]rune(nome)) < 2 {
		return 0, ErrNome
	}
	if pontos <= 0 || pontos > lim {
		return 0, ErrPontos
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	lista := p.modos[modo]
	achou := false
	for i := range lista {
		if strings.EqualFold(lista[i].Nome, nome) {
			achou = true
			if pontos > lista[i].Pontos {
				lista[i] = Registro{nome, pontos, p.agora().Format("2006-01-02")}
			}
		}
	}
	if !achou {
		lista = append(lista, Registro{nome, pontos, p.agora().Format("2006-01-02")})
	}
	sort.SliceStable(lista, func(i, j int) bool { return lista[i].Pontos > lista[j].Pontos })
	if len(lista) > maxPorModo {
		lista = lista[:maxPorModo]
	}
	p.modos[modo] = lista
	pos := 0
	for i, r := range lista {
		if strings.EqualFold(r.Nome, nome) {
			pos = i + 1
		}
	}
	return pos, p.salvar()
}

// Top devolve os primeiros colocados de um modo.
func (p *Placar) Top(modo string, limite int) ([]Registro, error) {
	if _, ok := limites[modo]; !ok {
		return nil, ErrModo
	}
	if limite <= 0 || limite > maxPorModo {
		limite = 10
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	lista := p.modos[modo]
	if len(lista) > limite {
		lista = lista[:limite]
	}
	out := make([]Registro, len(lista))
	copy(out, lista)
	return out, nil
}

// salvar grava num arquivo temporário e troca de nome, para nunca deixar o JSON pela metade.
func (p *Placar) salvar() error {
	if p.arquivo == "" {
		return nil
	}
	b, err := json.MarshalIndent(p.modos, "", " ")
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(p.arquivo), 0o755); err != nil {
		return err
	}
	tmp := p.arquivo + ".tmp"
	if err := os.WriteFile(tmp, b, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, p.arquivo)
}
