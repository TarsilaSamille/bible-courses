import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The two kinds of adjective'),
  subtitle: T('新しい (atarashii), 静かな (shizuka na)'),
  section: T('Adjectives and degree'),
  bibleRef: ['JHN.10.11', 'JHN.13.34', 'GEN.1.31'],
  body: C(`Japanese has two kinds of adjective. Both come before the noun and have no gender or plural.

## Those ending in {い} (i)

{新しい} (atarashii) "new", {大きい} (ōkii) "big". They go straight before the noun: {新しい本} (atarashii hon) "a new book". On their own they already make the sentence: {本は新しい} (hon wa atarashii) "the book is new".

## They change like verbs

The final {い} drops and another ending comes in. Negative: {新しくない} (atarashikunai) "is not new". Past: {新しかった} (atarashikatta) "was new". Past negative: {新しくなかった} (atarashikunakatta).

## The case of "good"

{良い} (yoi) "good" is {いい} (ii) in conversation. The other forms come from {良い}: {良くない} (yokunai), {良かった} (yokatta).

## Those that need {な} (na)

{静か} (shizuka) "calm" needs {な} before the noun: {静かな人} (shizuka na hito) "a calm person". At the end of the sentence it leans on the verb "to be": {海は静かです} (umi wa shizuka desu) "the sea is calm". The negative is {静かではない} (shizuka de wa nai).`),
  vocab: [
    V('新しい', '新しい', 'atarashii, new'),
    V('大きい', '大きい', 'ōkii, big'),
    V('小さい', '小さい', 'chiisai, small'),
    V('良い', '良い', 'yoi, good'),
    V('高い', '高い', 'takai, high, tall'),
    V('軽い', '軽い', 'karui, light (not heavy)'),
    V('静か', '静か', 'shizuka, calm, quiet'),
    V('忠実', '忠実', 'chūjitsu, faithful'),
    V('柔和', '柔和', 'nyūwa, gentle, meek'),
  ],
  rules: [
    { n: '1', text: T('In {い} (i): negative {くない} (kunai), past {かった} (katta).') },
    { n: '2', text: T('The other kind: {な} (na) before the noun, {です} (desu) at the end.') },
    { n: '3', text: T('"Good" in the past: {良かった} (yokatta).') },
  ],
  notes: [
    { label: T('To be polite'), text: T('Add {です} (desu) to the adjective in {い} (i): {新しいです} (atarashii desu), {新しかったです} (atarashikatta desu). The past stays in the adjective, not in {です}.') },
  ],
  examples: [
    { text: 'わたしはよい羊飼である', translit: 'Watashi wa yoi hitsujikai de aru.', gloss: T('I am the good shepherd.') },
    { text: 'わたしは、新しいいましめをあなたがたに与える', translit: 'Watashi wa, atarashii imashime o anatagata ni ataeru.', gloss: T('I give you a new commandment.') },
    { text: 'それは、はなはだ良かった', translit: 'Sore wa, hanahada yokatta.', gloss: T('It was very good.') },
  ],
  tables: [
    { caption: T('The four forms'), head: [T('Form'), '新しい (atarashii)', '静か (shizuka)'], rows: [[T('is'), '新しい (atarashii)', '静かだ (shizuka da)'], [T('is not'), '新しくない (atarashikunai)', '静かではない (shizuka de wa nai)'], [T('was'), '新しかった (atarashikatta)', '静かだった (shizuka datta)'], [T('was not'), '新しくなかった (atarashikunakatta)', '静かではなかった (shizuka de wa nakatta)'], [T('before a noun'), '新しい本 (atarashii hon)', '静かな人 (shizuka na hito)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "is not big", from {大きい} (ōkii)?'), options: [T('大きいない (ōkiinai)'), T('大きなくい (ōkinakui)'), T('大きくない (ōkikunai)')], answer: 2, explanation: T('The final {い} (i) becomes {く} (ku) before {ない} (nai).') },
  exercises: [
    { kind: 'fill', prompt: T('Put {高い} (takai) "high" in the plain affirmative past ("was high"), in hiragana: ___'), answer: ['たかかった', '高かった'], hint: T('Take away {い} (i) and put the past ending.'), explanation: T('{い} (i) goes and {かった} (katta) comes in: {高かった} (takakatta).') },
    { kind: 'choose', prompt: T('How do you say "a calm person"?'), options: [T('静かい人 (shizukai hito)'), T('人静かな (hito shizuka na)'), T('静かな人 (shizuka na hito)')], answer: 2, explanation: T('{静か} (shizuka) does not end in {い} (i), so it needs {な} (na) before the noun.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: '小さい (chiisai)', b: T('is small') }, { a: '小さくない (chiisakunai)', b: T('is not small') }, { a: '小さかった (chiisakatta)', b: T('was small') }, { a: '小さくなかった (chiisakunakatta)', b: T('was not small') }], answer: [0, 1, 2, 3], explanation: T('{くない} (kunai) negates, {かった} (katta) makes it past, and {くなかった} (kunakatta) does both.') },
  ],
};
