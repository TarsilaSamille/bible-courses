// fonte.mts — corrige um campo dentro de um courses-src/<id>/<nn>.<lang>.ts.
//
// Acha o campo pela árvore do TypeScript e troca só aquele literal: o resto do
// arquivo, com comentários e formatação, fica como estava.
import ts from 'typescript';

export type Lang = 'pt' | 'en' | 'es';
export const LANGS: Lang[] = ['pt', 'en', 'es'];
export class Conflito extends Error {}

const abrir = (fonte: string) => {
  const sf = ts.createSourceFile('licao.ts', fonte, ts.ScriptTarget.Latest, true);
  const exp = sf.statements.find(ts.isExportAssignment);
  if (!exp || !ts.isObjectLiteralExpression(exp.expression)) throw new Error('a lição não exporta um objeto');
  return exp.expression;
};

export const passos = (campo: string): Array<string | number> => {
  if (!/^[a-zA-Z]+(\[\d+\]|\.[a-zA-Z]+)*$/.test(campo)) throw new Error(`campo inválido: ${campo}`);
  return [...campo.matchAll(/\[(\d+)\]|([a-zA-Z]+)/g)].map((m) => (m[1] === undefined ? m[2]! : Number(m[1])));
};

const nomeDe = (p: ts.ObjectLiteralElementLike) =>
  p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : '';
const chamada = (n: ts.Node): ts.CallExpression | null =>
  ts.isCallExpression(n) && ts.isIdentifier(n.expression) ? n : null;
const funcao = (n: ts.Node) => (chamada(n)?.expression as ts.Identifier | undefined)?.text;

/** Um passo na árvore; null quando o campo não existe. */
const descer = (n: ts.Node, p: string | number): ts.Node | null => {
  if (typeof p === 'number') return ts.isArrayLiteralExpression(n) ? (n.elements[p] ?? null) : null;
  if (funcao(n) === 'V') return chamada(n)!.arguments[['form', 'lemma', 'gloss'].indexOf(p)] ?? null;
  if (!ts.isObjectLiteralExpression(n)) return null;
  const prop = n.properties.find((x) => nomeDe(x) === p);
  return prop && ts.isPropertyAssignment(prop) ? prop.initializer : null;
};

const literal = (s: string) =>
  s.includes('\n')
    ? `\`${s.replace(/[\\`]|\$\{/g, (m) => `\\${m}`)}\``
    : `'${s.replace(/[\\']/g, (m) => `\\${m}`)}'`;

const ehTexto = (v: unknown): v is Record<Lang, string> =>
  !!v && typeof v === 'object' && !Array.isArray(v) && 'pt' in v && Object.keys(v).every((k) => LANGS.includes(k as Lang));

/** O valor do JSON de correção escrito como fonte, no idioma do arquivo. */
export const escrever = (v: unknown, lang: Lang, corpo = false): string => {
  if (typeof v === 'string') return literal(v);
  if (ehTexto(v)) {
    if (typeof v[lang] !== 'string' || !v[lang].trim()) throw new Error(`falta o texto em ${lang}`);
    return `${corpo ? 'C' : 'T'}(${literal(v[lang])})`;
  }
  if (Array.isArray(v)) return `[${v.map((x) => escrever(x, lang)).join(', ')}]`;
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if ('form' in o && 'lemma' in o) {
      const { form, lemma, lang: _l, ...g } = o;
      if (!ehTexto(g) || typeof g[lang] !== 'string') throw new Error('vocabulário precisa de form, lemma, pt, en e es');
      return `V(${literal(String(form))}, ${literal(String(lemma))}, ${literal(g[lang])})`;
    }
    return `{ ${Object.entries(o).map(([k, x]) => `${k}: ${escrever(x, lang)}`).join(', ')} }`;
  }
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  throw new Error('valor vazio');
};

const trocar = (f: string, a: number, b: number, novo: string) => f.slice(0, a) + novo + f.slice(b);

const achar = (fonte: string, campo: string) => {
  let pai: ts.Node = abrir(fonte);
  const ps = passos(campo);
  for (const p of ps.slice(0, -1)) {
    const x = descer(pai, p);
    if (!x) throw new Error(`o campo ${campo} não existe`);
    pai = x;
  }
  return { pai, ultimo: ps.at(-1)!, no: descer(pai, ps.at(-1)!) };
};

