import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Comparing'),
  subtitle: T('más grande que, tan fuerte como, el mayor'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['1CO.13.13', 'JHN.15.13', 'JHN.10.29'],
  body: C(`To compare, Spanish uses {más} "more", {menos} "less" and {tan} "as". There is no ending like the English "-er".

## More and less

{más} or {menos} + adjective + {que}: {más fuerte que él} "stronger than he is".

## Equality

{tan} + adjective + {como}: {tan fuerte como él} "as strong as he is". With a noun, {tanto} agrees: {tanta fe como él} "as much faith as he has".

## Four irregular ones

{bueno} makes {mejor} "better"; {malo}, {peor} "worse"; {grande}, {mayor} "greater"; {pequeño}, {menor} "smaller". With people, {mayor} and {menor} speak of age: {el hijo menor} "the younger son". For physical size people also say {más grande} and {más pequeño}.

## Before a number

With an amount, "than" is {de}: {más de veinte ovejas} "more than twenty sheep".

## The most of all

Put the article, and introduce the group with {de}, where English has "in": {la ciudad más grande del país} "the biggest city in the country". When nothing is compared, use {-ísimo}, "very": {santo}, {santísimo}; {grande}, {grandísimo}.`),
  vocab: [
    V('más', 'más', 'more'),
    V('menos', 'menos', 'less'),
    V('mejor', 'mejor', 'better'),
    V('peor', 'peor', 'worse'),
    V('mayor', 'mayor', 'greater; older'),
    V('menor', 'menor', 'smaller; younger'),
    V('pequeño', 'pequeño', 'small'),
    V('ciudad', 'ciudad', 'city'),
    V('fe', 'fe', 'faith'),
    V('oveja', 'oveja', 'sheep'),
  ],
  rules: [
    { n: '1', text: T('{más} or {menos} … {que}; {tan} … {como}.') },
    { n: '2', text: T('{mejor}, {peor}, {mayor}, {menor} do not take {más}.') },
    { n: '3', text: T('Amount: {más de} + number.') },
  ],
  notes: [
    { label: T('Altísimo'), text: T('In the Bible, {el Altísimo} is a name of God, "the Most High". It comes from {alto} "high" + {-ísimo}.') },
  ],
  examples: [
    { text: 'pero el mayor de ellos es el amor', gloss: T('But the greatest of them is love.') },
    { text: 'Nadie tiene mayor amor que este', gloss: T('No one has greater love than this.') },
    { text: 'Este hombre es tan fuerte como su padre.', gloss: T('This man is as strong as his father.') },
  ],
  tables: [
    { caption: T('Adjective and comparative'), head: [T('Adjective'), T('Comparative'), T('The most of all')], rows: [['bueno', 'mejor', 'el mejor'], ['malo', 'peor', 'el peor'], ['grande', 'mayor', 'el mayor'], ['pequeño', 'menor', 'el menor'], ['fuerte', 'más fuerte', 'el más fuerte']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: {Pedro es tan alto ___ su padre}.'), options: [T('que'), T('de'), T('como')], answer: 2, explanation: T('Equality is made with {tan} … {como}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Este pan es bueno, pero ese es ___" (comparative of {bueno}).'), answer: 'mejor', hint: T('It is one of the four irregular ones.'), explanation: T('The comparative of {bueno} is {mejor}, without {más}.') },
    { kind: 'choose', prompt: T('Which one means there are 21 sheep or more?'), options: [T('menos de veinte ovejas'), T('unas veinte ovejas'), T('más de veinte ovejas')], answer: 2, explanation: T('{más de} + number shows a greater amount. {unas veinte} would be "about twenty".') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'más', b: 'menos' }, { a: 'mejor', b: 'peor' }, { a: 'mayor', b: 'menor' }, { a: 'alto', b: 'bajo' }], answer: [0, 1, 2, 3], explanation: T('{mejor} and {peor} are about quality; {mayor} and {menor}, about size or age.') },
  ],
};
