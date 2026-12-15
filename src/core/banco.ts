/* ===== Banco de perguntas: ids estáveis e formato usado pelo jogo ===== */
const hash=(s:string):string=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const Q:Pergunta[]=RAW.map(r=>({id:r[6]||hash(r[2]),lv:r[0],t:r[1],q:r[2],a:r[3],x:r[4],sp:!!r[5]}));
