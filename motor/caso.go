// Motor de casos de O Mentalista.
//
// Gera crimes para a sala de interrogatório com uma garantia que o gerador em
// JavaScript não tinha: o caso tem exatamente um culpado dedutível só pelas provas.
// Cada suspeito é avaliado em três condições: esteve na cena na hora do crime,
// deixou vestígio no cômodo e tinha motivo. O culpado tem as três provadas; cada
// inocente tem pelo menos uma provada falsa (um álibi confirmado por documento).
//
// O mesmo código roda no navegador (compilado para WebAssembly) e na linha de
// comando, e os testes conferem a garantia em milhares de sementes.
package main

import (
	"encoding/json"
	"fmt"
	"math/rand/v2"
	"strings"
)

// Prova é o que aparece na lista de provas do jogo.
type Prova struct {
	ID, Titulo, Texto string
}

// MarshalJSON escreve a prova como [id, título, texto], o formato do jogo.
func (p Prova) MarshalJSON() ([]byte, error) {
	return json.Marshal([3]string{p.ID, p.Titulo, p.Texto})
}

// Depoimento é uma fala de um suspeito.
type Depoimento struct {
	Fala       string `json:"s"`
	Tipo       string `json:"k"` // v verdade, d dúvida, m mentira
	Prova      string `json:"e,omitempty"`
	Leitura    string `json:"tell"`
	Explicacao string `json:"x"`
}

// Suspeito reúne nome, papel e depoimentos.
type Suspeito struct {
	Nome        string       `json:"n"`
	Papel       string       `json:"r"`
	Depoimentos []Depoimento `json:"st"`
}

// Pergunta da acusação final: rótulo e opções, com a certa primeiro.
type Pergunta struct {
	Rotulo string
	Opcoes []string
}

// MarshalJSON escreve a pergunta como [rótulo, opções].
func (p Pergunta) MarshalJSON() ([]byte, error) {
	return json.Marshal([]any{p.Rotulo, p.Opcoes})
}

// Fatos guardam o que as provas demonstram sobre cada suspeito. Não vai para o jogo:
// serve ao resolvedor e aos testes.
type Fatos struct {
	NaCena    map[string]bool // provado presente (true) ou provado ausente (false)
	Vestigio  map[string]bool
	Motivo    map[string]bool
	Culpado   string
	Semente   uint64
	Dificulty int
}

// Caso é o formato que o jogo lê.
type Caso struct {
	ID       string     `json:"id"`
	Rand     bool       `json:"rand"`
	Motor    string     `json:"motor"`
	Titulo   string     `json:"t"`
	Intro    string     `json:"intro"`
	Provas   []Prova    `json:"ev"`
	Pessoas  []Suspeito `json:"people"`
	Acusacao []Pergunta `json:"acc"`
	Desfecho string     `json:"out"`
	Fatos    Fatos      `json:"-"`
}

type pessoa struct{ nome, genero string }

