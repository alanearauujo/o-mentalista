package main

import (
	"encoding/json"
	"errors"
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

// Guardamos muita gente por modo, mas a lista pública mostra só o top 10.
// Quem está logado vê a própria posição à parte (Posicao).
const (
	maxPorModo = 5000
	topPublico = 10
)

// Registro é uma linha do ranking.
type Registro struct {
	Nome   string `json:"nome"`
	Pontos int    `json:"pontos"`
	Data   string `json:"data"`
	Conta  string `json:"conta,omitempty"` // login dono do registro; nunca sai na API
}

// pertence diz se o registro é da conta (em minúsculas). Registros antigos não
// têm conta gravada e são reconhecidos pelo nome.
func (r Registro) pertence(conta string) bool {
	if r.Conta != "" {
		return r.Conta == conta
	}
	return strings.ToLower(r.Nome) == conta
}

// Placar guarda os melhores de cada modo no Armazem (arquivo local ou Upstash).
type Placar struct {
	mu    sync.Mutex
	modos map[string][]Registro
	arm   Armazem
	agora func() time.Time
}

// NovoPlacar carrega o ranking do armazém. Se ele estiver vazio, usa a semente
// (as pontuações que já existiam antes do armazenamento permanente).
func NovoPlacar(arm Armazem, semente []byte) (*Placar, error) {
	p := &Placar{modos: map[string][]Registro{}, arm: arm, agora: time.Now}
	b, ok, err := arm.Ler("placar")
	if err != nil {
		return nil, err
	}
	if !ok && len(semente) > 0 {
		b, ok = semente, true
		defer p.salvar()
	}
	if ok {
		if err := json.Unmarshal(b, &p.modos); err != nil {
			return nil, err
		}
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
	return p.EnviarConta(modo, nome, nome, pontos)
}

// EnviarConta registra a pontuação da conta, mostrada com o apelido dela.
func (p *Placar) EnviarConta(modo, conta, nome string, pontos int) (int, error) {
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
	conta = strings.ToLower(LimparNome(conta))
	p.mu.Lock()
	defer p.mu.Unlock()
	lista := p.modos[modo]
	achou := false
	for i := range lista {
		if lista[i].pertence(conta) {
			achou = true
			lista[i].Nome, lista[i].Conta = nome, conta
			if pontos > lista[i].Pontos {
				lista[i].Pontos, lista[i].Data = pontos, p.agora().Format("2006-01-02")
			}
		}
	}
	if !achou {
		lista = append(lista, Registro{nome, pontos, p.agora().Format("2006-01-02"), conta})
	}
	sort.SliceStable(lista, func(i, j int) bool { return lista[i].Pontos > lista[j].Pontos })
	if len(lista) > maxPorModo {
		lista = lista[:maxPorModo]
	}
	p.modos[modo] = lista
	pos := 0
	for i, r := range lista {
		if r.pertence(conta) && pos == 0 {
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
	if limite <= 0 || limite > topPublico {
		limite = topPublico
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	lista := p.modos[modo]
	if len(lista) > limite {
		lista = lista[:limite]
	}
	out := make([]Registro, len(lista))
	copy(out, lista)
	return out, nil // Conta vai junto só para uso interno; a rota HTTP não publica
}

// Total diz quantas pessoas pontuaram no modo.
func (p *Placar) Total(modo string) int {
	p.mu.Lock()
	defer p.mu.Unlock()
	return len(p.modos[modo])
}

// Posicao devolve a colocação da conta no modo (0 = ainda não pontuou).
func (p *Placar) Posicao(modo, conta string) (pos int, reg Registro, total int, err error) {
	if _, ok := limites[modo]; !ok {
		return 0, Registro{}, 0, ErrModo
	}
	conta = strings.ToLower(conta)
	p.mu.Lock()
	defer p.mu.Unlock()
	lista := p.modos[modo]
	for i, r := range lista {
		if r.pertence(conta) {
			return i + 1, r, len(lista), nil
		}
	}
	return 0, Registro{}, len(lista), nil
}

// NomeOcupado diz se o nome já aparece no ranking em registro de outra conta.
func (p *Placar) NomeOcupado(nome, conta string) bool {
	nome, conta = strings.ToLower(LimparNome(nome)), strings.ToLower(conta)
	p.mu.Lock()
	defer p.mu.Unlock()
	for _, lista := range p.modos {
		for _, r := range lista {
			if strings.ToLower(r.Nome) == nome && !r.pertence(conta) {
				return true
			}
		}
	}
	return false
}

// Renomear troca o nome mostrado em todos os registros da conta.
func (p *Placar) Renomear(conta, apelido string) error {
	conta = strings.ToLower(conta)
	p.mu.Lock()
	defer p.mu.Unlock()
	for modo, lista := range p.modos {
		for i := range lista {
			if lista[i].pertence(conta) {
				lista[i].Nome, lista[i].Conta = apelido, conta
			}
		}
		p.modos[modo] = lista
	}
	return p.salvar()
}

func (p *Placar) salvar() error {
	b, err := json.Marshal(p.modos)
	if err != nil {
		return err
	}
	return p.arm.Gravar("placar", b)
}
