package main

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

// Armazem guarda blocos de JSON por chave. O servidor usa duas chaves:
// "placar" (o ranking) e "contas" (nomes e senhas protegidas).
type Armazem interface {
	Ler(chave string) ([]byte, bool, error)
	Gravar(chave string, valor []byte) error
	Nome() string
}

// ----- em memória (testes) -----

type ArmazemMemoria struct {
	mu    sync.Mutex
	itens map[string][]byte
}

func NovoArmazemMemoria() *ArmazemMemoria { return &ArmazemMemoria{itens: map[string][]byte{}} }
func (a *ArmazemMemoria) Nome() string    { return "memória" }
func (a *ArmazemMemoria) Ler(k string) ([]byte, bool, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	v, ok := a.itens[k]
	return append([]byte(nil), v...), ok, nil
}
func (a *ArmazemMemoria) Gravar(k string, v []byte) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	a.itens[k] = append([]byte(nil), v...)
	return nil
}

// ----- arquivos numa pasta (desenvolvimento local) -----

type ArmazemArquivo struct{ pasta string }

// arquivoDe troca ":" (proibido em nome de arquivo no Windows) por "_".
func arquivoDe(k string) string { return strings.ReplaceAll(k, ":", "_") }

func (a ArmazemArquivo) Nome() string { return "arquivos em " + a.pasta }
func (a ArmazemArquivo) Ler(k string) ([]byte, bool, error) {
	b, err := os.ReadFile(filepath.Join(a.pasta, arquivoDe(k)+".json"))
	if errors.Is(err, os.ErrNotExist) {
		return nil, false, nil
	}
	return b, err == nil, err
}
func (a ArmazemArquivo) Gravar(k string, v []byte) error {
	if err := os.MkdirAll(a.pasta, 0o755); err != nil {
		return err
	}
	tmp := filepath.Join(a.pasta, arquivoDe(k)+".json.tmp")
	if err := os.WriteFile(tmp, v, 0o600); err != nil {
		return err
	}
	return os.Rename(tmp, filepath.Join(a.pasta, arquivoDe(k)+".json"))
}

// ----- Upstash Redis pela API REST (produção, gratuito e permanente) -----
// Só usa a biblioteca padrão: cada comando é um POST com um array JSON,
// por exemplo ["SET","mentalista:placar","{...}"], e o token vai no cabeçalho.

type ArmazemUpstash struct {
	url, token, prefixo string
	cli                 *http.Client
}

func NovoArmazemUpstash(url, token string) *ArmazemUpstash {
	return &ArmazemUpstash{url: url, token: token, prefixo: "mentalista:", cli: &http.Client{Timeout: 8 * time.Second}}
}
func (a *ArmazemUpstash) Nome() string { return "Upstash Redis" }

func (a *ArmazemUpstash) comando(args ...string) (json.RawMessage, error) {
	corpo, _ := json.Marshal(args)
	req, err := http.NewRequest(http.MethodPost, a.url, bytes.NewReader(corpo))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+a.token)
	req.Header.Set("Content-Type", "application/json")
	res, err := a.cli.Do(req)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()
	b, _ := io.ReadAll(io.LimitReader(res.Body, 8<<20))
	var r struct {
		Result json.RawMessage `json:"result"`
		Error  string          `json:"error"`
	}
	if err := json.Unmarshal(b, &r); err != nil {
		return nil, fmt.Errorf("upstash respondeu %d: %s", res.StatusCode, string(b))
	}
	if r.Error != "" || res.StatusCode >= 300 {
		return nil, fmt.Errorf("upstash: %s (HTTP %d)", r.Error, res.StatusCode)
	}
	return r.Result, nil
}

func (a *ArmazemUpstash) Ler(k string) ([]byte, bool, error) {
	r, err := a.comando("GET", a.prefixo+k)
	if err != nil {
		return nil, false, err
	}
	if string(r) == "null" {
		return nil, false, nil
	}
	var s string
	if err := json.Unmarshal(r, &s); err != nil {
		return nil, false, err
	}
	return []byte(s), true, nil
}

func (a *ArmazemUpstash) Gravar(k string, v []byte) error {
	_, err := a.comando("SET", a.prefixo+k, string(v))
	return err
}
