# CLAUDE.md: O Mentalista, o caso Red John

Jogo de fã (sem fins lucrativos) da série *The Mentalist*. No ar em **https://mentalist4fun.onrender.com**.
A dona do projeto fala português do Brasil: **responda sempre em português**, em linguagem simples.

## Regras que não podem ser quebradas

1. **Nenhum segredo no repositório.** Senhas e tokens (Upstash Redis, `STATS_SENHA`) ficam só nas
   variáveis de ambiente do Render. Nunca coloque valores reais em arquivo, commit, log ou teste.
   Nunca digite senhas pela usuária: diga onde ela mesma deve colocar.
2. **Anonimato da criadora.** O site não pode mostrar quem criou o jogo: nada de nome real, e-mail,
   link para o GitHub dela ou "feito por" no site, no `index.html`, no manifest ou nas páginas.
3. **Personagens da série não são desenhados.** Nada de avatares, retratos ou releituras visuais de
   Jane, Lisbon e companhia (são personagens protegidos). Só o agente original do jogador é desenhado
   (`src/core/avatar.ts`). Nos textos, os personagens aparecem normalmente.
4. **Não monetizar.** É jogo de fã; receber dinheiro traz risco de direitos autorais e exporia a criadora.
5. **Português do arco:** usar `está/estava/estou/estão`, não `tá/tava/tô/tão` (exceções aprovadas:
   "Cuida dela, viu?" e "roncava tão alto"). Os side quests (extras) não seguem essa regra.
