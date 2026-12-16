package main

import (
	"crypto/hmac"
	"crypto/pbkdf2"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"errors"
	"regexp"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

// As senhas nunca são guardadas: só um sal aleatório e o resultado do PBKDF2-SHA256,
// com muitas iterações para deixar tentativas de adivinhação lentas.
const iteracoes = 210_000

type Usuario struct {
	Nome    string `json:"nome"`
	Apelido string `json:"apelido,omitempty"` // o que aparece no ranking; vazio = o próprio nome
	Avatar  string `json:"avatar,omitempty"`  // código do boneco do jogador (ver avatar.ts)
	Sal     []byte `json:"sal"`
	Hash    []byte `json:"hash"`
	Criado  string `json:"criado"`
	Sessao  int    `json:"sessao,omitempty"` // versão dos logins; muda em "sair de todos os aparelhos"
}

type Contas struct {
	mu       sync.Mutex
	usuarios map[string]Usuario // chave: nome em minúsculas
	arm      Armazem
}

var (
	ErrNomeEmUso   = errors.New("esse nome já tem dono")
	ErrSenhaCurta  = errors.New("a senha precisa ter de 6 a 72 caracteres")
	ErrLoginErrado = errors.New("nome ou senha incorretos")
	ErrApelidoUso  = errors.New("esse apelido já está em uso")
	ErrContasCheio = errors.New("o jogo chegou ao limite de contas, tente mais tarde")
)

// maxContas segura o tamanho do registro de contas (ele é regravado inteiro a cada mudança).
const maxContas = 20000

func NovasContas(arm Armazem) (*Contas, error) {
	c := &Contas{usuarios: map[string]Usuario{}, arm: arm}
	b, ok, err := arm.Ler("contas")
	if err != nil {
		return nil, err
	}
	if ok {
		if err := json.Unmarshal(b, &c.usuarios); err != nil {
			return nil, err
		}
	}
	return c, nil
}

func derivar(senha string, sal []byte) []byte {
	h, _ := pbkdf2.Key(sha256.New, senha, sal, iteracoes, 32)
	return h
}

// Criar registra um nome novo. Devolve o nome como ficou gravado.
func (c *Contas) Criar(nome, senha string) (string, error) {
	nome = LimparNome(nome)
	if utf8.RuneCountInString(nome) < 2 {
		return "", ErrNome
	}
	if n := utf8.RuneCountInString(senha); n < 6 || n > 72 {
		return "", ErrSenhaCurta
	}
	sal := make([]byte, 16)
	if _, err := rand.Read(sal); err != nil {
		return "", err
	}
	u := Usuario{Nome: nome, Sal: sal, Hash: derivar(senha, sal), Criado: time.Now().Format("2006-01-02")}
	c.mu.Lock()
	defer c.mu.Unlock()
	chave := strings.ToLower(nome)
	if _, existe := c.usuarios[chave]; existe || c.apelidoOcupado(chave, "") {
		return "", ErrNomeEmUso
	}
	if len(c.usuarios) >= maxContas {
		return "", ErrContasCheio
	}
	c.usuarios[chave] = u
	if err := c.salvar(); err != nil {
		delete(c.usuarios, chave)
		return "", err
	}
	return nome, nil
}

// Verificar confere a senha em tempo constante e devolve o nome com a grafia original.
func (c *Contas) Verificar(nome, senha string) (string, error) {
	c.mu.Lock()
	u, ok := c.usuarios[strings.ToLower(LimparNome(nome))]
	c.mu.Unlock()
	if !ok {
		derivar(senha, make([]byte, 16)) // mesmo custo, para não revelar quais nomes existem
		return "", ErrLoginErrado
	}
	if subtle.ConstantTimeCompare(derivar(senha, u.Sal), u.Hash) != 1 {
		return "", ErrLoginErrado
	}
	return u.Nome, nil
}

func exibido(u Usuario) string {
	if u.Apelido != "" {
		return u.Apelido
	}
	return u.Nome
}

// Apelido devolve o nome que a conta mostra no ranking.
func (c *Contas) Apelido(nome string) string {
	c.mu.Lock()
	defer c.mu.Unlock()
	if u, ok := c.usuarios[strings.ToLower(nome)]; ok {
		return exibido(u)
	}
	return nome
}

// ErrAvatar: código de avatar fora do formato.
var ErrAvatar = errors.New("avatar inválido")

var formatoAvatar = regexp.MustCompile(`^[a-z0-9]{1,3}(\.[a-z0-9]{1,3}){0,11}$`)

// Avatar devolve o código do boneco da conta ("" = padrão).
func (c *Contas) Avatar(nome string) string {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.usuarios[strings.ToLower(nome)].Avatar
}

// TrocarAvatar guarda o boneco da conta.
func (c *Contas) TrocarAvatar(nome, av string) error {
	if !formatoAvatar.MatchString(av) {
		return ErrAvatar
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	chave := strings.ToLower(nome)
	u, ok := c.usuarios[chave]
	if !ok {
		return ErrToken
	}
	antigo := u.Avatar
	u.Avatar = av
	c.usuarios[chave] = u
	if err := c.salvar(); err != nil {
		u.Avatar = antigo
		c.usuarios[chave] = u
		return err
	}
	return nil
}

// apelidoOcupado diz se outra conta (que não "dono") já aparece com esse nome,
// pelo apelido ou pelo nome de login. Assim ninguém se passa por outra pessoa.
func (c *Contas) apelidoOcupado(minusculo, dono string) bool {
	for chave, u := range c.usuarios {
		if chave == dono {
			continue
		}
		if strings.ToLower(exibido(u)) == minusculo || chave == minusculo {
			return true
		}
	}
	return false
}

// TrocarApelido muda o nome que aparece no ranking. O login continua o mesmo.
func (c *Contas) TrocarApelido(nome, novo string) (string, error) {
	novo = LimparNome(novo)
	if utf8.RuneCountInString(novo) < 2 {
		return "", ErrNome
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	chave := strings.ToLower(nome)
	u, ok := c.usuarios[chave]
	if !ok {
		return "", ErrToken
	}
	if c.apelidoOcupado(strings.ToLower(novo), chave) {
		return "", ErrApelidoUso
	}
	antigo := u.Apelido
	if strings.EqualFold(novo, u.Nome) && novo == u.Nome {
		u.Apelido = ""
	} else {
		u.Apelido = novo
	}
	c.usuarios[chave] = u
	if err := c.salvar(); err != nil {
		u.Apelido = antigo
		c.usuarios[chave] = u
		return "", err
	}
	return novo, nil
}

// Sessao devolve a versão atual dos logins da conta.
func (c *Contas) Sessao(nome string) int {
	c.mu.Lock()
	defer c.mu.Unlock()
	return c.usuarios[strings.ToLower(nome)].Sessao
}

// SairTodos invalida todos os tokens já emitidos para a conta.
func (c *Contas) SairTodos(nome string) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	chave := strings.ToLower(nome)
	u, ok := c.usuarios[chave]
	if !ok {
		return ErrToken
	}
	u.Sessao++
	c.usuarios[chave] = u
	if err := c.salvar(); err != nil {
		u.Sessao--
		c.usuarios[chave] = u
		return err
	}
	return nil
}

func (c *Contas) Total() int { c.mu.Lock(); defer c.mu.Unlock(); return len(c.usuarios) }

func (c *Contas) salvar() error {
	b, err := json.Marshal(c.usuarios)
	if err != nil {
		return err
	}
	return c.arm.Gravar("contas", b)
}

// ----- tokens de sessão -----
// Formato: base64(JSON {n: nome, e: validade}) + "." + base64(HMAC-SHA256).
// O segredo do HMAC fica só numa variável de ambiente do servidor (SEGREDO).

type Assinador struct{ segredo []byte }

type conteudoToken struct {
	N string `json:"n"`
	E int64  `json:"e"`
	V int    `json:"v,omitempty"` // versão da sessão da conta (Contas.Sessao)
}

var ErrToken = errors.New("sessão inválida ou expirada, entre de novo")

func (a Assinador) Emitir(nome string, validade time.Duration) string {
	return a.EmitirV(nome, 0, validade)
}

func (a Assinador) EmitirV(nome string, versao int, validade time.Duration) string {
	carga, _ := json.Marshal(conteudoToken{nome, time.Now().Add(validade).Unix(), versao})
	c := base64.RawURLEncoding.EncodeToString(carga)
	return c + "." + a.assinar(c)
}

func (a Assinador) assinar(s string) string {
	m := hmac.New(sha256.New, a.segredo)
	m.Write([]byte(s))
	return base64.RawURLEncoding.EncodeToString(m.Sum(nil))
}

func (a Assinador) Validar(token string) (string, error) {
	c, err := a.ler(token)
	return c.N, err
}

// ler confere assinatura e validade e devolve o conteúdo do token.
func (a Assinador) ler(token string) (conteudoToken, error) {
	partes := strings.Split(token, ".")
	if len(partes) != 2 || !hmac.Equal([]byte(a.assinar(partes[0])), []byte(partes[1])) {
		return conteudoToken{}, ErrToken
	}
	b, err := base64.RawURLEncoding.DecodeString(partes[0])
	if err != nil {
		return conteudoToken{}, ErrToken
	}
	var c conteudoToken
	if json.Unmarshal(b, &c) != nil || time.Now().Unix() > c.E || c.N == "" {
		return conteudoToken{}, ErrToken
	}
	return c, nil
}
