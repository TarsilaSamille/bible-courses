#!/usr/bin/env bun
/**
 * licoes/*.txt é onde se escrevem os cursos; courses-src/ e courses/ saem daqui.
 *
 *   bun run licoes <curso> [...]     confere, regrava courses-src/, courses/ e o manifesto
 *   bun run licoes --check           só confere (todos os cursos, ou os citados)
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { exportar } from './lib/exportar.mts';
import { compilar, fontes, LICOES, VERSAO } from './lib/licoes.mts';

const RAIZ = path.join(import.meta.dir, '..');
const args = process.argv.slice(2);
const soConferir = args.includes('--check');
const estranha = args.find((a) => (a.startsWith('--') ? a !== '--check' : !VERSAO[a]));
if (estranha || (!soConferir && !args.length)) {
  console.error(estranha ? `Não conheço: ${estranha}` : 'Diga o curso, ou use --check.');
  process.exit(2);
}
const pedidos = args.filter((a) => !a.startsWith('--'));
const cursos = pedidos.length ? pedidos : Object.keys(VERSAO).filter((c) => fs.existsSync(path.join(LICOES, `${c}-01.txt`)));

let ruins = 0;
const prontos = cursos.map((curso) => {
  const r = compilar(curso);
  console.log(`${curso}: ${r.L.length} lições, ${r.erros.length} erros, ${r.avisos.length} avisos`);
  for (const e of r.erros) console.error(`  ERRO ${e}`);
  if (pedidos.length) for (const a of r.avisos) console.log(`  aviso ${a}`);
  ruins += r.erros.length;
  return { curso, novas: fontes(r.L) };
});
if (ruins) process.exit(1);

for (const { curso, novas } of prontos) {
  const pasta = path.join(RAIZ, 'courses-src', curso);
  const sobra = fs.readdirSync(pasta).filter((f) => /^\d+\.(pt|en|es)\.ts$/.test(f) && !novas.has(f));
  const outras = [...novas].filter(([f, t]) => !fs.existsSync(path.join(pasta, f)) || fs.readFileSync(path.join(pasta, f), 'utf8') !== t);
  if (soConferir) {
    if (!sobra.length && !outras.length) continue;
    console.error(`${curso}: courses-src/ não bate com licoes/ (${[...outras.map(([f]) => f), ...sobra].slice(0, 6).join(', ')}). Rode: bun run licoes ${curso}`);
    ruins++;
    continue;
  }
  for (const f of sobra) fs.rmSync(path.join(pasta, f));
  for (const [f, t] of outras) fs.writeFileSync(path.join(pasta, f), t);
}
if (ruins) process.exit(1);
if (!soConferir) {
  const rodar = (...a: string[]) => {
    const r = spawnSync(process.execPath, ['run', ...a], { cwd: RAIZ, encoding: 'utf8' });
    if (r.status !== 0) {
      console.error((r.stdout + r.stderr).trim().slice(-3000));
      process.exit(1);
    }
  };
  for (const c of cursos) rodar('scripts/build-course.mts', c, '--force');
  exportar(cursos);
  rodar('check:content');
  console.log('Cursos montados e conferidos.');
}
