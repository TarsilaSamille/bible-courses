import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Verb groups and the ます (masu) form'),
  subtitle: T('行く (iku), 行きます (ikimasu), 行かない (ikanai)'),
  section: T('The verb'),
  bibleRef: ['JHN.9.25', 'JHN.11.26', '1JN.4.8'],
  body: C(`In the dictionary form the verb ends in a u sound. From it you make the polite form, with {ます} (masu), and the negative, with {ない} (nai).

## Group 1: the vowel changes

{行く} (iku) gives {行きます} (ikimasu) "I go" and {行かない} (ikanai) "I do not go". The final u becomes i before {ます} and a before {ない}. In verbs ending in {う}, the negative has a w: {言わない} (iwanai) "I do not say".

## Group 2: {る} (ru) drops

{食べる} (taberu) gives {食べます} (tabemasu) and {食べない} (tabenai). So do {見る} (miru) and {信じる} (shinjiru).

## Two irregular verbs

{する} (suru) gives {します} (shimasu) and {しない} (shinai). {来る} (kuru) gives {来ます} (kimasu) and {来ない} (konai): the kanji is the same, the reading changes.

## Be careful with {る} (ru)

Some verbs in {る} belong to group 1: {知る} (shiru) gives {知ります} (shirimasu) and {知らない} (shiranai).

## The polite negative

{ます} becomes {ません} (masen): {知りません} (shirimasen) "I do not know".`),
  vocab: [
    V('行きます', '行く', 'ikimasu, go, goes (polite)'),
    V('食べます', '食べる', 'tabemasu, eat, eats (polite)'),
    V('知りません', '知る', 'shirimasen, I do not know'),
    V('読む', '読む', 'yomu, to read'),
    V('飲む', '飲む', 'nomu, to drink'),
    V('死ぬ', '死ぬ', 'shinu, to die'),
    V('帰る', '帰る', 'kaeru, to go back home (group 1)'),
    V('入る', '入る', 'hairu, to enter (group 1)'),
  ],
  rules: [
    { n: '1', text: T('Group 1: u becomes i + {ます} (masu), a + {ない} (nai).') },
    { n: '2', text: T('Group 2: drop {る} (ru) and add {ます} (masu) or {ない} (nai).') },
    { n: '3', text: T('Irregular: {する} (suru) and {来る} (kuru).') },
  ],
  notes: [
    { label: T('The case of {ある} (aru)'), text: T('{ある} (aru) gives {あります} (arimasu), but its negative is just {ない} (nai): {水がない} (mizu ga nai) "there is no water".') },
  ],
  examples: [
    { text: 'わたしは知りません', translit: 'Watashi wa shirimasen.', gloss: T('I do not know.') },
    { text: 'いつまでも死なない', translit: 'Itsu made mo shinanai.', gloss: T('Never dies.') },
    { text: '神を知らない', translit: 'Kami o shiranai.', gloss: T('Does not know God.') },
  ],
  tables: [
    { caption: T('Three forms of each verb'), head: [T('Dictionary'), T('Polite'), T('Plain negative'), T('Meaning')], rows: [['行く (iku)', '行きます (ikimasu)', '行かない (ikanai)', T('to go')], ['言う (iu)', '言います (iimasu)', '言わない (iwanai)', T('to say')], ['読む (yomu)', '読みます (yomimasu)', '読まない (yomanai)', T('to read')], ['知る (shiru)', '知ります (shirimasu)', '知らない (shiranai)', T('to know')], ['食べる (taberu)', '食べます (tabemasu)', '食べない (tabenai)', T('to eat')], ['する (suru)', 'します (shimasu)', 'しない (shinai)', T('to do')], ['来る (kuru)', '来ます (kimasu)', '来ない (konai)', T('to come')]] },
  ],
  exercise: { kind: 'choose', prompt: T('The polite form of {信じる} (shinjiru), group 2, is:'), options: [T('信じります (shinjirimasu)'), T('信じるます (shinjirumasu)'), T('信じます (shinjimasu)')], answer: 2, explanation: T('In group 2 {る} (ru) drops before {ます} (masu).') },
  exercises: [
    { kind: 'fill', prompt: T('Put {行く} (iku) "to go" in the polite form, affirmative, all in hiragana: ___'), answer: ['いきます', '行きます'], hint: T('In group 1 the u becomes i.'), explanation: T('{く} (ku) becomes {き} (ki) and {ます} (masu) is added: {行きます} (ikimasu).') },
    { kind: 'choose', prompt: T('The plain negative of {知る} (shiru), group 1, is:'), options: [T('知ない (shinai)'), T('知りない (shirinai)'), T('知らない (shiranai)')], answer: 2, explanation: T('In group 1 the vowel becomes a before {ない} (nai): {る} (ru) turns into {ら} (ra).') },
    { kind: 'match', prompt: T('Match the verb with its polite form.'), pairs: [{ a: '読む (yomu)', b: '読みます (yomimasu)' }, { a: '来る (kuru)', b: '来ます (kimasu)' }, { a: 'する (suru)', b: 'します (shimasu)' }, { a: '見る (miru)', b: '見ます (mimasu)' }], answer: [0, 1, 2, 3], explanation: T('{読む} is group 1, {見る} is group 2, and the other two are irregular.') },
  ],
};
