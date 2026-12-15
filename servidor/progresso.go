package main

import (
	"encoding/hex"
	"encoding/json"
	"errors"
	"strings"
	"sync"
)

// Progresso salvo na nuvem: o mesmo jogo em qualquer aparelho.
//
// Cada gravação diz em cima de qual versão foi feita ("base"). Se outro
// aparelho gravou no meio do caminho, a gravação é recusada (ErrConflito) e o
// jogo recebe a versão do servidor para juntar as duas antes de tentar de novo.
// Assim um celular parado há uma semana nunca apaga o que o computador salvou.

const tamanhoMaxProgresso = 96 * 1024

var (
	ErrConflito      = errors.New("o progresso mudou em outro aparelho")
	ErrProgressoRuim = errors.New("progresso inválido")
)

type Salvo struct {
	SalvoEm int64           `json:"salvoEm"`
	Dados   json.RawMessage `json:"dados"`
}

type Progressos struct {
	mu  sync.Mutex
	arm Armazem
}

func NovosProgressos(arm Armazem) *Progressos { return &Progressos{arm: arm} }

// a chave vira hexadecimal para servir de nome de arquivo em qualquer sistema
func chaveProgresso(nome string) string {
	return "progresso-" + hex.EncodeToString([]byte(strings.ToLower(nome)))
}

func (p *Progressos) Ler(nome string) (Salvo, bool, error) {
	p.mu.Lock()
	defer p.mu.Unlock()
	return p.ler(nome)
}

func (p *Progressos) ler(nome string) (Salvo, bool, error) {
	b, ok, err := p.arm.Ler(chaveProgresso(nome))
	if err != nil || !ok {
		return Salvo{}, false, err
	}
	var s Salvo
	if err := json.Unmarshal(b, &s); err != nil {
		return Salvo{}, false, err
	}
	return s, true, nil
}

// Gravar guarda o progresso se a versão no servidor ainda for "base".
// Em conflito, devolve a versão atual junto com ErrConflito.
func (p *Progressos) Gravar(nome string, base int64, novo Salvo) (Salvo, error) {
	if novo.SalvoEm <= 0 || len(novo.Dados) == 0 || len(novo.Dados) > tamanhoMaxProgresso || novo.Dados[0] != '{' || !json.Valid(novo.Dados) {
		return Salvo{}, ErrProgressoRuim
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	atual, existe, err := p.ler(nome)
	if err != nil {
		return Salvo{}, err
	}
	if existe && atual.SalvoEm != base {
		return atual, ErrConflito
	}
	b, _ := json.Marshal(novo)
	if err := p.arm.Gravar(chaveProgresso(nome), b); err != nil {
		return Salvo{}, err
	}
	return novo, nil
}