/** O literal de texto de um campo: 'x', `x`, T('x') ou C(`x`). */
const textoDe = (no: ts.Node | null): ts.StringLiteralLike | null => {
  const alvo = no && ['T', 'C'].includes(funcao(no) ?? '') ? chamada(no)!.arguments[0]! : no;
  return alvo && ts.isStringLiteralLike(alvo) ? alvo : null;
};

export const lerTexto = (fonte: string, campo: string): string | null => textoDe(achar(fonte, campo).no)?.text ?? null;

/** Troca `de` por `para` dentro do texto do campo. Devolve a mesma fonte se já estava feito. */
export const substituir = (fonte: string, campo: string, de: string, para: string, todas = false): string => {
  const alvo = textoDe(achar(fonte, campo).no);
  if (!alvo) throw new Error(`o campo ${campo} não é um texto`);
  if (!de) throw new Error('"de" está vazio');
  const texto = alvo.text;
  const jaFeito = para !== '' && texto.includes(para) && !texto.split(para).join('').includes(de);
  if (jaFeito) return fonte;
  const vezes = texto.split(de).length - 1;
  if (!vezes) throw new Conflito(`não achei "${de.slice(0, 80)}" em ${campo}`);
  if (vezes > 1 && !todas) throw new Conflito(`"${de.slice(0, 80)}" aparece ${vezes} vezes em ${campo} (use mais contexto, ou "todas": true)`);
  return trocar(fonte, alvo.getStart(), alvo.getEnd(), literal(texto.split(de).join(para)));
};

/** Põe um valor inteiro no campo; cria o campo (ou o item no fim da lista) se não existir. */
export const definir = (fonte: string, campo: string, valor: unknown, lang: Lang): string => {
  const { pai, ultimo, no } = achar(fonte, campo);
  const novo = escrever(valor, lang, campo === 'body');
  if (no) {
    // T('x') e 'x' dentro de V(): a glosa é um literal simples ali.
    if (funcao(pai) === 'V') {
      const v = ehTexto(valor) ? valor[lang] : valor;
      return trocar(fonte, no.getStart(), no.getEnd(), literal(String(v)));
    }
    return trocar(fonte, no.getStart(), no.getEnd(), novo);
  }
  const lista = ts.isArrayLiteralExpression(pai) ? pai.elements : ts.isObjectLiteralExpression(pai) ? pai.properties : null;
  if (!lista) throw new Error(`não dá para criar ${campo}`);
  if (typeof ultimo === 'number' && ultimo !== lista.length) throw new Error(`${campo}: a lista tem ${lista.length} itens`);
  const item = typeof ultimo === 'number' ? novo : `${ultimo}: ${novo}`;
  if (!lista.length) return trocar(fonte, pai.getStart() + 1, pai.getEnd() - 1, item);
  const fim = lista[lista.length - 1]!.getEnd();
  return trocar(fonte, fim, fim, `,\n${item}`);
};

/** Tira um campo ou um item de lista. */
export const remover = (fonte: string, campo: string): string => {
  const { pai, no } = achar(fonte, campo);
  if (!no) return fonte;
  const alvo = ts.isObjectLiteralExpression(pai) ? no.parent : no;
  let fim = alvo.getEnd();
  const virgula = /^\s*,/.exec(fonte.slice(fim));
  if (virgula) fim += virgula[0].length;
  return trocar(fonte, alvo.getFullStart(), fim, '');
};

/** Muda a posição da resposta certa de um `choose`, levando a opção junto. */
export const moverResposta = (fonte: string, exercicio: string, para: number): string => {
  const ops = achar(fonte, `${exercicio}.options`).no;
  const resp = achar(fonte, `${exercicio}.answer`).no;
  if (!ops || !ts.isArrayLiteralExpression(ops) || !resp || !ts.isNumericLiteral(resp)) return fonte;
  const de = Number(resp.text);
  if (de === para || para >= ops.elements.length) return fonte;
  const [a, b] = [ops.elements[de]!, ops.elements[para]!];
  const trocas = [
    { n: a, t: b.getText() },
    { n: b, t: a.getText() },
    { n: resp as ts.Node, t: String(para) },
  ].sort((x, y) => y.n.getStart() - x.n.getStart());
  return trocas.reduce((f, { n, t }) => trocar(f, n.getStart(), n.getEnd(), t), fonte);
};
