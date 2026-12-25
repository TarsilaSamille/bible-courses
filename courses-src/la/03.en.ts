import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The second declension'),
  subtitle: T('dominus, domini; verbum, verba'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['JHN.1.1', 'GEN.1.1', 'JHN.3.16'],
  body: C(`The second declension has two groups: nouns in {-us}, nearly all masculine, and nouns in {-um}, neuter. Neuter is a third gender, which Latin uses beside masculine and feminine.

## Masculines in -us

{dominus} "lord", genitive {domini}. The accusative is {dominum}, plural {dominos}. The vocative has its own form, in {-e}: {Domine!} "Lord!".

## Neuters in -um

{verbum} "word", genitive {verbi}. In the neuter, subject and direct object look the same. In the plural both end in {-a}: {verba} "words".

## Nouns in -er

Some masculines have no {-us} in the nominative: {puer, pueri} "boy", {ager, agri} "field". The genitive shows the stem.

## Prepositions

Each preposition calls for a case. {ad} "to, toward", {per} "through" and {ante} "before" take the accusative: {ad Dominum}. {cum} "with", {sine} "without", {de} "from, about", {ex} "out of" and {ab} "from, by" take the ablative: {cum Domino}.`),
  vocab: [
    V('dominus', 'dominus', 'lord, master (m.)'),
    V('Deus', 'Deus', 'God (m.)'),
    V('filius', 'filius', 'son (m.)'),
    V('servus', 'servus', 'servant, slave (m.)'),
    V('mundus', 'mundus', 'world (m.)'),
    V('puer', 'puer', 'boy (m., gen. pueri)'),
    V('verbum', 'verbum', 'word (n.)'),
    V('regnum', 'regnum', 'kingdom (n.)'),
    V('ad', 'ad', 'to, toward (+ accusative)'),
    V('per', 'per', 'through, by (+ accusative)'),
    V('cum', 'cum', 'with (+ ablative)'),
    V('sine', 'sine', 'without (+ ablative)'),
  ],
  rules: [
    { n: '1', text: T('In the neuter, nominative and accusative are the same, and in the plural they end in {-a}.') },
    { n: '2', text: T('Second declension noun in {-us}: vocative singular in {-e}.') },
    { n: '3', text: T('Learn each preposition with its case: {per} + accusative, {cum} + ablative.') },
  ],
  notes: [
    { label: T('Special vocatives'), text: T('{filius} gives {fili!} "son!", and {Deus} stays {Deus}. {meus} "my" gives {mi}, although the Vulgate also says {Deus meus} in addressing God.') },
  ],
  examples: [
    { text: 'In principio erat Verbum, et Verbum erat apud Deum', gloss: T('In the beginning was the Word, and the Word was with God.') },
    { text: 'Sic enim Deus dilexit mundum', gloss: T('For God so loved the world.') },
    { text: 'In principio creavit Deus cælum et terram.', gloss: T('In the beginning God created heaven and earth.') },
    { text: 'Servus verbum domini portat.', gloss: T('The servant carries the master\'s word.') },
  ],
  tables: [
    { caption: T('The second declension'), head: [T('Case'), 'Sing. m.', 'Plur. m.', 'Sing. n.', 'Plur. n.'], rows: [[T('Nominative'), 'dominus', 'domini', 'verbum', 'verba'], [T('Genitive'), 'domini', 'dominorum', 'verbi', 'verborum'], [T('Dative'), 'domino', 'dominis', 'verbo', 'verbis'], [T('Accusative'), 'dominum', 'dominos', 'verbum', 'verba'], [T('Ablative'), 'domino', 'dominis', 'verbo', 'verbis'], [T('Vocative'), 'domine', 'domini', 'verbum', 'verba']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the nominative plural of {verbum}?'), options: [T('verba'), T('verbi'), T('verborum')], answer: 0, explanation: T('{verbum} is neuter, and neuters make their plural in {-a}. {verbi} is the genitive singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "verbum ___" ("the word of the servant"; use {servus}).'), answer: 'servi', hint: T('Genitive singular.'), explanation: T('The genitive singular of the second declension ends in {-i}.') },
    { kind: 'choose', prompt: T('How do you say "without God"?'), options: [T('sine Deo'), T('sine Deum'), T('sine Deus')], answer: 0, explanation: T('{sine} takes the ablative, and the ablative of {Deus} is {Deo}.') },
    { kind: 'match', prompt: T('Match the preposition with its meaning.'), pairs: [{ a: 'cum', b: T('with') }, { a: 'sine', b: T('without') }, { a: 'per', b: T('through') }, { a: 'ante', b: T('before') }], answer: [0, 1, 2, 3], explanation: T('{cum} and {sine} take the ablative; {per} and {ante} take the accusative.') },
  ],
};