var (
	nomes     = []pessoa{{"Adam Holt", "m"}, {"Brenda Shaw", "f"}, {"Caleb Ross", "m"}, {"Diane Mercer", "f"}, {"Ethan Ward", "m"}, {"Fiona Lake", "f"}, {"Gavin Price", "m"}, {"Helen Ortega", "f"}, {"Ivan Cole", "m"}, {"Julia Banks", "f"}, {"Kevin Doyle", "m"}, {"Laura Quinn", "f"}, {"Miles Grant", "m"}, {"Nora Pike", "f"}, {"Oscar Lane", "m"}, {"Paula Reyes", "f"}, {"Ryan Stone", "m"}, {"Sofia Marsh", "f"}, {"Trent Hale", "m"}, {"Vera Knox", "f"}, {"Wade Fuller", "m"}, {"Yara Bell", "f"}}
	papeis    = [][2]string{{"sócio da vítima", "sócia da vítima"}, {"sobrinho da vítima", "sobrinha da vítima"}, {"motorista particular", "motorista particular"}, {"chef da casa", "chef da casa"}, {"assistente pessoal", "assistente pessoal"}, {"ex-marido da vítima", "ex-mulher da vítima"}, {"vizinho da vítima", "vizinha da vítima"}, {"contador da família", "contadora da família"}, {"personal trainer", "personal trainer"}, {"jardineiro da propriedade", "jardineira da propriedade"}, {"advogado da família", "advogada da família"}, {"enteado da vítima", "enteada da vítima"}}
	lugares   = []string{"uma mansão em Napa", "um hotel em Lake Tahoe", "uma fazenda de amêndoas no vale", "um iate em San Diego", "uma galeria de arte em Sacramento", "um rancho perto de Fresno", "um cassino em Reno", "uma casa de praia em Malibu", "um clube de golfe em Pebble Beach", "uma vinícola em Sonoma"}
	comodos   = []string{"biblioteca", "adega", "estufa", "escritório", "garagem", "cozinha", "sala de música", "sala de jantar"}
	metodos   = [][2]string{{"Com um castiçal", "pancada na cabeça com objeto de metal. O castiçal do salão sumiu."}, {"Com veneno no chá", "envenenamento. A xícara da vítima tinha resíduo de cianeto."}, {"Com uma corda", "estrangulamento. Há marcas de corda no pescoço."}, {"Com um tiro", "disparo à queima-roupa. A arma não foi encontrada."}, {"Empurrado da escada", "queda da escada, com marcas de empurrão nas costas."}, {"Com uma faca de cozinha", "ferimento de faca. Falta uma faca no faqueiro."}, {"Com um troféu de golfe", "pancada na nuca. O troféu da estante está sem a base."}}
	motivos   = [][2]string{{"Herança", "Testamento novo: %s fica com quase tudo."}, {"Dívida", "Notas promissórias: %s devia uma fortuna à vítima."}, {"Chantagem", "Cartas da vítima ameaçando contar um segredo de %s."}, {"Ciúme", "Fotos de %s seguindo a vítima e o novo par dela."}, {"Vingança", "Processo antigo: a vítima levou %s à falência."}, {"Demissão", "E-mail da vítima: %s seria demitido na segunda-feira."}}
	vestigios = []string{"Um fio de cabelo", "Uma pegada de sapato", "Uma impressão digital", "Um botão de casaco", "Uma ponta de cigarro"}
	alibis    = [][2]string{{"Recibo", "%s pagou uma conta num restaurante do centro às %s."}, {"Registro da academia", "A catraca registra a entrada de %s às %s."}, {"Bilhete de ônibus", "O cartão de %s passou na linha 14 às %s, do outro lado da cidade."}, {"Escala do hospital", "%s estava de plantão às %s, com assinatura no prontuário."}, {"Câmera do posto", "%s aparece abastecendo às %s, a 30 km dali."}}
	leituras  = map[string][]string{
		"m": {"Responde rápido demais, como quem ensaiou.", "Cruza os braços e olha para a porta.", "Repete a pergunta antes de responder, ganhando tempo.", "Toca o pescoço sem perceber.", "Sorri na hora errada."},
		"d": {"Faz uma pausa longa antes de falar.", "Muda de assunto rápido demais.", "Olha para outro suspeito antes de responder.", "Mexe no relógio sem parar."},
		"v": {"Lembra de detalhes pequenos sem esforço.", "Ombros soltos, olhar firme.", "A voz falha de cansaço, não de medo.", "Responde e espera a próxima pergunta, tranquilo."},
	}
)

func primeiro(nome string) string { return strings.SplitN(nome, " ", 2)[0] }
func hora(h, m int) string        { return fmt.Sprintf("%dh%02d", h, m) }

