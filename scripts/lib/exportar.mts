// exportar.mts — regrava courses/<id>.json na forma canônica e o manifesto.
//
// É a mesma conta do `export:courses` do site, trazida para cá para que uma
// correção de conteúdo não dependa do repositório do aplicativo. A versão do
// curso (contentVersion) sai do próprio conteúdo.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type Obj = Record<string, unknown>;
const RAIZ = join(import.meta.dir, '..', '..');
const TEXTO = new Set(['pt', 'en', 'es']);
const CELULA = new Set(['gloss', 'a', 'b']);
const sha = (b: string | Buffer) => createHash('sha256').update(b).digest('hex');

const celula = (v: unknown): unknown =>
  Array.isArray(v) ? { pt: v[0] ?? '', en: v[1] ?? '', es: v[2] ?? '' } : v;

const normalizar = (v: unknown): unknown => {
  if (Array.isArray(v)) return v.map(normalizar);
  if (v === null || typeof v !== 'object') return v;
  const o = v as Obj;
  if (typeof o.pt === 'string' && typeof o.en === 'string' && Object.keys(o).every((k) => TEXTO.has(k))) {
    return o.es === undefined ? { pt: o.pt, en: o.en } : { pt: o.pt, en: o.en, es: o.es };
  }
  const saida: Obj = {};
  for (const [k, x] of Object.entries(o)) {
    if (k === 'rows' && Array.isArray(x)) saida[k] = x.map((l: unknown[]) => l.map(celula));
    else if ((k === 'head' || k === 'options') && Array.isArray(x)) saida[k] = x.map(celula);
    else saida[k] = CELULA.has(k) ? celula(x) : normalizar(x);
  }
  return saida;
};

/** Regrava os cursos pedidos (ou todos) e o manifesto. Devolve os que mudaram. */
export function exportar(ids?: string[], soConferir = false): string[] {
  const arqManifesto = join(RAIZ, 'manifest.json');
  const textoManifesto = readFileSync(arqManifesto, 'utf8');
  const manifesto = JSON.parse(textoManifesto);
  const mudou: string[] = [];
  for (const entrada of manifesto.courses) {
    if (ids && !ids.includes(entrada.id)) continue;
    const arq = join(RAIZ, entrada.file);
    const antes = readFileSync(arq, 'utf8');
    const { schemaVersion, contentVersion: _v, section: _s, ...curso } = JSON.parse(antes);
    const corpo = normalizar(curso) as Obj;
    const contentVersion = `1.0.0+g${sha(JSON.stringify(corpo)).slice(0, 8)}`;
    const texto = `${JSON.stringify({ schemaVersion, ...corpo, contentVersion }, null, 2)}\n`;
    const buf = Buffer.from(texto, 'utf8');
    if (texto !== antes) {
      mudou.push(entrada.id);
      if (!soConferir) writeFileSync(arq, buf);
    }
    Object.assign(entrada, {
      contentVersion,
      lessons: (corpo.lessons as unknown[]).length,
      bytes: buf.length,
      sha256: sha(buf).slice(0, 16),
    });
  }
  const novo = `${JSON.stringify(manifesto, null, 2)}\n`;
  if (novo !== textoManifesto) {
    if (!mudou.length) mudou.push('manifest.json');
    if (!soConferir) writeFileSync(arqManifesto, novo);
  }
  return mudou;
}
