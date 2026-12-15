package main

/* Estatísticas de uso do jogo, sem rastrear ninguém.
   O navegador manda eventos curtos (visita, modo aberto, capítulo aberto, tempo
   jogado). Aqui eles viram só contadores por dia. Nada de IP guardado: para contar
   pessoas diferentes, o navegador manda um número aleatório dele, que é embaralhado
   com a data (sha256) antes de ser guardado, então não dá para seguir ninguém de um
   dia para o outro. A página de estatísticas só abre com a senha STATS_SENHA. */

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"regexp"
	"sort"
	"sync"
	"time"
)

type DiaStats struct {
	Visitas  int            `json:"visitas"`
	Unicos   []string       `json:"unicos,omitempty"`
	Idioma   map[string]int `json:"idioma,omitempty"`
	Disp     map[string]int `json:"disp,omitempty"`
	Modos    map[string]int `json:"modos,omitempty"`
	Caps     map[string]int `json:"caps,omitempty"`
	TempoSeg int64          `json:"tempoSeg"`
	TempoN   int            `json:"tempoN"`
	unicos   map[string]bool
	mudou    bool
}

type Evento struct {
	T string `json:"t"` // visita | modo | cap | tempo
	V string `json:"v"` // id aleatório do navegador (visita) ou nome do modo/capítulo
	L string `json:"l"` // idioma
	D string `json:"d"` // cel | pc
	S int    `json:"s"` // segundos (tempo)
}

var nomeEvento = regexp.MustCompile(`^[a-z0-9_-]{1,32}$`)

type Estatisticas struct {
	mu   sync.Mutex
	arm  Armazem
	dias map[string]*DiaStats
	hoje func() string
}

func NovasEstatisticas(arm Armazem) *Estatisticas {
	return &Estatisticas{arm: arm, dias: map[string]*DiaStats{}, hoje: func() string {
		return time.Now().In(fusoBrasil).Format("2006-01-02")
	}}
}

var fusoBrasil = func() *time.Location {
	if l, err := time.LoadLocation("America/Sao_Paulo"); err == nil {
		return l
	}
	return time.FixedZone("BRT", -3*3600)
}()

func (e *Estatisticas) dia(d string) *DiaStats {
	if x, ok := e.dias[d]; ok {
		return x
	}
	x := &DiaStats{}
	if b, ok, err := e.arm.Ler("stats:" + d); err == nil && ok {
		_ = json.Unmarshal(b, x)
	}
	x.unicos = map[string]bool{}
	for _, u := range x.Unicos {
		x.unicos[u] = true
	}
	for _, m := range []*map[string]int{&x.Idioma, &x.Disp, &x.Modos, &x.Caps} {
		if *m == nil {
			*m = map[string]int{}
		}
	}
	e.dias[d] = x
	return x
}

// Registrar soma um evento ao dia de hoje. Devolve false se o evento não é válido.
func (e *Estatisticas) Registrar(ev Evento) bool {
	e.mu.Lock()
	defer e.mu.Unlock()
	hoje := e.hoje()
	d := e.dia(hoje)
	switch ev.T {
	case "visita":
		if len(ev.V) < 8 || len(ev.V) > 64 {
			return false
		}
		d.Visitas++
		h := sha256.Sum256([]byte(hoje + ":" + ev.V))
		if u := hex.EncodeToString(h[:6]); !d.unicos[u] && len(d.unicos) < 20000 {
			d.unicos[u] = true
		}
		if ev.L == "pt" || ev.L == "en" || ev.L == "es" {
			d.Idioma[ev.L]++
		}
		if ev.D == "cel" || ev.D == "pc" {
			d.Disp[ev.D]++
		}
	case "modo", "cap":
		if !nomeEvento.MatchString(ev.V) {
			return false
		}
		m := d.Modos
		if ev.T == "cap" {
			m = d.Caps
		}
		if len(m) >= 200 && m[ev.V] == 0 {
			return false
		}
		m[ev.V]++
	case "tempo":
		if ev.S < 5 || ev.S > 4*3600 {
			return false
		}
		d.TempoSeg += int64(ev.S)
		d.TempoN++
	default:
		return false
	}
	d.mudou = true
	return true
}

// Salvar grava os dias que mudaram. Chamado de tempos em tempos e ao desligar.
func (e *Estatisticas) Salvar() {
	e.mu.Lock()
	defer e.mu.Unlock()
	hoje := e.hoje()
	for k, d := range e.dias {
		if d.mudou {
			d.Unicos = d.Unicos[:0]
			for u := range d.unicos {
				d.Unicos = append(d.Unicos, u)
			}
			sort.Strings(d.Unicos)
			if b, err := json.Marshal(d); err == nil && e.arm.Gravar("stats:"+k, b) == nil {
				d.mudou = false
			}
		}
		if k != hoje && !d.mudou {
			delete(e.dias, k) // dias antigos não precisam ficar na memória
		}
	}
}

type DiaResumo struct {
	Data     string         `json:"data"`
	Visitas  int            `json:"visitas"`
	Pessoas  int            `json:"pessoas"`
	Idioma   map[string]int `json:"idioma"`
	Disp     map[string]int `json:"disp"`
	Modos    map[string]int `json:"modos"`
	Caps     map[string]int `json:"caps"`
	TempoSeg int64          `json:"tempoSeg"`
	TempoN   int            `json:"tempoN"`
}

// Resumo devolve os últimos n dias, do mais antigo para hoje.
func (e *Estatisticas) Resumo(n int) []DiaResumo {
	e.mu.Lock()
	defer e.mu.Unlock()
	fim, _ := time.ParseInLocation("2006-01-02", e.hoje(), fusoBrasil)
	out := make([]DiaResumo, 0, n)
	for i := n - 1; i >= 0; i-- {
		k := fim.AddDate(0, 0, -i).Format("2006-01-02")
		d := e.dia(k)
		out = append(out, DiaResumo{k, d.Visitas, len(d.unicos), d.Idioma, d.Disp, d.Modos, d.Caps, d.TempoSeg, d.TempoN})
		if k != e.hoje() && !d.mudou {
			delete(e.dias, k)
		}
	}
	return out
}
