import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Reading: Psalm 23'),
  subtitle: T('Jehová es mi pastor; nada me faltará'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Futures and short possessives are the most frequent forms in this psalm. Notice also to whom the poet speaks.

## Verses 1 to 3: he

{Jehová es mi pastor; nada me faltará}. The subject of {faltará} is {nada}, and since it comes before the verb there is no {no}. Then come futures for "he": {me hará descansar} "he will make me rest", {me pastoreará}, {Confortará}, {Me guiará}. God is spoken of in the third person.

## Verse 4: you

{Aunque ande} "even if I walk": {ande} is the subjunctive of {andar}, a possibility. {No temeré mal alguno}: {alguno} after the noun negates strongly. Then the poet turns to God: {tú estarás conmigo}. {Tu vara y tu cayado} "your rod and your staff" are two subjects, so {infundirán} is plural.

## Verse 5: still you

{Aderezas mesa} "you prepare a table" and {Unges mi cabeza} "you anoint my head" are in the present, with the {-s} of {tú}. {está rebosando} "is overflowing" is {estar} + gerund.

## Verse 6

{el bien y la misericordia me seguirán}: two subjects again, and plural. {moraré} "I will dwell" is "I".`),
  vocab: [
    V('pasto', 'pasto', 'pasture'),
    V('reposo', 'reposo', 'rest'),
    V('guiar', 'guiar', 'to guide'),
    V('senda', 'senda', 'path'),
    V('valle', 'valle', 'valley'),
    V('sombra', 'sombra', 'shadow'),
    V('vara', 'vara', 'rod'),
    V('cayado', 'cayado', 'staff'),
    V('aliento', 'aliento', 'courage, breath'),
    V('copa', 'copa', 'cup'),
    V('aceite', 'aceite', 'oil'),
    V('misericordia', 'misericordia', 'mercy'),
  ],
  rules: [
    { n: '1', text: T('{aunque} + subjunctive: a possibility, {Aunque ande}.') },
    { n: '2', text: T('Two subjects take a plural verb: {me infundirán}, {me seguirán}.') },
    { n: '3', text: T('{-s} on the verb: the poet speaks to God, {Unges}.') },
  ],
  notes: [
    { label: T('Two words to watch'), text: T('{aceite} is "oil". {largos días} are "long days": in Spanish {largo} means "long", not "large", which is {grande}; "wide" is {ancho}.') },
  ],
  examples: [
    { text: 'Jehová es mi pastor; nada me faltará.', gloss: T('Jehovah is my shepherd; I will lack nothing.') },
    { text: 'Aunque ande en valle de sombra de muerte', gloss: T('Even if I walk in a valley of the shadow of death') },
    { text: 'Unges mi cabeza con aceite; mi copa está rebosando.', gloss: T('You anoint my head with oil; my cup is overflowing.') },
  ],
  tables: [
    { caption: T('Who is the subject'), head: [T('Verb'), T('Subject'), T('Verse')], rows: [['faltará', 'nada', '1'], ['me guiará', 'Jehová', '3'], ['temeré', 'yo', '4'], ['infundirán', 'tu vara y tu cayado', '4'], ['unges', 'tú', '5'], ['me seguirán', 'el bien y la misericordia', '6']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why is {infundirán} plural?'), options: [T('the subject is {Jehová}'), T('the subject is {valle}'), T('the subject is {tu vara y tu cayado}')], answer: 2, explanation: T('Two things give the poet courage, and the verb counts both.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the future of {temer}: "No ___ mal alguno" (I).'), answer: 'temeré', hint: T('Whole infinitive + the "I" ending.'), explanation: T('The "I" future ends in {-é}, with an accent.') },
    { kind: 'choose', prompt: T('From which verse does the poet speak directly to God?'), options: [T('1'), T('6'), T('4')], answer: 2, explanation: T('In verse 4 comes {tú estarás conmigo}. Until then God was "he", and in verse 6 is so again.') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'moraré', b: 'yo' }, { a: 'unges', b: 'tú' }, { a: 'guiará', b: 'él' }, { a: 'seguirán', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('The verb ending is enough to know who acts in each line.') },
  ],
};
