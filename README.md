# O Mentalista: o caso Red John

Jogo de fã em português sobre a série *The Mentalist* (CBS, 2008–2015). Roda direto no navegador, sem instalar nada e sem servidor.

## Como jogar

- **Online:** pelo GitHub Pages do repositório.
- **No computador:** abra o `index.html` com dois cliques, ou no VS Code use a extensão **Live Server** (botão *Go Live*, no canto inferior direito).

## O que tem no jogo

| Modo | Ideia |
| --- | --- |
| Caça ao Red John | Campanha: 21 perguntas para riscar os 7 suspeitos |
| Interrogatório | 10 perguntas em 4 níveis, de Recruta a Mentalista |
| Caso do dia | 8 perguntas iguais para todo mundo no mesmo dia |
| Sobrevivência | Perguntas sem fim, com o tempo encolhendo |
| Mural da dedução | Lacunas no estilo *Golden Idol*, confirmadas de 3 em 3 como em *Obra Dinn* |
| Sala de interrogatório | Verdade, dúvida ou mentira com provas (*L.A. Noire* e *Ace Attorney*) e leitura fria por dados (*Disco Elysium*) |
| Caso aleatório | Gerador de crimes infinitos para a sala de interrogatório |
| Lisbon no comando | Cartas para deslizar no estilo *Reigns*, com 4 medidores e 8 finais |
| Mão rápida | O truque das xícaras: siga a moeda de prata |
| Pêndulo | Hipnose por reflexo: toque quando o relógio passar pelo centro |
| Palácio da memória | Decore onde está cada evidência na mansão |

Além disso: níveis e patentes, moedas de prata, missões diárias, loja de temas e de "marcas na parede", 12 dossiês colecionáveis, conquistas e um epílogo para quem fecha 100% do arquivo.

O progresso fica salvo no navegador (`localStorage`).

## Estrutura do projeto

```
index.html            telas do jogo (só marcação)
css/
  base.css            variáveis de cor, tipografia e efeitos globais
  telas.css           estilos de cada tela
  skins.css           temas de cor e estilos do sorriso
  novos.css           topo com nível e moedas, loja, missões, minijogos
js/
  data/perguntas.js   banco de perguntas (fácil de ampliar)
  core/               estado salvo, som, conquistas, menu, dossiês, progressão
  modos/              um arquivo por modo de jogo
  main.js             liga os botões e inicia o jogo
```

Os scripts são carregados em ordem pelo `index.html` e compartilham o mesmo escopo global, então o jogo abre até com dois cliques no arquivo, sem precisar de servidor.

### Como adicionar perguntas

Em `js/data/perguntas.js`, acrescente uma linha ao array `RAW`:

```js
['m','m','Pergunta?',['Resposta certa','Errada 1','Errada 2','Errada 3'],'Explicação curta.'],
```

- 1º campo, nível: `f` Recruta, `m` Agente, `d` Consultor, `l` Mentalista
- 2º campo, tipo: `m` múltipla escolha (a 1ª opção é a certa), `v` verdadeiro ou falso (use `true`/`false` no lugar das opções), `o` ordenar (opções na ordem certa)
- Um `1` no final marca a pergunta como spoiler pesado.

### Como criar um tema

Em `css/skins.css`, copie um bloco `[data-skin=...]` e troque as cores. Depois registre o tema no array `SKINS` em `js/core/progressao.js`, com nome, preço e as três cores da amostra.

## Créditos

Projeto de fã sem fins comerciais e sem ligação com a CBS ou a Warner Bros. Os fatos sobre a série foram conferidos em enciclopédias e wikis de fãs. Os personagens aparecem como dossiês com emblemas, sem retratos.
