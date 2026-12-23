#!/usr/bin/env bun
/**
 * Aplica JSONs de correção nos cursos. Formato: docs/FORMATO-CORRECOES-CURSOS.md
 *
 *   bun run apply-correcoes-cursos <arquivo.json|pasta> [...]
 *     --dry-run        só mostra o antes e o depois
 *     --no-publish     corrige e confere, mas não publica
 *     --so-publicar    sem JSONs: publica o que já está corrigido aqui
 *
 * Corrige as lições (licoes/ e courses-src/), remonta courses/ e o manifesto, confere e publica: main
 * do bible-courses e o ponteiro do submódulo no site. O aplicativo do celular lê
 * os cursos do site, então não precisa de passo próprio.
 * Com uma correção recusada, nada é gravado.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { Conflito, definir, LANGS, lerTexto, moverResposta, remover, substituir, type Lang } from './lib/fonte.mts';
import { exportar } from './lib/exportar.mts';
import { compilar, doPublicado, emTexto, fontes as fontesDeLicoes, LICOES } from './lib/licoes.mts';
import { impedimento, publicar } from './lib/publicar.mts';

const RAIZ = path.join(import.meta.dir, '..');
const ESQUEMA = 'scriptorium-course-fixes/1';
const OPCOES = ['--dry-run', '--no-publish', '--so-publicar'];
const args = process.argv.slice(2);
const tem = (o: string) => args.includes(o);
const sair = (m: string): never => {
  console.error(m);
  process.exit(2);
};
const estranha = args.find((a) => a.startsWith('--') && !OPCOES.includes(a));
if (estranha) sair(`Opção desconhecida: ${estranha}`);

const arquivos = args
  .filter((a) => !a.startsWith('--'))
  .flatMap((a) => {
    if (!fs.existsSync(a)) return sair(`Não existe: ${a}`);
    if (!fs.statSync(a).isDirectory()) return [a];
    return fs.readdirSync(a).filter((f) => /\.json$/i.test(f) && !/^EXEMPLO/i.test(f)).sort().map((f) => path.join(a, f));
  });
if (tem('--so-publicar') ? arquivos.length : !arquivos.length) sair('Informe os JSONs de correção (ou só --so-publicar, sem JSONs).');

const publica = !tem('--dry-run') && !tem('--no-publish');
if (publica) {
  const motivo = impedimento();
  if (motivo) sair(`Não dá para publicar: ${motivo}\nNada foi gravado. Use --no-publish para só corrigir aqui.`);
}

type Texto = string | Partial<Record<Lang, string>>;
type Correcao = {
  licao: number; campo: string; de?: Texto; para?: Texto; valor?: unknown;
  remover?: boolean; todas?: boolean; op?: 'equilibrar'; nota?: string;
};

const fontes = new Map<string, string>();
const mudadas = new Set<string>();
const cursos = new Set<string>();
const erros: string[] = [];
let feitas = 0;
let iguais = 0;

const caminho = (curso: string, n: number, l: Lang) => path.join(RAIZ, 'courses-src', curso, `${String(n).padStart(2, '0')}.${l}.ts`);
const ler = (arq: string) => {
  if (!fontes.has(arq)) {
    if (!fs.existsSync(arq)) throw new Error(`não existe ${path.relative(RAIZ, arq)}`);
    fontes.set(arq, fs.readFileSync(arq, 'utf8'));
  }
  return fontes.get(arq)!;
};
const curto = (s: string | null) => (s === null ? '(não existia)' : s.length > 110 ? `${s.slice(0, 107)}...` : s).replace(/\n/g, '⏎');

function aplicar(curso: string, c: Correcao): void {
  const novas = new Map<string, string>();
  for (const l of LANGS) {
    const arq = caminho(curso, c.licao, l);
    const antes = ler(arq);
    let depois = antes;
    if (c.remover) depois = remover(antes, c.campo);
    else if (c.valor !== undefined) depois = definir(antes, c.campo, c.valor, l);
    else if (c.de !== undefined && c.para !== undefined) {
      const de = typeof c.de === 'string' ? c.de : c.de[l];
      const para = typeof c.para === 'string' ? c.para : c.para[l];
      if ((de === undefined) !== (para === undefined)) throw new Error(`"de" e "para" não têm os mesmos idiomas (${l})`);
      if (de === undefined || para === undefined) continue;
      depois = substituir(antes, c.campo, de, para, c.todas);
      if (depois !== antes) console.log(`  L${c.licao} ${c.campo} [${l}]: ${curto(de)} -> ${curto(para)}`);
    } else throw new Error('precisa de de+para, valor ou remover');
    if (depois !== antes) {
      novas.set(arq, depois);
      if (c.de === undefined) console.log(`  L${c.licao} ${c.campo} [${l}]: ${c.remover ? 'removido' : curto(JSON.stringify(c.valor))}`);
    }
  }
  if (!novas.size) return void iguais++;
  feitas++;
  for (const [a, t] of novas) {
    fontes.set(a, t);
    mudadas.add(a);
  }
  cursos.add(curso);
}

/** Espalha as respostas certas dos `choose` entre as posições, sempre do mesmo jeito. */
function equilibrar(curso: string): void {
  const pasta = path.join(RAIZ, 'courses-src', curso);
  const licoes = [...new Set(fs.readdirSync(pasta).map((f) => Number.parseInt(f, 10)).filter(Number.isInteger))].sort((a, b) => a - b);
  let vez = 0;
  for (const n of licoes) {
    const arqs = LANGS.map((l) => caminho(curso, n, l));
    for (let i = -1; ; i++) {
      const ex = i < 0 ? 'exercise' : `exercises[${i}]`;
      let tipo: string | null;
      try {
        tipo = lerTexto(ler(arqs[0]!), `${ex}.kind`);
      } catch {
        if (i < 0) continue;
        break;
      }
      if (tipo !== 'choose') continue;
      let k = 0;
      while (k < 5) {
        try {
          if (lerTexto(ler(arqs[0]!), `${ex}.options[${k}]`) === null) break;
        } catch {
          break;
        }
        k++;
      }
      if (!k) continue;
      const alvo = (vez++ * 3 + n) % k;
      for (const a of arqs) {
        const f = moverResposta(ler(a), ex, alvo);
        if (f === ler(a)) continue;
        fontes.set(a, f);
        mudadas.add(a);
        cursos.add(curso);
      }
    }
  }
  console.log(`  ${curso}: respostas de múltipla escolha espalhadas (${vez})`);
  feitas++;
}

