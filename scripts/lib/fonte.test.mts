import { describe, expect, test } from 'bun:test';
import { definir, lerTexto, moverResposta, remover, substituir } from './fonte.mts';

const F = `import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  body: C(\`Um {di- + X}.

Dois.\`),
  vocab: [V('dibuat', 'buat', 'ser feito')],
  exercise: {
    kind: 'choose',
    prompt: T('Qual?'),
    options: [T('certa'), T('b'), 'c'],
    answer: 0,
  },
};
`;

describe('fonte de lição', () => {
  test('troca só o trecho e é idempotente', () => {
    const a = substituir(F, 'body', '{di- + X}', '{di- + buat}');
    expect(lerTexto(a, 'body')).toBe('Um {di- + buat}.\n\nDois.');
    expect(substituir(a, 'body', '{di- + X}', '{di- + buat}')).toBe(a);
    expect(() => substituir(F, 'body', 'nada', 'x')).toThrow('não achei');
    expect(() => substituir(F, 'body', 'D', 'x')).not.toThrow();
    expect(() => substituir(F, 'body', 'i', 'x')).toThrow('vezes');
  });
  test('correção que acrescenta texto não é aplicada duas vezes', () => {
    const a = substituir(F, 'body', 'Dois', 'Dois e três');
    expect(substituir(a, 'body', 'Dois', 'Dois e três')).toBe(a);
  });
  test('vocabulário, campo novo e remoção', () => {
    expect(definir(F, 'vocab[0].gloss', { pt: "d'água", en: 'x', es: 'y' }, 'pt')).toContain("V('dibuat', 'buat', 'd\\'água')");
    expect(definir(F, 'vocab[1]', { form: 'a', lemma: 'b', pt: 'p', en: 'e', es: 's' }, 'es')).toContain("V('a', 'b', 's')");
    const e = definir(F, 'exercise.explanation', { pt: 'Porque sim.', en: 'x', es: 'y' }, 'pt');
    expect(lerTexto(e, 'exercise.explanation')).toBe('Porque sim.');
    expect(remover(e, 'exercise.explanation')).not.toContain('Porque sim');
    expect(lerTexto(remover(F, 'exercise.options[0]'), 'exercise.options[0]')).toBe('b');
  });
  test('a resposta certa anda com a opção', () => {
    const m = moverResposta(F, 'exercise', 2);
    expect(lerTexto(m, 'exercise.options[2]')).toBe('certa');
    expect(m).toContain('answer: 2');
    expect(lerTexto(m, 'exercise.options[0]')).toBe('c');
  });
});
