/* ===== Tipos compartilhados do jogo =====
   Os arquivos de src/ são scripts clássicos (sem import/export): tudo que é
   declarado no topo fica visível para os outros arquivos, na ordem do index.html. */

/** f Recruta, m Agente, d Consultor, l Mentalista */
type Nivel = "f" | "m" | "d" | "l";
/** m múltipla escolha, v verdadeiro ou falso, o ordenar */
type TipoPergunta = "m" | "v" | "o";

/** Linha do banco gerado: [nível, tipo, texto, opções ou resposta, explicação, spoiler?] */
type LinhaPergunta =
  | [Nivel, TipoPergunta, string, string[] | boolean, string]
  | [Nivel, TipoPergunta, string, string[] | boolean, string, 1];

interface Pergunta {
  id: string;
  lv: Nivel;
  t: TipoPergunta;
  q: string;
  /** opções (a 1ª é a certa; em "o" estão na ordem certa) ou a resposta de V/F */
  a: any;
  x: string;
  sp: boolean;
}

interface Depoimento {
  s: string;
  /** v verdade, d dúvida, m mentira */
  k: "v" | "d" | "m";
  /** id da prova que desmente (só em mentiras) */
  e?: string;
  tell?: string;
  x: string;
}
interface Suspeito { n: string; r: string; st: Depoimento[] }
interface Caso {
  id: string;
  rand?: boolean;
  t: string;
  intro: string;
  /** [id, título, descrição] */
  ev: [string, string, string][];
  people: Suspeito[];
  /** [rótulo, opções com a certa primeiro] */
  acc: [string, string[]][];
  out: string;
}

interface Salvo {
  seen: Record<string, number>;
  best: Record<string, any>;
  ach: Record<string, number>;
  stats: { games: number; answered: number; correct: number; tea: number; missions?: number };
  daily: { last?: string; streak?: number; score?: number };
  sound: boolean;
  nosp: boolean;
  mem: number;
  mural: Record<string, { h: number }>;
  inv: Record<string, number>;
  lis: { best: number; ends: Record<string, number> };
  rand: number;
  dos: Record<string, number>;
  honor: boolean;
  xp: number;
  coins: number;
  skin: string;
  mark: string;
  owned: Record<string, number>;
  miss: any;
  nick?: string;
  conta?: { nome: string; token: string };
  historia?: Record<string, any>;
  cenas?: Record<string, number>;
  placarLocal?: Record<string, { n: string; p: number; d: string }[]>;
}

/** Ponte com o motor de casos em Go (WebAssembly), quando ele carrega */
interface Window {
  mentalistaMotor?: { gerarCaso(semente: number, dificuldade: number): string; versao(): string };
  Go?: any;
}
