// licoes.mts — lê licoes/<curso>-NN.txt (uma lição inteira, com os três idiomas lado a lado),
// confere e devolve as lições no formato das fontes. O formato está em licoes/LEIAME.md.
import fs from 'node:fs';
import path from 'node:path';
import { escrever, LANGS } from './fonte.mts';

const RAIZ = path.join(import.meta.dir, '..', '..');
export const LICOES = path.join(RAIZ, 'licoes');
/** Versão da Bíblia citada em cada curso, quando o exemplo não diz outra. */
export const VERSAO: Record<string, string> = {
  ar: 'SVD', de: 'LUT', en: 'KJV', es: 'RV1960', fr: 'FRLSG', grc: 'TISCH', 'grc-mod': 'TISCH', heb: 'WLC', id: 'TB', it: 'NR06',
  ja: 'JPKJV', ko: 'KRV', la: 'VULG', pt: 'ARC09', 'pt-gram': 'ARC09', ru: 'SYNOD', zh: 'CUNPS',
};
/** Com a pasta de dados do site por perto, as citações são conferidas no texto bíblico. */
const DADOS = process.env.BIBLE_DATA ?? path.join(process.env.MESTRADO_ROOT ?? path.join(RAIZ, '..'), 'scriptorium/public/data');
const OSIS='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(' ');

