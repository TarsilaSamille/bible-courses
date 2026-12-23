// publicar.mts — main do bible-courses e ponteiro do submódulo no site.
// Cada etapa confere o que já está no GitHub: rodar de novo continua de onde parou.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const RAIZ = path.join(import.meta.dir, '..', '..');
const SITE = path.join(process.env.MESTRADO_ROOT ?? path.join(RAIZ, '..'), 'scriptorium');
const CONTEUDO = ['licoes', 'courses-src', 'courses', 'manifest.json'];

const git = (cwd: string, a: string[], env: Record<string, string> = {}) => {
  const r = spawnSync('git', a, { cwd, encoding: 'utf8', env: { ...process.env, ...env } });
  if (r.status !== 0) throw new Error(`git ${a[0]}: ${(r.stderr || r.stdout).trim().slice(-1000)}`);
  return r.stdout.trim();
};

/** Por que não dá para publicar daqui, ou null. */
export function impedimento(): string | null {
  if (!fs.existsSync(path.join(SITE, '.git'))) return `não achei a pasta do site em ${SITE}`;
  git(RAIZ, ['fetch', '-q', 'origin', 'main']);
  if (git(RAIZ, ['rev-list', '--count', 'origin/main..HEAD']) !== '0') return 'há commits de cursos que ainda não estão na main do GitHub';
  if (git(RAIZ, ['rev-list', '--count', 'HEAD..origin/main']) !== '0') return 'a pasta dos cursos está atrás da main (rode: git pull --ff-only)';
  const fora = git(RAIZ, ['status', '--porcelain', '--', 'scripts', 'schema', 'package.json']);
  return fora ? `há mudança de código sem commit:\n${fora}` : null;
}

export function publicar(cursos: string[]): void {
  git(RAIZ, ['add', '--', ...CONTEUDO]);
  if (git(RAIZ, ['diff', '--cached', '--name-only', '--', ...CONTEUDO])) {
    git(RAIZ, ['commit', '-q', '-m', `fix(cursos): correções${cursos.length ? ` em ${cursos.join(', ')}` : ''}`, '--', ...CONTEUDO]);
  }
  const sha = git(RAIZ, ['rev-parse', 'HEAD']);
  if (sha !== git(RAIZ, ['rev-parse', 'origin/main'])) git(RAIZ, ['push', 'origin', `${sha}:refs/heads/main`]);
  console.log(`Cursos na main: ${sha.slice(0, 10)}`);

  for (let vez = 1; ; vez++) {
    git(SITE, ['fetch', '-q', '--no-recurse-submodules', 'origin', 'main']);
    const base = git(SITE, ['rev-parse', 'origin/main']);
    if (git(SITE, ['ls-tree', base, 'bible-courses']).split(/\s+/)[2] === sha) return console.log('O site já aponta para esta versão.');
    // Commit montado fora da pasta: não toca em nada que esteja aberto no site.
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cursos-'));
    try {
      const env = { GIT_INDEX_FILE: path.join(tmp, 'index') };
      git(SITE, ['read-tree', base], env);
      git(SITE, ['update-index', '--cacheinfo', `160000,${sha},bible-courses`], env);
      const novo = git(SITE, ['commit-tree', git(SITE, ['write-tree'], env), '-p', base, '-m', `chore(cursos): atualiza bible-courses para ${sha.slice(0, 10)}`]);
      git(SITE, ['push', '--no-verify', 'origin', `${novo}:refs/heads/main`]);
      return console.log(`Site na main: ${novo.slice(0, 10)} (o CI confere e publica).`);
    } catch (e) {
      if (vez >= 3) throw e;
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
}
