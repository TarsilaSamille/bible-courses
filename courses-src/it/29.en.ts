import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('A map of the grammar'),
  subtitle: T('artigo, nome, adjetivo; pronome, verbo'),
  section: T('Readings and review'),
  bibleRef: ['PSA.23.1', 'JHN.14.27'],
  body: C(`An Italian sentence has two blocks: the noun block and the verb block.

## The noun block

Article + possessive + adjective + noun + adjective: {il mio buon amico}, {la casa grande}. The ordinary adjective comes after; {buono}, {bello}, {grande}, {piccolo} and {santo} often come before. Everything agrees.

## The adjective

In {-o} it has four forms: {santo}, {santa}, {santi}, {sante}. In {-e} it has two: {grande}, {grandi}. {bello} imitates the article, like {quello}: {bel libro}, {bell’uomo}, {bei giorni}.

## The verb block

{non} + pronouns + auxiliary + short adverb + participle: {non lo ho mai visto}, written {non l’ho mai visto}.

## Comparison

{più … di} "more than", {meno … di}, {così … come}. Between two adjectives or verbs, {che}: {più bello che utile}. The top degree: {il più grande} "the greatest", {grandissimo} "very great".`),
  vocab: [
    V('bello', 'bello', 'beautiful'),
    V('grande', 'grande', 'big, great'),
    V('piccolo', 'piccolo', 'small'),
    V('nuovo', 'nuovo', 'new'),
    V('utile', 'utile', 'useful'),
    V('pace', 'pace', 'peace'),
    V('lasciare', 'lasciare', 'to leave'),
    V('così', 'così', 'so, thus'),
  ],
  rules: [
    { n: '1', text: T('Noun block: everything agrees in gender and number.') },
    { n: '2', text: T('Verb block: {non}, pronouns, auxiliary, adverb, participle.') },
    { n: '3', text: T('"More than" + noun or pronoun: {di}. Between two adjectives: {che}.') },
  ],
  notes: [
    { label: T('Place changes meaning'), text: T('{un grande uomo} is "a great man"; {un uomo grande} is "a big man".') },
  ],
  examples: [
    { text: 'Vi lascio pace; vi do la mia pace.', gloss: T('I leave you peace; I give you my peace.') },
    { text: 'mi ami più di questi?', gloss: T('Do you love me more than these?') },
    { text: 'Non l’ho mai visto.', gloss: T('I have never seen him.') },
  ],
  tables: [
    { caption: T('The adjective'), head: [T('Type'), 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'], rows: [[T('in -o'), 'santo', 'santa', 'santi', 'sante'], [T('in -e'), 'grande', 'grande', 'grandi', 'grandi']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The big houses" is:'), options: [T('le case grande'), T('le case grande sono'), T('le case grandi')], answer: 2, explanation: T('An adjective in {-e} makes its plural in {-i} for both genders.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dio è più grande ___ mondo" (di + il).'), answer: 'del', hint: T('The preposition joins the article.'), explanation: T('"Greater than" before a noun uses {di}, here {del}.') },
    { kind: 'choose', prompt: T('{un grande uomo} is usually:'), options: [T('a tall, broad man'), T('an old man'), T('a remarkable man')], answer: 2, explanation: T('Before the noun {grande} judges; after it, it describes size.') },
    { kind: 'match', prompt: T('Match the noun with the form of {bello}.'), pairs: [{ a: 'libro', b: 'bel' }, { a: 'uomo', b: 'bell’' }, { a: 'giorni', b: 'bei' }, { a: 'case', b: 'belle' }], answer: [0, 1, 2, 3], explanation: T('{bello} follows {il}, {l’}, {i}; in the feminine it is regular.') },
  ],
};
