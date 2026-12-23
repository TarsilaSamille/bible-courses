import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Prepositions and their cases'),
  subtitle: T('из дома, с горы, над водою, за нас'),
  section: T('The sentence and translation'),
  bibleRef: ['JHN.16.28', 'GEN.1.2', 'ROM.8.31', '1CO.15.3'],
  body: C(`Each preposition takes a case, and some change their meaning with the case.

## Where, where to, where from

Prepositions go in threes. Inside: {в доме} "in the house", {в дом} "into the house", {из дома} "out of the house". On top: {на горе} "on the mountain", {на гору} "onto the mountain", {с горы} "down from the mountain". With someone: {у отца} "at the father's", {к отцу} "to the father", {от отца} "from the father".

The {с} that means "off, down from" takes the genitive; the one that means "with" takes the instrumental.

## Position

{над} "over, above", {под} "under", {перед} "in front of" and {между} "between" take the instrumental: {над водой} "above the water".

## {за}

With the instrumental, {за} is "behind": {за домом} "behind the house". With the accusative it can be "for, in favour of": {за нас} "for us".

## Other useful ones

Genitive: {для} "for the good of", {после} "after", {против} "against". Dative: {по} "according to, along". Accusative: {про} "about", more at home in everyday speech. Prepositional: {при} "by, in the time of".`),
  vocab: [
    V('из', 'из', 'out of, from'),
    V('до', 'до', 'until, up to'),
    V('для', 'для', 'for'),
    V('после', 'после', 'after'),
    V('против', 'против', 'against'),
    V('над', 'над', 'over, above'),
    V('под', 'под', 'under'),
    V('за', 'за', 'behind; for'),
    V('по', 'по', 'according to, along'),
    V('про', 'про', 'about'),
    V('гора', 'гора', 'mountain, hill'),
    V('грех', 'грех', 'sin'),
  ],
  rules: [
    { n: '1', text: T('Threes: {в}, {в}, {из}; {на}, {на}, {с}; {у}, {к}, {от}.') },
    { n: '2', text: T('Position with {над}, {под}, {перед}, {между}: instrumental.') },
    { n: '3', text: T('{за} + instrumental: "behind". {за} + accusative: "for".') },
  ],
  notes: [
    { label: T('Two ways to say "about"'), text: T('{о Боге} and {про Бога} mean almost the same. The case differs: prepositional after {о}, accusative after {про}.') },
  ],
  examples: [
    { text: 'Я исшел от Отца и пришел в мир', translit: 'Ya isshel ot Ottsa i prishel v mir', gloss: T('I came forth from the Father and came into the world.') },
    { text: 'Дух Божий носился над водою', translit: 'Dukh Bozhiy nosilsya nad vodoyu', gloss: T('The Spirit of God was hovering over the water.') },
    { text: 'Если Бог за нас, кто против нас?', translit: 'Yesli Bog za nas, kto protiv nas?', gloss: T('If God is for us, who is against us?') },
    { text: 'Христос умер за грехи наши', translit: 'Khristos umer za grekhi nashi', gloss: T('Christ died for our sins.') },
  ],
  tables: [
    { caption: T('Where, where to, where from'), head: [T('Relation'), T('Where?'), T('Where to?'), T('Where from?')], rows: [[T('inside'), 'в доме', 'в дом', 'из дома'], [T('on top'), 'на горе', 'на гору', 'с горы'], [T('with someone'), 'у отца', 'к отцу', 'от отца']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He came down from the mountain" is "Он сошёл ___".'), options: [T('из горы'), T('на гору'), T('с горы')], answer: 2, explanation: T('The partner of {на} for origin is {с} with the genitive. {из горы} would be "from inside the mountain".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {дом}: "Он вышел из ___" ("He went out of the house").'), answer: ['дома', 'дому'], hint: T('{из} takes the genitive.'), explanation: T('The masculine genitive ends in {-а}: {из дома}. There is also a rarer variant, {из дому}.') },
    { kind: 'choose', prompt: T('{за домом} means:'), options: [T('in favour of the house'), T('inside the house'), T('behind the house')], answer: 2, explanation: T('{домом} is instrumental: with it, {за} shows position.') },
    { kind: 'match', prompt: T('Match the preposition with its case.'), pairs: [{ a: 'для', b: T('genitive') }, { a: 'к', b: T('dative') }, { a: 'про', b: T('accusative') }, { a: 'над', b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('Keep each preposition with an example: {для нас}, {к отцу}, {про Бога}, {над водой}.') },
  ],
};
