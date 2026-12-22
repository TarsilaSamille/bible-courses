import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Numbers'),
  subtitle: T('uno, undici, ventuno, quarantesimo'),
  section: T('Numbers, conjunctions and gerund'),
  bibleRef: ['GEN.1.5', 'LUK.1.26', 'JHN.21.16-17'],
  body: C(`From 1 to 10: {uno}, {due}, {tre}, {quattro}, {cinque}, {sei}, {sette}, {otto}, {nove}, {dieci}.

## From 11 to 19

{undici}, {dodici}, {tredici}, {quattordici}, {quindici}, {sedici}, {diciassette}, {diciotto}, {diciannove}. From 17 on, the ten moves to the front.

## The tens

{venti}, {trenta}, {quaranta}, {cinquanta}, {sessanta}, {settanta}, {ottanta}, {novanta}. Everything is written as one word. Before {uno} and {otto} the vowel drops: {ventuno}, {ventotto}. A final {tre} gains an accent: {ventitré}.

## Hundred and thousand

{cento} does not change: {duecento}. {mille} becomes {mila}: {duemila}.

## Ordinals

{primo}, {secondo}, {terzo}, {quarto}, {quinto}, {sesto}, {settimo}, {ottavo}, {nono}, {decimo}. From 11 on, as a rule, take off the final vowel and add {-esimo}: {undicesimo}, {quarantesimo}. They agree with the noun: {la prima volta}.`),
  vocab: [
    V('tre', 'tre', 'three'),
    V('sette', 'sette', 'seven'),
    V('dodici', 'dodici', 'twelve'),
    V('quindici', 'quindici', 'fifteen'),
    V('venti', 'venti', 'twenty'),
    V('cento', 'cento', 'hundred'),
    V('mille', 'mille', 'thousand'),
    V('primo', 'primo', 'first'),
    V('secondo', 'secondo', 'second'),
    V('volta', 'volta', 'time (occasion)'),
  ],
  rules: [
    { n: '1', text: T('Numbers are written as one word: {trentadue}.') },
    { n: '2', text: T('{ventuno}, {ventotto}: the vowel of the ten drops.') },
    { n: '3', text: T('{mille} in the singular, {-mila} in the plural.') },
  ],
  notes: [
    { label: T('Hours and dates'), text: T('{sono le tre} "it is three o\'clock", {è l’una} "it is one o\'clock". In dates only the 1st is ordinal: {il primo maggio}, {il due maggio}.') },
  ],
  examples: [
    { text: 'Fu sera, poi fu mattina: primo giorno.', gloss: T('There was evening, then there was morning: the first day.') },
    { text: 'Al sesto mese, l’angelo Gabriele fu mandato da Dio', gloss: T('In the sixth month the angel Gabriel was sent by God.') },
    { text: 'Gli disse la terza volta', gloss: T('He said to him the third time') },
  ],
  tables: [
    { caption: T('Tricky numbers'), head: [T('Number'), T('Italian')], rows: [['11', 'undici'], ['15', 'quindici'], ['17', 'diciassette'], ['21', 'ventuno'], ['28', 'ventotto'], ['2000', 'duemila']] },
  ],
  exercise: { kind: 'choose', prompt: T('15 in Italian is:'), options: [T('quindice'), T('quindici'), T('cinquedici')], answer: 1, explanation: T('From 11 to 16 the ending is {-dici}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write 21 in words: ___'), answer: 'ventuno', hint: T('One vowel drops.'), explanation: T('{venti} + {uno}: the {i} drops before a vowel.') },
    { kind: 'choose', prompt: T('"The second letter" is:'), options: [T('la secondo lettera'), T('la seconda lettera'), T('la due lettera')], answer: 1, explanation: T('The ordinal agrees with {lettera}, feminine.') },
    { kind: 'match', prompt: T('Match the number with the ordinal.'), pairs: [{ a: 'tre', b: 'terzo' }, { a: 'sei', b: 'sesto' }, { a: 'nove', b: 'nono' }, { a: 'quaranta', b: 'quarantesimo' }], answer: [0, 1, 2, 3], explanation: T('Up to ten each has its own form; after that comes {-esimo}.') },
  ],
};