// Gerar monta um caso a partir de uma semente. dificuldade vai de 1 a 3:
// mais suspeitos, pistas falsas (inocentes com motivo ou vestígio) e mais mentiras.
func Gerar(semente uint64, dificuldade int) Caso {
	if dificuldade < 1 {
		dificuldade = 1
	}
	if dificuldade > 3 {
		dificuldade = 3
	}
	r := rand.New(rand.NewPCG(semente, semente^0x9e3779b97f4a7c15))
	pick := func(n int) int { return r.IntN(n) }
	ordem := r.Perm(len(nomes))
	nSusp := 2 + dificuldade // 3, 4 ou 5 suspeitos
	vitima := nomes[ordem[0]]
	sus := make([]pessoa, nSusp)
	for i := range sus {
		sus[i] = nomes[ordem[i+1]]
	}
	papelIdx := r.Perm(len(papeis))
	papel := func(i int, g string) string {
		p := papeis[papelIdx[i%len(papeis)]]
		if g == "f" {
			return p[1]
		}
		return p[0]
	}
	lugar := lugares[pick(len(lugares))]
	comodo := comodos[pick(len(comodos))]
	h := 19 + pick(4)
	mt := r.Perm(len(metodos))
	mv := r.Perm(len(motivos))
	met, mot := metodos[mt[0]], motivos[mv[0]]
	culp := sus[0]
	leitura := func(k string) string { l := leituras[k]; return l[pick(len(l))] }

	f := Fatos{NaCena: map[string]bool{}, Vestigio: map[string]bool{}, Motivo: map[string]bool{}, Culpado: culp.nome, Semente: semente, Dificulty: dificuldade}
	var provas []Prova
	add := func(id, t, x string) { provas = append(provas, Prova{id, t, x}) }

	add("laudo", "Laudo do legista", fmt.Sprintf("Morte entre %dh e %dh: %s", h, h+1, met[1]))
	entra, sai := 5+pick(20), 35+pick(20)
	add("cam", "Câmera da entrada", fmt.Sprintf("%s entra às %s e sai às %s.", culp.nome, hora(h, entra), hora(h, sai)))
	f.NaCena[culp.nome] = true
	add("vest", "Perícia na "+comodo, fmt.Sprintf("%s de %s.", vestigios[pick(len(vestigios))], culp.nome))
	f.Vestigio[culp.nome] = true
	add("motivo", "Documento achado", fmt.Sprintf(mot[1], culp.nome))
	f.Motivo[culp.nome] = true

	culpDep := []Depoimento{
		{Fala: fmt.Sprintf("Passei a noite toda longe daqui. Nem apareci em %s.", strings.SplitN(lugar, " ", 2)[1]), Tipo: "m", Prova: "cam", Explicacao: fmt.Sprintf("A câmera mostra %s entrando às %s.", primeiro(culp.nome), hora(h, entra))},
		{Fala: fmt.Sprintf("Nunca entrei na %s.", comodo), Tipo: "m", Prova: "vest", Explicacao: fmt.Sprintf("A perícia achou vestígio de %s na %s.", primeiro(culp.nome), comodo)},
	}
	if dificuldade >= 2 {
		culpDep = append(culpDep, Depoimento{Fala: fmt.Sprintf("Eu não ganhava nada com a morte de %s.", primeiro(vitima.nome)), Tipo: "m", Prova: "motivo", Explicacao: "O documento mostra exatamente o que ganhava."})
	}

	pessoas := []Suspeito{}
	alOrdem := r.Perm(len(alibis))
	for i, s := range sus[1:] {
		al := alibis[alOrdem[i%len(alibis)]]
		minuto := 10 + pick(40)
		id := fmt.Sprintf("alibi%d", i+1)
		add(id, al[0]+" de "+primeiro(s.nome), fmt.Sprintf(al[1], s.nome, hora(h, minuto)))
		f.NaCena[s.nome] = false
		dep := []Depoimento{{Fala: fmt.Sprintf("Às %s eu estava bem longe daqui. Podem conferir.", hora(h, minuto)), Tipo: "v", Explicacao: "O documento confirma o álibi."}}
		// pistas falsas: em casos difíceis alguns inocentes também têm motivo ou vestígio
		if dificuldade >= 2 && i == 0 {
			add("motivo2", "Carta antiga", fmt.Sprintf("%s brigou feio com a vítima no mês passado.", s.nome))
			f.Motivo[s.nome] = true
			dep = append(dep, Depoimento{Fala: fmt.Sprintf("Eu e %s nunca brigamos.", primeiro(vitima.nome)), Tipo: "m", Prova: "motivo2", Explicacao: "A carta mostra a briga. Mentir sobre isso não faz de alguém culpado."})
		} else {
			dep = append(dep, Depoimento{Fala: fmt.Sprintf("%s e eu éramos muito próximos.", primeiro(vitima.nome)), Tipo: "d", Explicacao: "Pode ser verdade, pode ser teatro. Não há prova."})
		}
		if dificuldade >= 3 && i == 1 {
			add("vest2", "Luva no jardim", fmt.Sprintf("Uma luva de %s, perto da janela da %s, de dias atrás.", s.nome, comodo))
			f.Vestigio[s.nome] = true
		}
		if i == len(sus)-2 {
			dep = append(dep, Depoimento{Fala: fmt.Sprintf("Ouvi uma discussão vindo da %s pouco depois das %dh.", comodo, h), Tipo: "v", Explicacao: "Bate com a hora e o lugar do crime."})
		}
		pessoas = append(pessoas, Suspeito{s.nome, papel(i+1, s.genero), dep})
	}
	culpDep = append(culpDep, Depoimento{Fala: fmt.Sprintf("%s vivia brigando com %s.", primeiro(sus[1].nome), primeiro(vitima.nome)), Tipo: "d", Explicacao: "Acusação solta, para desviar a atenção."})
	r.Shuffle(len(culpDep), func(i, j int) { culpDep[i], culpDep[j] = culpDep[j], culpDep[i] })
	pessoas = append(pessoas, Suspeito{culp.nome, papel(0, culp.genero), culpDep})
	r.Shuffle(len(pessoas), func(i, j int) { pessoas[i], pessoas[j] = pessoas[j], pessoas[i] })
	for pi := range pessoas {
		for di := range pessoas[pi].Depoimentos {
			d := &pessoas[pi].Depoimentos[di]
			d.Leitura = leitura(d.Tipo)
		}
	}
	r.Shuffle(len(provas), func(i, j int) { provas[i], provas[j] = provas[j], provas[i] })

	quem := []string{culp.nome}
	for _, s := range sus[1:] {
		quem = append(quem, s.nome)
	}
	if len(quem) > 4 {
		quem = quem[:4]
	}
	lugarCurto := strings.TrimPrefix(strings.TrimPrefix(lugar, "uma "), "um ")
	return Caso{
		ID: fmt.Sprintf("go-%d-%d", semente, dificuldade), Rand: true, Motor: "go",
		Titulo:   fmt.Sprintf("Caso aleatório · %s · %s", lugarCurto, []string{"", "fácil", "médio", "difícil"}[dificuldade]),
		Intro:    fmt.Sprintf("A vítima é %s, %s. O corpo foi encontrado na %s de %s. %d pessoas estavam por perto.", vitima.nome, papel(len(papeis)-1, vitima.genero), comodo, lugar, nSusp),
		Provas:   provas,
		Pessoas:  pessoas,
		Acusacao: []Pergunta{{"Quem", quem}, {"Como", []string{met[0], metodos[mt[1]][0], metodos[mt[2]][0]}}, {"Por quê", []string{mot[0], motivos[mv[1]][0], motivos[mv[2]][0]}}},
		Desfecho: fmt.Sprintf("%s cometeu o crime. Motivo: %s. Os outros só estavam no lugar errado, e os álibis provam isso.", culp.nome, strings.ToLower(mot[0])),
		Fatos:    f,
	}
}

// Resolver deduz o culpado só pelos fatos provados. Devolve o nome e se a
// solução é única: um suspeito não eliminado e com as três condições provadas.
func Resolver(c Caso) (string, bool) {
	var vivos []string
	for _, p := range c.Pessoas {
		n := p.Nome
		if v, ok := c.Fatos.NaCena[n]; ok && !v {
			continue // álibi provado: eliminado
		}
		if c.Fatos.NaCena[n] && c.Fatos.Vestigio[n] && c.Fatos.Motivo[n] {
			vivos = append(vivos, n)
		}
	}
	if len(vivos) == 1 {
		return vivos[0], true
	}
	return "", false
}

// JSON devolve o caso no formato do jogo.
func (c Caso) JSON() string {
	b, err := json.Marshal(c)
	if err != nil {
		return `{"erro":"` + err.Error() + `"}`
	}
	return string(b)
}