export function compilar(curso: string, pasta = LICOES) {
const versao = VERSAO[curso] ?? '';
const precisaTranslit=['ar','heb','grc','grc-mod','ru','ko','ja','zh'].includes(curso);
const erros:string[]=[],avisos:string[]=[];
const arqs=fs.readdirSync(pasta).filter(f=>new RegExp('^'+curso+'-\\d+\\.txt$').test(f)).sort();
const linhas=arqs.flatMap(f=>[`\0${f}`,...fs.readFileSync(path.join(pasta,f),'utf8').split('\n')]);let arquivo='';
const tri=(s:string,onde:string):any=>{const p=s.split(' | ').map(x=>x.trim());if(p.length===1)return{pt:p[0],en:p[0],es:p[0]};if(p.length!==3){erros.push(`${onde}: ${p.length} idiomas em "${s.slice(0,70)}"`);return{pt:p[0],en:p[1]??p[0],es:p[2]??p[0]}}return{pt:p[0],en:p[1],es:p[2]}};
const cel=(s:string,o:string)=>s.includes(' | ')?tri(s,o):s.trim();
const secoes:Record<string,any>={};const onde:string[]=[];const refs=new Map<string,string>();const temTexto=fs.existsSync(path.join(DADOS,'bolls')); const L:any[]=[]; let l:any=null,idioma='',buf:string[]=[],vez=0;
for(const bruta of linhas){
  if(bruta.startsWith('\0')){arquivo=bruta.slice(1);continue}
  if(idioma){ if(bruta==='>'){l.body[idioma]=buf.join('\n').trim();idioma='';}else buf.push(bruta); continue; }
  const s=bruta.trim(); if(!s)continue; const o=`L${l?.id??0}`;
  let m=/^<(pt|en|es)$/.exec(s); if(m){idioma=m[1];buf=[];continue}
  if(s.startsWith('@@ ')){const[,k,r]=/^@@ (\S+) (.*)$/.exec(s)!;secoes[k]=tri(r,o);continue}
  const c=s.split(' ')[0],r=s.slice(c.length).trim(),p=r.split(' :: ').map(x=>x.trim());
  if(c==='#'){l={id:L.length+1,title:tri(r,o),subtitle:null,section:null,bibleRef:[],body:{},vocab:[],rules:[],notes:[],examples:[],tables:[],ex:[]};L.push(l);onde.push(arquivo)}
  else if(c==='~')l.subtitle=tri(r,o);
  else if(c==='@'){l.section=secoes[r];if(!l.section)erros.push(`${o}: seção ${r}`)}
  else if(c==='%')l.bibleRef=r.split(/,\s*/);
  else if(c==='v'){const i=r.indexOf(': ');const[f,le]=r.slice(0,i).split('=');l.vocab.push({form:f.trim(),lemma:(le??f).trim(),...tri(r.slice(i+2),o)})}
  else if(c==='r')l.rules.push({n:String(l.rules.length+1),text:tri(r,o)});
  else if(c==='n')l.notes.push({label:tri(p[0],o),text:tri(p[1]??'',o)});
  else if(c==='x'){const q=/\s*\[([^\]]+)\]$/.exec(p[0]!);const texto=p[0]!.replace(/\s*\[[^\]]+\]$/,'');const tl=p.length>2?p[1]:'';l.examples.push({text:texto,...(tl?{translit:tl}:{}),gloss:tri(p[p.length-1]??'',o)});refs.set(`${l.id}|${texto}`,q?.[1]??'');if(tl.includes('*'))erros.push(`${o}: transliteração por preencher`);if(p.length>3)erros.push(`${o}: exemplo com partes demais`);if(!tl&&precisaTranslit&&/[^\x00-\u024f\u1e00-\u1eff\u2000-\u206f]/.test(texto))erros.push(`${o}: exemplo sem transliteração: ${texto.slice(0,40)}`);if(q)citar(texto,q[1]!,o)}
  else if(c==='t')l.tables.push({caption:tri(r,o),head:[],rows:[]});
  else if(c==='h')l.tables.at(-1).head=r.split(' || ').map(x=>cel(x,o));
  else if(c==='-')l.tables.at(-1).rows.push(r.split(' || ').map(x=>cel(x,o)));
  else if(c==='?'){const ops=p[1]!.split(' ;; ').map(x=>tri(x,o));const n=ops.length,alvo=(vez++*3+l.id)%n;const certa=ops.shift()!;ops.splice(alvo,0,certa);for(const g of LANGS)if(new Set(ops.map((x:any)=>x[g])).size!==n)erros.push(`${o}: opções repetidas em ${g}: ${p[0]}`);l.ex.push({kind:'choose',prompt:tri(p[0]!,o),options:ops,answer:alvo,explanation:tri(p[2]??'',o)});if(!p[2])erros.push(`${o}: sem explicação: ${p[0]}`)}
  else if(c==='_'){l.ex.push({kind:'fill',prompt:tri(p[0]!,o),answer:p[1]!.includes(' ;; ')?p[1]!.split(' ;; ').map(x=>x.trim()):p[1],hint:tri(p[2]??'',o),explanation:tri(p[3]??'',o)});if(!p[3])erros.push(`${o}: fill sem explicação`);if(!p[0]!.includes('___'))erros.push(`${o}: fill sem lacuna`)}
  else if(c==='&'){const pr=p[1]!.split(' ;; ').map(x=>{const[a,b]=x.split(' = ');return{a:cel(a!,o),b:cel(b??'',o)}});l.ex.push({kind:'match',prompt:tri(p[0]!,o),pairs:pr,answer:pr.map((_,i)=>i),explanation:tri(p[2]??'',o)});if(!p[2])erros.push(`${o}: match sem explicação`)}
  else erros.push(`${o}: linha estranha "${s.slice(0,60)}"`);
}
function norm(s:string){return s.normalize('NFD').replace(/<[^>]*>/g,' ').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,versaoCJK()?'':' ').trim()}
function versaoCJK(){return ['zh','ja','ko'].includes(curso)}
function citar(t:string,ref:string,o:string){if(!temTexto)return;const[r,v=versao]=ref.split(' ');const[b,c,vs]=r!.split('.');const n=OSIS.indexOf(b!)+1;try{const cap=JSON.parse(fs.readFileSync(path.join(DADOS,'bolls',v!,String(n),`${c}.json`),'utf8'));const[a,z=a]=vs!.split('-').map(Number);const tx=norm(cap.filter((x:any)=>x.verse>=a!&&x.verse<=z!).map((x:any)=>x.text).join(' '));const jp=(q:string)=>curso==='ja'?q.replace(/[ぁ-ゖ]/g,''):q;for(const f of t.split('…'))if(curso==='ja'&&jp(tx).includes(jp(norm(f))))continue;else if(!(' '+tx+' ').includes(versaoCJK()?norm(f):' '+norm(f)+' '))erros.push(`${o}: citação não bate ${ref}: "${f.trim()}" <> ${tx.slice(0,200)}`)}catch(e){erros.push(`${o}: ref ${ref}: ${(e as Error).message.slice(0,80)}`)}}
let dic=new Set<string>();const D=path.join(DADOS,'dict',({'grc-mod':'grc','pt-gram':'pt'} as any)[curso]??curso);
if(fs.existsSync(D))for(const f of fs.readdirSync(D).filter(f=>/^\d+\.json$/.test(f))){const j=JSON.parse(fs.readFileSync(path.join(D,f),'utf8'));for(const[k,e] of Object.entries<any>(j)){dic.add(k.normalize('NFC').toLowerCase());if(e.root)dic.add(String(e.root).normalize('NFC').toLowerCase())}}
const fora=new Set<string>();
for(const x of L){const o=`L${x.id}`;
  if(/\*\}/.test(JSON.stringify(x)))erros.push(`${o}: marca {palavra*} por preencher`);
  for(const g of LANGS){if(!x.body[g])erros.push(`${o}: sem corpo ${g}`);else{const a=(x.body[g].match(/\{/g)??[]).length;if(a!==(x.body[g].match(/\}/g)??[]).length)erros.push(`${o}: chaves ${g}`);}}
  const usadas=new Set((x.body.pt?.match(/\{[^}]+\}/g)??[]).map((y:string)=>y.slice(1,-1)));
  for(const g of ['en','es'])for(const u of usadas)if(!x.body[g]?.includes(`{${u}}`))avisos.push(`${o}: {${u}} só no pt, falta em ${g}`);
  for(const v of x.vocab){if(dic.size&&!v.lemma.toLowerCase().normalize('NFC').split(/[ -]/).every((w:string)=>dic.has(w))&&!dic.has(v.lemma.toLowerCase().normalize('NFC')))fora.add(`${o}:${v.lemma}`)}
  if(versaoCJK()){const C=/[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]/;const ve=(v:any,q:string)=>{for(const g of LANGS)if(C.test(String(v?.[g]??'').replace(/\{[^}]*\}/g,'')))erros.push(`${o}: caractere nativo fora de {chaves} em ${q} (${g}): ${String(v[g]).slice(0,60)}`)};ve(x.body,'corpo');x.rules.forEach((r:any)=>ve(r.text,'regra'));x.notes.forEach((n:any)=>{ve(n.label,'nota');ve(n.text,'nota')});x.ex.forEach((e:any)=>{if(e.kind!=='fill')ve(e.prompt,'pergunta');if(e.hint)ve(e.hint,'dica')})}
  for(const e of x.ex)if(e.kind==='fill')for(const g of LANGS){const limpo=(q:string)=>` ${q.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ')} `;for(const r of [e.answer].flat())if(r.length>2&&(limpo(e.prompt[g]).includes(limpo(r))||limpo(e.hint[g]).includes(limpo(r))))avisos.push(`${o}: resposta "${r}" aparece na pergunta ou na dica (${g})`)}
  for(const e of x.ex)if(e.kind==='match')for(const lado of ['a','b'])for(const g of LANGS){const v=e.pairs.map((p:any)=>typeof p[lado]==='string'?p[lado]:p[lado][g]);if(new Set(v).size!==v.length)erros.push(`${o}: par repetido no match (${g})`)}
  if(!x.section||!x.subtitle||!x.notes.length||!x.examples.length||x.vocab.length<4||x.ex.length<3||!x.rules.length)erros.push(`${o}: incompleta (voc ${x.vocab.length}, ex ${x.ex.length}, regras ${x.rules.length}, notas ${x.notes.length}, exemplos ${x.examples.length})`);
  if(!x.bibleRef.length)avisos.push(`${o}: sem bibleRef`);
  for(const t of x.tables)for(const r of t.rows)if(r.length!==t.head.length)erros.push(`${o}: tabela ${t.caption.pt}: ${r.length}/${t.head.length}`);
}
return { L, erros, avisos, fora: [...fora], secoes, onde, refs };
}

