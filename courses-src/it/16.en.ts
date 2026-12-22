import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Prepositions with the article'),
  subtitle: T('del, alla, dal, nel, sul'),
  section: T('Sentence and noun'),
  bibleRef: ['GEN.1.2', 'MAT.28.19', 'MRK.4.38'],
  body: C(`Five prepositions merge with the definite article: {di}, {a}, {da}, {in}, {su}.

## How they are formed

{di} becomes {de-} and {in} becomes {ne-}. Before {l} the sound doubles: {di} + {la} = {della}, {a} + {lo} = {allo}. With {il} it does not: {in} + {il} = {nel}.

## What each one means

{di} "of", possession and material: {la parola di Dio}. {a} "to, at, in": {vado a Roma}, {abito a Roma}. {da} "from, by, at someone's place": {vengo dall’Italia}, {vado da Pietro} "I am going to Peter's". {in} "in": {in Italia}. {su} "on".

## Place: a or in

A city takes {a}; a country or region takes {in}: {a Roma}, {in Italia}. For coming from: {da Roma}, {dall’Italia}.

## The ones that do not merge

{con}, {per}, {tra} and {fra} stay separate: {con il padre}, {per la vita}. {tra} and {fra} are "between, among", and with time "in, from now": {tra due giorni}.`),
  vocab: [
    V('di', 'di', 'of'),
    V('a', 'a', 'to, at, in'),
    V('in', 'in', 'in'),
    V('su', 'su', 'on'),
    V('con', 'con', 'with'),
    V('per', 'per', 'for, through'),
    V('tra', 'tra', 'between; in (time)'),
    V('superficie', 'superficie', 'surface'),
    V('battezzare', 'battezzare', 'to baptize'),
    V('santo', 'santo', 'holy'),
  ],
  rules: [
    { n: '1', text: T('{di}, {a}, {da}, {in}, {su} + definite article = one word.') },
    { n: '2', text: T('City: {a}. Country: {in}. Origin: {da}.') },
    { n: '3', text: T('Going to someone\'s home or presence: {da}.') },
  ],
  notes: [
    { label: T('Col and coi'), text: T('{con} + {il} sometimes appears as {col}, in speech and older texts. Today {con il} is normal.') },
  ],
  examples: [
    { text: 'sulla superficie delle acque', gloss: T('over the surface of the waters') },
    { text: 'nel nome del Padre, del Figlio e dello Spirito Santo', gloss: T('in the name of the Father, the Son and the Holy Spirit') },
    { text: 'Vengo dall’Italia e abito a Lisbona.', gloss: T('I come from Italy and live in Lisbon.') },
  ],
  tables: [
    { caption: T('The merged forms'), head: [T('Preposition'), 'il', 'lo', 'la', 'l’', 'i', 'gli', 'le'], rows: [['di', 'del', 'dello', 'della', 'dell’', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'all’', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dall’', 'dai', 'dagli', 'dalle'], ['in', 'nel', 'nello', 'nella', 'nell’', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sull’', 'sui', 'sugli', 'sulle']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I come from Italy" is:'), options: [T('Vengo della Italia'), T('Vengo dall’Italia'), T('Vengo a Italia')], answer: 1, explanation: T('Origin is {da}, and {Italia} takes the article: {da} + {l’}.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {in} + {la}: "___ casa del Padre".'), answer: 'nella', hint: T('{in} changes to ne-.'), explanation: T('{in} becomes {ne-} and the l doubles.') },
    { kind: 'choose', prompt: T('{vado da Pietro} means:'), options: [T('I come from Peter'), T('I am going to Peter\'s'), T('I am going with Peter')], answer: 1, explanation: T('With a person and a verb of going, {da} marks the destination.') },
    { kind: 'match', prompt: T('Match the parts with the merged form.'), pairs: [{ a: 'di + gli', b: 'degli' }, { a: 'a + il', b: 'al' }, { a: 'su + la', b: 'sulla' }, { a: 'da + i', b: 'dai' }], answer: [0, 1, 2, 3], explanation: T('The article is the one the noun takes on its own.') },
  ],
};
