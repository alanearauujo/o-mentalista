# O Mentalista: o caso Red John

Jogo de fã em português sobre a série *The Mentalist* (CBS, 2008–2015). Roda no navegador, no computador e no celular.

**Jogar:** https://mentalist4fun.onrender.com (o endereço antigo no GitHub Pages redireciona para cá levando o progresso)

## Modos de jogo

| Modo | Ideia |
| --- | --- |
| Caça ao Red John | Campanha: 21 perguntas para riscar os 7 suspeitos |
| Interrogatório | 10 perguntas em 4 níveis, de Recruta a Mentalista |
| Caso do dia | 8 perguntas iguais para todo mundo no mesmo dia |
| Sobrevivência | Perguntas sem fim, com o tempo encolhendo |
| **Modo história** | Romance visual em capítulos, com escolhas e finais; um capítulo é pelos olhos de Lisbon |
| **Cena do crime** | Cenários desenhados em canvas: lupa, pistas, caderno e dedução |
| Mural da dedução | Lacunas no estilo *Golden Idol*, confirmadas de 3 em 3 como em *Obra Dinn* |
| Sala de interrogatório | Verdade, dúvida ou mentira com provas (*L.A. Noire*, *Ace Attorney*) e leitura fria por dados (*Disco Elysium*) |
| Caso aleatório | Crimes infinitos gerados pelo **motor em Go (WebAssembly)**, com solução única garantida |
| Lisbon no comando | Cartas para deslizar no estilo *Reigns*, com 4 medidores e 8 finais |
| Mão rápida e Pêndulo | Minijogos de reflexo e atenção |
| Palácio da memória | Decore onde está cada evidência |

E ainda: níveis e patentes, moedas de prata, missões diárias, loja de temas, 12 dossiês, mais de 40 conquistas, **ranking** (local e online) e um epílogo para quem fecha 100%.

## Tecnologias

| Parte | Linguagem | Onde |
| --- | --- | --- |
| Jogo | TypeScript, compilado para JavaScript | `src/` → `dist/` |
| Motor de casos | Go, compilado para WebAssembly | `motor/` → `wasm/` |
| Servidor do ranking | Go (API HTTP) | `servidor/` |
| Banco de perguntas e build | Python | `ferramentas/`, `dados/perguntas.json` |
| Visual | HTML, CSS e Canvas 2D | `index.html`, `css/` |
| Testes e publicação | GitHub Actions | `.github/workflows/` |

## Como rodar

**Só jogar:** abra o `index.html` com dois cliques. Tudo funciona, menos o motor em Go: nesse caso os casos aleatórios usam o gerador em JavaScript.

**Desenvolver** (precisa de Python 3, Node 22 e Go 1.24):

```bash
npm install          # instala o TypeScript
npm run build        # gera perguntas, compila TypeScript e o motor em Go
npm test             # testes em Python e Go e checagem de tipos
npm run dev          # abre em http://localhost:8000, já com o motor em Go
```

No VS Code, `npm run watch` recompila o TypeScript a cada vez que você salva.

## Estrutura

```
index.html                telas do jogo
config.js                 endereço do servidor de ranking (opcional)
css/                      base, telas, skins, expansão
src/                      código TypeScript (scripts clássicos, carregados em ordem)
  tipos.ts                tipos compartilhados
  dados/perguntas.ts      GERADO a partir de dados/perguntas.json
  core/                   estado, som, menu, progressão, ranking, ponte com o motor
  modos/                  um arquivo por modo de jogo
dist/                     JavaScript compilado (fica no repositório para abrir com dois cliques)
dados/perguntas.json      banco de perguntas: a fonte de verdade
motor/                    motor de casos em Go + testes
wasm/                     motor compilado e o wasm_exec.js do Go
servidor/                 API do ranking em Go + testes + Dockerfile
ferramentas/              validador de perguntas, build e testes em Python
```

## Como acrescentar conteúdo

**Perguntas:** edite `dados/perguntas.json` e rode `npm run build`. O validador recusa pergunta repetida, opção duplicada, nível inválido, explicação longa demais e outros erros.

```json
{ "nivel": "m", "tipo": "m", "pergunta": "Pergunta?", "opcoes": ["Certa", "Errada", "Errada", "Errada"], "explicacao": "Curta." }
```

`nivel`: `f` Recruta, `m` Agente, `d` Consultor, `l` Mentalista. `tipo`: `m` múltipla escolha, `v` verdadeiro ou falso (use `"resposta": true`), `o` ordenar. `"spoiler": true` esconde a pergunta no modo sem spoilers.

**Capítulos da história:** acrescente um objeto em `CAPITULOS`, em `src/modos/historia.ts`. Cada nó tem falas, escolhas (com efeito na confiança e nas pistas) e pode desviar por condição.

**Cenas do crime:** acrescente um objeto em `CENAS`, em `src/modos/cena.ts`, com uma função de desenho em canvas, as pistas (posição e raio) e as perguntas.

**Temas:** copie um bloco de `css/skins.css` e registre em `SKINS`, em `src/core/progressao.ts`.

## O motor em Go