/** As três fontes de cada lição: caminho relativo a courses-src/<curso> -> conteúdo. */
export function fontes(L: any[]): Map<string, string> {
  const saida = new Map<string, string>();
  for (const x of L) {
    const nn = String(x.id).padStart(2, '0');
    for (const g of LANGS) {
      const { ex, ...r } = x;
      const o: any = { ...r, exercise: ex[0], exercises: ex.slice(1) };
      if (!o.bibleRef.length) delete o.bibleRef;
      const lista = (v: any[]) => (v.length ? `[\n${v.map((y) => `    ${escrever(y, g)},`).join('\n')}\n  ]` : '[]');
      const out = Object.entries(o)
        .map(([k, v]: any) => `  ${k}: ${k === 'body' ? escrever(v, g, true) : Array.isArray(v) && k !== 'bibleRef' ? lista(v) : escrever(v, g)},`)
        .join('\n');
      saida.set(`${nn}.${g}.ts`, `import { C, T, V } from '../shared.mts';\n\nexport default {\n${out}\n};\n`);
    }
  }
  return saida;
}

const igual = (v: any) => v.pt === v.en && v.pt === v.es;
const tres = (v: any): string => (v == null ? '' : typeof v === 'string' ? v : igual(v) && v.pt !== '' ? v.pt : `${v.pt} | ${v.en} | ${v.es}`);