6. **Texto sem cara de IA:** nada de contraposições em série ("não era X, era Y", "fazia X, mas pensava Y",
   "Não pro anel. Pra você."), listas de três palavras soltas ("Pálida. Furiosa. Viva."), frases espelhadas
   ("fingindo que não ouve, pra ela não fingir que não chora") nem repetição de efeito ("Ninguém sabe. Os dois
   sabem."). Escreva direto, como gente. Em diálogo, "não é nada" e "mas é Natal" são naturais e podem ficar.
7. **Artigos com nomes:** sem artigo na narração ("Jane disse", "de Lisbon"), mas contração com nome masculino
   fica natural: "pro Cho", "do Rigsby", "viatura do Cho".

## Estrutura

| Parte | Onde | Observação |
| --- | --- | --- |
| Jogo (TypeScript) | `src/` → `dist/` | scripts clássicos em escopo global, sem módulos; **`dist/` é commitado** |
| Visual | `index.html`, `css/` | `css/expansao.css` tem os estilos mais novos |
| Motor de casos (Go → wasm) | `motor/` → `wasm/motor.wasm` | |
| Servidor (Go, só stdlib) | `servidor/` | ranking, contas, progresso na nuvem, estatísticas |
| Perguntas | `dados/perguntas.json` → `src/dados/perguntas.ts` | gerado por `ferramentas/perguntas.py` |
| Traduções EN/ES | `i18n/lotes/*.py` → pastas `en/` e `es/` | geradas, não edite `en/` e `es/` à mão |
| Arco Jane & Lisbon | `ferramentas/arco_novo.py` (cap. 1–3) e `arco_novo2.py` (cap. 4–11) | ver abaixo |
| Estatísticas | `servidor/estatisticas.go`, `src/core/estatisticas.ts`, `estatisticas.html` | anônimas, sem IP |
| Hospedagem | `render.yaml` (site estático + API Go) | `.github/workflows/pages.yml` redireciona o endereço antigo |

## Comandos

```bash
python ferramentas/build.py          # build completo: perguntas, tsc, wasm, versões ?v=hash, service worker, en/ e es/
python ferramentas/build.py testes   # tsc --noEmit + go vet + go test (rode antes de todo commit)
python ferramentas/build.py servir   # servidor local
python ferramentas/idiomas.py faltando en   # textos ainda sem tradução
python ferramentas/arco_novo.py      # aplica os capítulos do arco em src/modos/arco.ts (rode depois o build)
```

Precisa de Python 3, Node (TypeScript via `npx tsc`) e Go (para o wasm e os testes do servidor).
**Sempre rode o build depois de mudar `src/`**, porque o site usa `dist/`, `en/` e `es/` gerados.
O `index.html` tem uma CSP: nada de `<script>` embutido nem `onclick="..."` no HTML (só arquivos .js), e
servidor externo novo precisa entrar na CSP.

Testes no navegador (Playwright, opcionais): sirva a raiz com `python -m http.server 8765` e rode
`python ferramentas/navegador/jogar_capitulo.py jlcasados` (joga o capítulo em pt/en/es pelos dois caminhos)
ou `python ferramentas/navegador/testar_previa.py`.

## Traduções (i18n)

- Cada lote em `i18n/lotes/*.py` define `T = [(pt, en, es), ...]`. A chave é o texto em português exato;
  lotes posteriores sobrescrevem os anteriores.
- Ao criar texto novo visível no jogo, acrescente a tradução num lote (ex.: `09_resto.py`) e confira com
  `idiomas.py faltando en` e `faltando es`.
- `traduzir_js` ignora literais soltos de conectivos (`"e"`, `"de"`, `"em"`, `"ou"`, `"a"`, `"o"`) de propósito.
- Mensagens de erro do servidor usam chaves `__srv:`.

## Arco Jane & Lisbon (slow burn)

- Os capítulos ficam em `ferramentas/arco_novo.py` / `arco_novo2.py` como triplas `t(pt, en, es)`.
  Rodar `arco_novo.py` injeta tudo em `src/modos/arco.ts` pelo id, gera `i18n/lotes/10_arco_novo.py`
  e valida os links entre nós (imprime `FALTA ...` se algum `ir=` apontar para nó inexistente).
- Cada capítulo tem `libera: "AAAA-MM-DD"` (abre à meia-noite) ou `"AAAA-MM-DDTHH:MM"` (abre nessa hora, no horário do aparelho). Vínculo (`vinc`) decide finais bons/leves.
- Existe uma cópia de leitura do arco num Claude Doc da usuária; ela às vezes edita lá. Se ela pedir para
  "considerar as edições do doc", peça que cole o trecho, porque o Claude Code não acessa esse doc.
- **Modo prévia:** só no aparelho de quem liga, pela página `estatisticas.html` (precisa da senha).
  Guarda `localStorage["mentalista-previa"]="1"`. Abre capítulos futuros e momentos trancados **sem salvar
  nada** (nem vínculo, nem conquistas, nem estatísticas). Funções: `PREVIA`, `liberado()`, `emPrevia()`
  em `src/core/menu.ts`.
- Cap. 7 (Natal): o fotógrafo (cúmplice) aparece morto num beco com um sorriso vermelho no para-brisa; a câmera e o cartão de memória somem. Jane e Lisbon se beijam sozinhos no salão vazio, ninguém vê (Rigsby quase flagra), e combinam manter **em segredo**. Os capítulos seguintes devem tratar o relacionamento como escondido da equipe. No caminho do sofá, eles dão uns amassos e dormem abraçados; Lisbon diz "A gente precisa conversar sobre isso" e ele responde "Sim". A conversa acontece fora da tela no dia 25: no cap. 8 eles **já conversaram** e estão mais avançados (casal escondido).
- Cap. 8 (27/12): sem briga. Jane cumpre a promessa de contar os planos antes; armadilha na sala de provas; a xícara azul (presente da Angela) aparece quebrada no sofá dele em forma de sorriso; Jane diz pela primeira vez que ama Lisbon; Cho descobre o casal pelo prendedor de cabelo e fica calado; Lisbon dá a chave de casa; eles já dormem juntos (relação com sexo, sempre sem descrição explícita, cortando a cena). O fotógrafo morto se chama Raymond Dunn; o crachá foi aprovado com um código de alguém de dentro do CBI. Tom do casal: Lisbon no controle, Jane o mais entregue.
- Cap. 9 (30/12, ponto de vista de Jane): baile de gala disfarçados de casal Hale; um homem grisalho (Red John, sem nome) dança com Lisbon e some; guardanapo "Ela dança muito bem. Seria uma pena." com sorriso; os dois já dizem "eu te amo" um para o outro. Decisões da autora para o fim do arco: o próprio Red John está dentro do CBI e aprovou o crachá; no cap. 12 eles pegam o cúmplice (o homem de capuz) e o Red John fica para depois. A autora revisa cada capítulo no chat antes de entrar no jogo; o estilo dela: falas mais abertas e carinhosas, comentários curtos do narrador ("Teimosa.", "Tolo."), cenas em parênteses viram falas do narrador.
- Ideias ainda não aplicadas: no cap. 3, a pergunta da tocaia "Quem mais sabe que a gente foi pro Tahoe?"
  com a primeira mentira do Jane, e a pergunta da aliança "Você tirou ela por mim, no Tahoe. Por que
  colocou de volta?"; resolver no cap. 11 o nome dito às 3h; o Cho ver a foto; pistas do fotógrafo em cada
  capítulo; definir se o cap. 12 tem "eu te amo" ou mantém o slow burn.

## Trilha sonora e efeitos de cena

- `src/core/trilha.ts`: música **original** gerada com WebAudio (nada gravado, nada da série). `CLIMAS` dá a
  cada lugar (`l` do nó) um tom, acordes, timbre e ambiente (chuva, lareira, mar...). A tensão sobe com deixas
  no texto (`DEIXAS`: tiro, bilhete, sorriso vermelho, toque, três da manhã, "Teresa..." etc.).
  Ligar/desligar: botão ♪ na história e opção nos Ajustes (`P.musica`).
- `src/modos/historia-arte.ts`: cenários em canvas (`LUGARES`; outros lugares são desenhados em `arco.ts` e
  `extras.ts`) e efeitos por cima (`cenaFx`/`desenharFx`: flash, tremor, vidro trincado, vinheta vermelha,
  foco, calor, relâmpago). Lugar novo precisa de desenho **e** de um clima em `CLIMAS`.

## Servidor e dados

- Armazenamento: Upstash Redis (REST) quando `UPSTASH_REDIS_REST_URL`/`TOKEN` existem; senão arquivo em
  `dados/` (no Windows, `:` vira `_` no nome) ou memória.
- `POST /api/evento` (estatísticas; ignora Origin não permitida; 120/min) e
  `GET /api/estatisticas?dias=N` com `Authorization: Bearer <STATS_SENHA>` (10/min).
- Visitante único = hash sha256(data + id aleatório do aparelho). Nenhum IP é guardado.

## Git e publicação

- Branch `main`. Fazer push em `main` publica sozinho no Render (site e API).
- Commits em português, curtos, dizendo o que mudou para quem joga.
- Antes de commitar: `python ferramentas/build.py` e `python ferramentas/build.py testes`.
- Se mudar a lista de arquivos copiados no build estático, atualize **os dois**: `render.yaml` e
  `.github/workflows/pages.yml`.