`motor/caso.go` gera crimes a partir de uma semente. Cada suspeito é avaliado em três condições: esteve na cena, deixou vestígio, tinha motivo. O culpado tem as três provadas e cada inocente tem um álibi provado. Os testes geram 9.000 casos e conferem que todos têm exatamente um culpado dedutível.

```bash
go run ./motor -semente 42 -dificuldade 3   # mostra um caso e o culpado deduzido
go test ./motor -bench .                   # testes e velocidade
```

## Ranking online e contas

O jogo sempre guarda o ranking no aparelho. O ranking entre jogadores usa o servidor de `servidor/`, com contas de nome e senha:

- A senha nunca é guardada: o servidor grava só um sal aleatório e o resultado do PBKDF2-SHA256 (210 mil iterações).
- O login devolve um token assinado com HMAC. O jogo guarda o token, nunca a senha. O token vale 90 dias.
- O nome no ranking vem do token, então ninguém consegue pontuar com o nome de outra pessoa.
- Tentativas de senha e criação de contas têm limite por IP.

**Nenhum segredo fica no GitHub.** O `config.js` só tem o endereço público do servidor. Os segredos ficam nas variáveis de ambiente do Render:

| Variável | O que é |
| --- | --- |
| `SEGREDO` | Chave que assina os tokens. O Render gera sozinho (`generateValue` no `render.yaml`) |
| `UPSTASH_REDIS_REST_URL` | Endereço do banco Upstash, onde ficam ranking e contas |
| `UPSTASH_REDIS_REST_TOKEN` | Token do banco Upstash |
| `ORIGENS` | Sites que podem usar a API (o GitHub Pages do jogo) |

O banco é o Upstash Redis (plano gratuito, sem cartão), acessado pela API REST só com a biblioteca padrão do Go. Sem as variáveis do Upstash, o servidor grava em arquivo, o que no plano grátis do Render se perde a cada reinício.

Rodar o servidor no seu computador: `go run ./servidor` (porta 8080, salva na pasta `dados/`).

## Publicação

Cada envio para `main` roda os testes (`Testes`) e publica o site (`Publicar no GitHub Pages`). Na primeira vez, em **Settings → Pages**, escolha **Source: GitHub Actions**.

## Créditos

Projeto de fã sem fins comerciais e sem ligação com a CBS ou a Warner Bros. Fatos sobre a série conferidos em enciclopédias e wikis de fãs. Os personagens aparecem como emblemas e dossiês, sem retratos. Os casos, a cena do crime e os capítulos da história são originais.

## Arco Jane & Lisbon (slow burn com atualizações)

Os capítulos ficam em `src/modos/arco.ts`, na lista `ARCO`. Cada um tem uma data em `libera` (AAAA-MM-DD). Antes dessa data, o capítulo aparece trancado no menu, com contagem regressiva e o `teaser`.

- Em uma escolha, `v: 2` soma vínculo; `v: -1` tira.
- Um nó com `se: { vinc: 8, sim: "fimBom", nao: "fimLeve" }` escolhe o final pelo vínculo acumulado. Esse vínculo vale de um capítulo para o outro.
- `fim.selo` é o carimbo que aparece no final.

**Para publicar uma atualização:**

1. Preencha os `nos` do próximo capítulo e acrescente um novo capítulo "teaser", sem nós, com a data seguinte.
2. Rode `npm run build`.
3. Faça o commit e o push. O GitHub Pages publica sozinho.

Quem está jogando vê o capítulo liberar na data marcada.

## Abas, progresso na nuvem e app instalável

- **Abas:** o menu tem quatro abas: Jogar, Histórias, Ranking e Perfil. Cada aba tem endereço próprio, como `.../#historias`. No celular, as abas ficam numa barra embaixo da tela. Um pontinho vermelho avisa quando há capítulo novo ou missão para receber.
- **Progresso na nuvem:** com conta, o progresso sobe para o servidor alguns segundos depois de cada mudança e volta ao entrar em outro aparelho (rotas `GET` e `PUT /api/progresso`). Se dois aparelhos salvarem ao mesmo tempo, o servidor recusa o envio atrasado e o jogo junta as duas versões. Fica o maior recorde, e conquistas, perguntas vistas e capítulos lidos se somam. A senha e o token da sessão nunca vão junto.
- **App:** `manifest.webmanifest`, `icones/` e `sw.js` deixam o jogo ser instalado no celular ou no computador e abrir sem internet.
  - O `sw.js` é gerado pelo `build.py` a partir de `ferramentas/sw-modelo.js`, com uma versão que muda a cada build. Quem instalou recebe as atualizações sozinho.
  - Para refazer os ícones, rode `python ferramentas/icones.py`.

## Arquivos não exibidos (side quests)

Ficam em `src/modos/extras.ts`, na lista `EXTRAS`. Usam o mesmo motor do modo história, com três campos a mais:

- `medidor`: o nome do medidor da história, como "Paciência do Cho".
- `requer`: uma função que devolve o que falta para liberar o arquivo. Texto vazio quer dizer liberado.
- `aviso`: avisos como "Spoiler da 6ª temporada".

Cada arquivo terminado libera um Momento de Jane & Lisbon (`MOMENTOS`, em `arco.ts`).
