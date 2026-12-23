import { expect, test } from 'bun:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { compilar, doPublicado, emTexto, fontes, LICOES, VERSAO } from './licoes.mts';

// O comando de correções escreve de volta em licoes/: ida e volta não pode mudar nada.
for (const curso of Object.keys(VERSAO))
  test(`${curso}: JSON publicado -> texto -> as mesmas fontes`, () => {
    const antes = compilar(curso);
    const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'licoes-'));
    for (const [f, t] of emTexto(doPublicado(curso), antes)) fs.writeFileSync(path.join(pasta, f), t);
    const depois = compilar(curso, pasta);
    fs.rmSync(pasta, { recursive: true });
    expect(depois.erros).toEqual([]);
    expect([...depois.refs]).toEqual([...antes.refs]);
    expect(fontes(depois.L)).toEqual(fontes(antes.L));
    expect(fs.existsSync(LICOES)).toBe(true);
  }, 20000);