for (const arq of arquivos) {
  const nome = path.basename(arq);
  let lote: any;
  try {
    lote = JSON.parse(fs.readFileSync(arq, 'utf8'));
  } catch (e) {
    erros.push(`${nome}: JSON inválido (${(e as Error).message})`);
    continue;
  }
  if (lote.schema !== ESQUEMA || typeof lote.curso !== 'string' || !Array.isArray(lote.aplicar)) {
    erros.push(`${nome}: precisa de schema "${ESQUEMA}", curso e aplicar[]`);
    continue;
  }
  if (!/^[a-z-]+$/.test(lote.curso) || !fs.existsSync(path.join(RAIZ, 'courses-src', lote.curso))) {
    erros.push(`${nome}: não existe o curso "${lote.curso}"`);
    continue;
  }
  console.log(`\n${nome} (${lote.aplicar.length} correções)`);
  lote.aplicar.forEach((c: Correcao, i: number) => {
    try {
      if (c.op === 'equilibrar') equilibrar(lote.curso);
      else if (c.op) throw new Error(`op desconhecida: ${c.op}`);
      else aplicar(lote.curso, c);
    } catch (e) {
      erros.push(`${nome} #${i + 1} L${c.licao} ${c.campo}: ${e instanceof Conflito ? 'conflito — ' : ''}${(e as Error).message}`);
    }
  });
}

console.log(`\n${feitas} aplicada(s), ${iguais} já estava(m) certa(s), ${erros.length} recusada(s).`);
for (const e of erros) console.error(`  RECUSADA ${e}`);
if (erros.length) sair('Nada foi gravado.');
if (tem('--dry-run')) process.exit(0);

const originais = new Map([...mudadas].map((a) => [a, fs.readFileSync(a, 'utf8')]));
for (const c of cursos) for (const f of [`courses/${c}.json`]) originais.set(path.join(RAIZ, f), fs.readFileSync(path.join(RAIZ, f), 'utf8'));
originais.set(path.join(RAIZ, 'manifest.json'), fs.readFileSync(path.join(RAIZ, 'manifest.json'), 'utf8'));
const rodar = (...a: string[]) => {
  const r = spawnSync(process.execPath, ['run', ...a], { cwd: RAIZ, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${a.join(' ')}\n${(r.stdout + r.stderr).trim().slice(-3000)}`);
};
try {
  for (const a of mudadas) fs.writeFileSync(a, fontes.get(a)!);
  for (const c of cursos) rodar('scripts/build-course.mts', c, '--force');
  exportar([...cursos]);
  // licoes/ é o original: recebe a correção e tem que gerar as mesmas fontes.
  for (const c of cursos) {
    const antes = compilar(c);
    if (!antes.L.length) continue;
    for (const f of new Set(antes.onde)) originais.set(path.join(LICOES, f), fs.readFileSync(path.join(LICOES, f), 'utf8'));
    for (const [f, t] of emTexto(doPublicado(c), antes)) fs.writeFileSync(path.join(LICOES, f), t);
    const depois = compilar(c);
    if (depois.erros.length) throw new Error(`${c}: ${depois.erros.join('\n')}`);
    for (const [f, t] of fontesDeLicoes(depois.L)) {
      const arq = path.join(RAIZ, 'courses-src', c, f);
      if (!originais.has(arq)) originais.set(arq, fs.readFileSync(arq, 'utf8'));
      fs.writeFileSync(arq, t);
    }
  }
  for (const c of cursos) rodar('scripts/build-course.mts', c, '--check');
  rodar('check:content');
} catch (e) {
  // Conferência falhou: volta tudo, para não deixar curso pela metade.
  for (const [a, t] of originais) fs.writeFileSync(a, t);
  sair(`A conferência falhou e desfiz as mudanças:\n${(e as Error).message}`);
}
console.log('Cursos remontados e conferidos.');

if (publica) publicar([...cursos]);
