import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Os grupos do verbo e a forma ます (masu)'),
  subtitle: T('行く (iku), 行きます (ikimasu), 行かない (ikanai)'),
  section: T('O verbo'),
  bibleRef: ['JHN.9.25', 'JHN.11.26', '1JN.4.8'],
  body: C(`Na forma de dicionário o verbo termina em som de u. A partir dela se fazem a forma educada, com {ます} (masu), e a negativa, com {ない} (nai).

## Grupo 1: a vogal muda

{行く} (iku) faz {行きます} (ikimasu) «vou» e {行かない} (ikanai) «não vou». O u final vira i antes de {ます} e a antes de {ない}. Nos verbos em {う}, a negativa tem w: {言わない} (iwanai) «não digo».

## Grupo 2: o {る} (ru) cai

{食べる} (taberu) faz {食べます} (tabemasu) e {食べない} (tabenai). Assim também {見る} (miru) e {信じる} (shinjiru).

## Dois irregulares

{する} (suru) faz {します} (shimasu) e {しない} (shinai). {来る} (kuru) faz {来ます} (kimasu) e {来ない} (konai): o kanji é o mesmo, a leitura muda.

## Cuidado com o {る} (ru)

Alguns verbos em {る} são do grupo 1: {知る} (shiru) faz {知ります} (shirimasu) e {知らない} (shiranai).

## A negativa educada

{ます} vira {ません} (masen): {知りません} (shirimasen) «não sei».`),
  vocab: [
    V('行きます', '行く', 'ikimasu, vou, vai (educado)'),
    V('食べます', '食べる', 'tabemasu, como, come (educado)'),
    V('知りません', '知る', 'shirimasen, não sei'),
    V('読む', '読む', 'yomu, ler'),
    V('飲む', '飲む', 'nomu, beber'),
    V('死ぬ', '死ぬ', 'shinu, morrer'),
    V('帰る', '帰る', 'kaeru, voltar para casa (grupo 1)'),
    V('入る', '入る', 'hairu, entrar (grupo 1)'),
  ],
  rules: [
    { n: '1', text: T('Grupo 1: u vira i + {ます} (masu), a + {ない} (nai).') },
    { n: '2', text: T('Grupo 2: tire {る} (ru) e junte {ます} (masu) ou {ない} (nai).') },
    { n: '3', text: T('Irregulares: {する} (suru) e {来る} (kuru).') },
  ],
  notes: [
    { label: T('O caso de {ある} (aru)'), text: T('{ある} (aru) faz {あります} (arimasu), mas a negativa é só {ない} (nai): {水がない} (mizu ga nai) «não há água».') },
  ],
  examples: [
    { text: 'わたしは知りません', translit: 'Watashi wa shirimasen.', gloss: T('Eu não sei.') },
    { text: 'いつまでも死なない', translit: 'Itsu made mo shinanai.', gloss: T('Nunca morre.') },
    { text: '神を知らない', translit: 'Kami o shiranai.', gloss: T('Não conhece a Deus.') },
  ],
  tables: [
    { caption: T('Três formas de cada verbo'), head: [T('Dicionário'), T('Educada'), T('Negativa simples'), T('Sentido')], rows: [['行く (iku)', '行きます (ikimasu)', '行かない (ikanai)', T('ir')], ['言う (iu)', '言います (iimasu)', '言わない (iwanai)', T('dizer')], ['読む (yomu)', '読みます (yomimasu)', '読まない (yomanai)', T('ler')], ['知る (shiru)', '知ります (shirimasu)', '知らない (shiranai)', T('saber')], ['食べる (taberu)', '食べます (tabemasu)', '食べない (tabenai)', T('comer')], ['する (suru)', 'します (shimasu)', 'しない (shinai)', T('fazer')], ['来る (kuru)', '来ます (kimasu)', '来ない (konai)', T('vir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('A forma educada de {信じる} (shinjiru), do grupo 2, é:'), options: [T('信じります (shinjirimasu)'), T('信じるます (shinjirumasu)'), T('信じます (shinjimasu)')], answer: 2, explanation: T('No grupo 2 o {る} (ru) cai antes de {ます} (masu).') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {行く} (iku) «ir» na forma educada, afirmativa, tudo em hiragana: ___'), answer: ['いきます', '行きます'], hint: T('No grupo 1 o u vira i.'), explanation: T('{く} (ku) vira {き} (ki) e entra {ます} (masu): {行きます} (ikimasu).') },
    { kind: 'choose', prompt: T('A negativa simples de {知る} (shiru), do grupo 1, é:'), options: [T('知ない (shinai)'), T('知りない (shirinai)'), T('知らない (shiranai)')], answer: 2, explanation: T('No grupo 1 a vogal vira a antes de {ない} (nai): {る} (ru) passa a {ら} (ra).') },
    { kind: 'match', prompt: T('Ligue o verbo à sua forma educada.'), pairs: [{ a: '読む (yomu)', b: '読みます (yomimasu)' }, { a: '来る (kuru)', b: '来ます (kimasu)' }, { a: 'する (suru)', b: 'します (shimasu)' }, { a: '見る (miru)', b: '見ます (mimasu)' }], answer: [0, 1, 2, 3], explanation: T('{読む} é do grupo 1, {見る} do grupo 2, e os outros dois são irregulares.') },
  ],
};
