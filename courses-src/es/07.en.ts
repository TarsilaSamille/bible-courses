import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Adjectives'),
  subtitle: T('el buen pastor, un mandamiento nuevo'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['JHN.10.11', 'JHN.13.34', 'JHN.15.1'],
  body: C(`An adjective tells what the noun is like and, unlike in English, agrees with it in gender and number.

## Agreement

Those in {-o} have four forms: {nuevo}, {nueva}, {nuevos}, {nuevas} "new". Those in {-e} and many in a consonant change only in the plural: {fuerte}, {fuertes} "strong"; {fácil}, {fáciles} "easy". Adjectives of place in a consonant add {-a}: {español}, {española}; so do those in {-dor}: {trabajador}, {trabajadora} "hard-working".

## The place

Normally it comes after the noun: {la vid verdadera} "the true vine". Before the noun, it gives a judgment or highlights a quality: {el buen pastor}.

## The ones that shorten

Before a masculine singular noun, {bueno}, {malo}, {primero} and {tercero} lose the {-o}: {buen día}, {mal día}, {primer día}, {tercer día}. {grande} becomes {gran} before both genders: {gran gozo} "great joy", {gran voz} "great voice".

## The place changes the meaning

{un hombre pobre} has no money; {un pobre hombre} is to be pitied. {un hombre grande} is big; {un gran hombre} is a great man.`),
  vocab: [
    V('nuevo', 'nuevo', 'new'),
    V('fuerte', 'fuerte', 'strong'),
    V('fácil', 'fácil', 'easy'),
    V('verdadero', 'verdadero', 'true'),
    V('grande', 'grande', 'big, great'),
    V('malo', 'malo', 'bad'),
    V('pobre', 'pobre', 'poor'),
    V('mandamiento', 'mandamiento', 'commandment'),
    V('gozo', 'gozo', 'joy'),
    V('vid', 'vid', 'vine'),
  ],
  rules: [
    { n: '1', text: T('The adjective agrees with the noun: {vida nueva}, {cielos nuevos}.') },
    { n: '2', text: T('{buen}, {mal}, {primer}, {tercer} before a masculine singular.') },
    { n: '3', text: T('{gran} before a singular noun, masculine or feminine.') },
  ],
  notes: [
    { label: T('santo and san'), text: T('Before a man\'s name {san} is used: {san Juan}, {san Pablo}. Before {To-} and {Do-} it stays whole: {santo Tomás}, {santo Domingo}.') },
  ],
  examples: [
    { text: 'Yo soy la vid verdadera', gloss: T('I am the true vine.') },
    { text: 'Un mandamiento nuevo os doy', gloss: T('A new commandment I give you.') },
    { text: 'el buen pastor su vida da por las ovejas', gloss: T('The good shepherd gives his life for the sheep.') },
  ],
  tables: [
    { caption: T('Forms of the adjective'), head: [T('Masculine'), T('Feminine'), 'Plural'], rows: [['nuevo', 'nueva', 'nuevos, nuevas'], ['fuerte', 'fuerte', 'fuertes'], ['fácil', 'fácil', 'fáciles'], ['español', 'española', 'españoles, españolas']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which phrase is right?'), options: [T('un bueno pastor'), T('un buen pastor'), T('un buena pastor')], answer: 1, explanation: T('Before a masculine singular noun, {bueno} shortens to {buen}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {grande}: "una ___ voz" ("a great voice").'), answer: 'gran', hint: T('Short form, before the noun.'), explanation: T('{grande} shortens to {gran} before a singular noun, also in the feminine.') },
    { kind: 'choose', prompt: T('{un pobre hombre} is a man who:'), options: [T('has no money'), T('is to be pitied'), T('begs for a living')], answer: 1, explanation: T('Before the noun, {pobre} shows the speaker\'s feeling. After the noun, it is about money.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'nuevo', b: 'nueva' }, { a: 'español', b: 'española' }, { a: 'trabajador', b: 'trabajadora' }, { a: 'fuerte', b: 'fuerte' }], answer: [0, 1, 2, 3], explanation: T('{-e} serves both genders; {-o} becomes {-a}; {español} and {trabajador} add {-a}.') },
  ],
};