/** Célula de tabela ou de par: o que veio traduzido volta com os três idiomas, mesmo iguais. */
const cela = (v: any): string => (typeof v === 'string' ? v : `${v.pt} | ${v.en} | ${v.es}`);

/** O contrário de compilar: escreve as lições em texto, nos mesmos arquivos de onde vieram. */
export function emTexto(L: any[], antes: ReturnType<typeof compilar>): Map<string, string> {
  const chave = new Map(Object.entries(antes.secoes).map(([k, v]) => [JSON.stringify(v), k]));
  const arq = new Map<string, string[]>();
  const definidas = new Set<string>();
  L.forEach((l, i) => {
    const f = antes.onde[i] ?? antes.onde.at(-1)!;
    if (!arq.has(f)) arq.set(f, i ? [] : Object.entries(antes.secoes).map(([k, v]) => `@@ ${k} ${tres(v)}`));
    const s = arq.get(f)!;
    let k = chave.get(JSON.stringify(l.section));
    if (!k) {
      k = `secao${l.id}`;
      chave.set(JSON.stringify(l.section), k);
    }
    if (!antes.secoes[k] && !definidas.has(k)) {
      s.push(`@@ ${k} ${tres(l.section)}`);
      definidas.add(k);
    }
    const velhos = antes.L[i]?.examples ?? [];
    s.push('', `# ${tres(l.title)}`, `~ ${tres(l.subtitle)}`, `@ ${k}`);
    if (l.bibleRef.length) s.push(`% ${l.bibleRef.join(', ')}`);
    for (const g of LANGS) s.push(`<${g}`, l.body[g], '>');
    for (const v of l.vocab) s.push(`v ${v.form}${v.lemma === v.form ? '' : `=${v.lemma}`}: ${tres({ pt: v.pt, en: v.en, es: v.es })}`);
    for (const r of l.rules) s.push(`r ${tres(r.text)}`);
    for (const n of l.notes) s.push(`n ${tres(n.label)} :: ${tres(n.text)}`);
    l.examples.forEach((e: any, j: number) => {
      const ref = antes.refs.get(`${l.id}|${e.text}`) ?? antes.refs.get(`${l.id}|${velhos[j]?.text}`) ?? '';
      s.push(`x ${e.text}${ref ? ` [${ref}]` : ''}${e.translit ? ` :: ${e.translit}` : ''} :: ${tres(e.gloss)}`);
    });
    for (const t of l.tables) {
      s.push(`t ${tres(t.caption)}`, `h ${t.head.map(cela).join(' || ')}`);
      for (const r of t.rows) s.push(`- ${r.map(cela).join(' || ')}`);
    }
    for (const e of l.ex) {
      const fim = tres(e.explanation);
      if (e.kind === 'choose') {
        const o = [...e.options];
        const [certa] = o.splice(e.answer, 1);
        s.push(`? ${tres(e.prompt)} :: ${[certa, ...o].map(tres).join(' ;; ')} :: ${fim}`);
      } else if (e.kind === 'fill') s.push(`_ ${tres(e.prompt)} :: ${[e.answer].flat().join(' ;; ')} :: ${tres(e.hint)} :: ${fim}`);
      else s.push(`& ${tres(e.prompt)} :: ${e.pairs.map((p: any) => `${cela(p.a)} = ${cela(p.b)}`).join(' ;; ')} :: ${fim}`);
    }
  });
  return new Map([...arq].map(([f, s]) => [f, `${s.join('\n').trim()}\n`]));
}

/** As lições do courses/<curso>.json publicado, na mesma forma que `compilar` devolve. */
export function doPublicado(curso: string): any[] {
  const { lessons } = JSON.parse(fs.readFileSync(path.join(RAIZ, 'courses', `${curso}.json`), 'utf8'));
  return lessons.map((l: any) => ({
    ...l,
    bibleRef: l.bibleRef ?? [],
    vocab: l.vocab.map((v: any) => ({ form: v.form, lemma: v.lemma, ...(v.gloss ?? { pt: v.pt, en: v.en, es: v.es }) })),
    notes: l.notes ?? [],
    tables: l.tables ?? [],
    ex: [l.exercise, ...(l.exercises ?? [])],
  }));
}
