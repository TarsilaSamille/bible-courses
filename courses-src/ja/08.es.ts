import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Los grupos del verbo y la forma ます (masu)'),
  subtitle: T('行く (iku), 行きます (ikimasu), 行かない (ikanai)'),
  section: T('El verbo'),
  bibleRef: ['JHN.9.25', 'JHN.11.26', '1JN.4.8'],
  body: C(`En la forma de diccionario el verbo termina en sonido de u. A partir de ella se hacen la forma cortés, con {ます} (masu), y la negativa, con {ない} (nai).

## Grupo 1: la vocal cambia

{行く} (iku) da {行きます} (ikimasu) «voy» y {行かない} (ikanai) «no voy». La u final pasa a i antes de {ます} y a a antes de {ない}. En los verbos en {う}, la negativa tiene w: {言わない} (iwanai) «no digo».

## Grupo 2: cae la {る} (ru)

{食べる} (taberu) da {食べます} (tabemasu) y {食べない} (tabenai). Así también {見る} (miru) y {信じる} (shinjiru).

## Dos irregulares

{する} (suru) da {します} (shimasu) y {しない} (shinai). {来る} (kuru) da {来ます} (kimasu) y {来ない} (konai): el kanji es el mismo, la lectura cambia.

## Cuidado con la {る} (ru)

Algunos verbos en {る} son del grupo 1: {知る} (shiru) da {知ります} (shirimasu) y {知らない} (shiranai).

## La negativa cortés

{ます} pasa a {ません} (masen): {知りません} (shirimasen) «no sé».`),
  vocab: [
    V('行きます', '行く', 'ikimasu, voy, va (cortés)'),
    V('食べます', '食べる', 'tabemasu, como, come (cortés)'),
    V('知りません', '知る', 'shirimasen, no sé'),
    V('読む', '読む', 'yomu, leer'),
    V('飲む', '飲む', 'nomu, beber'),
    V('死ぬ', '死ぬ', 'shinu, morir'),
    V('帰る', '帰る', 'kaeru, volver a casa (grupo 1)'),
    V('入る', '入る', 'hairu, entrar (grupo 1)'),
  ],
  rules: [
    { n: '1', text: T('Grupo 1: u pasa a i + {ます} (masu), a + {ない} (nai).') },
    { n: '2', text: T('Grupo 2: quita {る} (ru) y añade {ます} (masu) o {ない} (nai).') },
    { n: '3', text: T('Irregulares: {する} (suru) y {来る} (kuru).') },
  ],
  notes: [
    { label: T('El caso de {ある} (aru)'), text: T('{ある} (aru) da {あります} (arimasu), pero su negativa es solo {ない} (nai): {水がない} (mizu ga nai) «no hay agua».') },
  ],
  examples: [
    { text: 'わたしは知りません', translit: 'Watashi wa shirimasen.', gloss: T('Yo no sé.') },
    { text: 'いつまでも死なない', translit: 'Itsu made mo shinanai.', gloss: T('No muere jamás.') },
    { text: '神を知らない', translit: 'Kami o shiranai.', gloss: T('No conoce a Dios.') },
  ],
  tables: [
    { caption: T('Tres formas de cada verbo'), head: [T('Diccionario'), T('Cortés'), T('Negativa simple'), T('Sentido')], rows: [['行く (iku)', '行きます (ikimasu)', '行かない (ikanai)', T('ir')], ['言う (iu)', '言います (iimasu)', '言わない (iwanai)', T('decir')], ['読む (yomu)', '読みます (yomimasu)', '読まない (yomanai)', T('leer')], ['知る (shiru)', '知ります (shirimasu)', '知らない (shiranai)', T('saber')], ['食べる (taberu)', '食べます (tabemasu)', '食べない (tabenai)', T('comer')], ['する (suru)', 'します (shimasu)', 'しない (shinai)', T('hacer')], ['来る (kuru)', '来ます (kimasu)', '来ない (konai)', T('venir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('La forma cortés de {信じる} (shinjiru), del grupo 2, es:'), options: [T('信じります (shinjirimasu)'), T('信じるます (shinjirumasu)'), T('信じます (shinjimasu)')], answer: 2, explanation: T('En el grupo 2 la {る} (ru) cae antes de {ます} (masu).') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {行く} (iku) «ir» en la forma cortés, afirmativa, todo en hiragana: ___'), answer: ['いきます', '行きます'], hint: T('En el grupo 1 la u pasa a i.'), explanation: T('{く} (ku) pasa a {き} (ki) y entra {ます} (masu): {行きます} (ikimasu).') },
    { kind: 'choose', prompt: T('La negativa simple de {知る} (shiru), del grupo 1, es:'), options: [T('知ない (shinai)'), T('知りない (shirinai)'), T('知らない (shiranai)')], answer: 2, explanation: T('En el grupo 1 la vocal pasa a a antes de {ない} (nai): {る} (ru) se vuelve {ら} (ra).') },
    { kind: 'match', prompt: T('Une el verbo con su forma cortés.'), pairs: [{ a: '読む (yomu)', b: '読みます (yomimasu)' }, { a: '来る (kuru)', b: '来ます (kimasu)' }, { a: 'する (suru)', b: 'します (shimasu)' }, { a: '見る (miru)', b: '見ます (mimasu)' }], answer: [0, 1, 2, 3], explanation: T('{読む} es del grupo 1, {見る} del grupo 2, y los otros dos son irregulares.') },
  ],
};
