import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('As outras letras e a consoante final'),
  subtitle: T('빛, 땅, 책'),
  section: T('A escrita'),
  bibleRef: ['GEN.1.3', 'JHN.8.12', 'MAT.28.18'],
  body: C(`Faltam três grupos de letras. Quase todas se formam a partir das que você já conhece.

## Com sopro

{ㅋ} (k), {ㅌ} (t), {ㅍ} (p) e {ㅊ} (ch) saem com um sopro forte de ar: {포도} (podo) «uva», {친구} (chingu) «amigo».

## Letras duplas

{ㄲ} (kk), {ㄸ} (tt), {ㅃ} (pp), {ㅆ} (ss) e {ㅉ} (jj) saem tensas, sem sopro: {땅} (ttang) «terra». O sopro e a tensão mudam a palavra: {달} (dal) é «lua», {딸} (ttal) é «filha».

## Vogais combinadas

{ㅐ} (ae) e {ㅔ} (e) soam quase iguais na fala de hoje: {책} (chaek) «livro», {세상} (sesang) «mundo». Outras começam com «u» rápido, como {ㅘ} (wa) em {왕} (wang) «rei».

## A consoante final

A consoante de baixo se chama {받침} (batchim). Nessa posição só existem sete sons. Por isso {빛} (bit) «luz» se escreve com {ㅊ} (ch), mas sozinha termina em som de «t». O ar não chega a ser solto.

Se vem uma partícula ou terminação que começa por vogal, a letra recupera seu som e passa para a sílaba seguinte: {빛이} (bichi). A escrita não muda.`),
  vocab: [
    V('책', '책', 'livro'),
    V('빛', '빛', 'luz'),
    V('땅', '땅', 'terra'),
    V('친구', '친구', 'amigo'),
    V('세상', '세상', 'mundo'),
    V('왕', '왕', 'rei'),
    V('딸', '딸', 'filha'),
    V('달', '달', 'lua'),
    V('포도', '포도', 'uva'),
    V('떡', '떡', 'bolo de arroz'),
  ],
  rules: [
    { n: '1', text: T('{ㅋ}, {ㅌ}, {ㅍ} e {ㅊ} têm sopro; as letras duplas são tensas e sem sopro.') },
    { n: '2', text: T('No fim da sílaba há sete sons: k, n, t, l, m, p, ng.') },
    { n: '3', text: T('Antes de partícula ou terminação com vogal, a consoante final passa para a sílaba seguinte; só {ㅇ} (ng) fica onde está.') },
  ],
  notes: [
    { label: T('O pão e o {떡} (tteok)'), text: T('Na Bíblia coreana antiga, o pão aparece como {떡} (tteok), o bolo de arroz da mesa coreana. O pão de trigo de hoje se chama {빵} (ppang), palavra que veio do português através do japonês.') },
  ],
  examples: [
    { text: '빛이 있으라', translit: 'bichi isseura', gloss: T('Haja luz.') },
    { text: '하늘과 땅', translit: 'haneulgwa ttang', gloss: T('O céu e a terra.') },
    { text: '세상의 빛', translit: 'sesangui bit', gloss: T('A luz do mundo.') },
  ],
  tables: [
    { caption: T('Simples, com sopro e dupla'), head: [T('Simples'), T('Com sopro'), T('Dupla')], rows: [['ㄱ (g, k)', 'ㅋ (k)', 'ㄲ (kk)'], ['ㄷ (d, t)', 'ㅌ (t)', 'ㄸ (tt)'], ['ㅂ (b, p)', 'ㅍ (p)', 'ㅃ (pp)'], ['ㅈ (j)', 'ㅊ (ch)', 'ㅉ (jj)'], ['ㅅ (s)', T('não há'), 'ㅆ (ss)']] },
    { caption: T('Os sete sons finais'), head: [T('Som'), T('Letras'), T('Exemplo')], rows: [['k', 'ㄱ, ㅋ, ㄲ', '책 (chaek)'], ['n', 'ㄴ', '산 (san)'], ['t', 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ', '빛 (bit)'], ['l', 'ㄹ', '달 (dal)'], ['m', 'ㅁ', '이름 (ireum)'], ['p', 'ㅂ, ㅍ', '앞 (ap)'], ['ng', 'ㅇ', '땅 (ttang)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{빛} «luz», dita sozinha, termina em que som?'), options: [T('ch'), T('ng'), T('t')], answer: 2, explanation: T('No fim da sílaba, {ㅊ} (ch) se reduz ao som de «t»: {빛} (bit).') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul, num bloco só, a palavra «livro» (chaek): ___'), answer: '책', hint: T('A primeira letra tem sopro, e a vogal é {ㅐ} (ae).'), explanation: T('{ㅊ} (ch) + {ㅐ} (ae), com {ㄱ} (k) embaixo.') },
    { kind: 'choose', prompt: T('Qual palavra começa com consoante tensa?'), options: [T('달'), T('포도'), T('딸')], answer: 2, explanation: T('{딸} (ttal) «filha» começa com a letra dupla {ㄸ} (tt); {달} (dal) «lua» começa com a simples.') },
    { kind: 'match', prompt: T('Ligue a palavra ao som final.'), pairs: [{ a: '앞', b: 'p' }, { a: '책', b: 'k' }, { a: '달', b: 'l' }, { a: '왕', b: 'ng' }], answer: [0, 1, 2, 3], explanation: T('{앞} (ap) «frente» se escreve com {ㅍ} (p), mas no fim da sílaba o sopro desaparece.') },
  ],
};
