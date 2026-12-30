import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The genitive'),
  subtitle: T('das Haus des Vaters, Gottes Kinder'),
  section: T('The cases'),
  bibleRef: ['JHN.1.4', 'MAT.5.9', 'LUK.2.9'],
  body: C(`The genitive answers {wessen?} "whose?": {das Haus des Vaters} "the father's house".

## The forms

Masculine and neuter: {des}, and the noun gains {-s} or {-es}: {des Vaters}, {des Kindes}. Short nouns prefer {-es}; those ending in {-s}, {-ß} or {-z} need it: {des Hauses}. Feminine and plural: {der}, and the noun does not change: {die Stimme der Mutter} "the mother's voice", {das Licht der Menschen} "the light of men".

The masculines with {-n} keep that ending: {des Menschen}, {des Herrn}. A few add an {-s} as well: {des Namens}, {des Friedens}.

## Proper names

They gain {-s}, without an apostrophe, and usually come first, as in English: {Gottes Wort} "God's word", {Davids Sohn} "David's son". The noun that follows loses its article.

## Prepositions

{wegen} "because of", {während} "during" and {trotz} "in spite of" take the genitive in careful writing: {während der Nacht} "during the night".

## In conversation

Many people use {von} with the dative: {das Haus von meinem Vater} "my father's house". In writing the genitive is still normal.`),
  vocab: [
    V('der Gott', 'Gott', 'God, god'),
    V('das Reich', 'Reich', 'kingdom'),
    V('der Friede', 'Friede', 'peace'),
    V('wegen', 'wegen', 'because of'),
    V('während', 'während', 'during'),
    V('trotz', 'trotz', 'in spite of'),
    V('treten', 'treten', 'to step'),
    V('das Herz', 'Herz', 'heart'),
    V('die Gnade', 'Gnade', 'grace'),
    V('der Kaiser', 'Kaiser', 'emperor'),
  ],
  rules: [
    { n: '1', text: T('Masculine and neuter: {des} + noun with {-s} or {-es}.') },
    { n: '2', text: T('Feminine and plural: {der} + unchanged noun.') },
    { n: '3', text: T('Proper name + {-s} before the other noun: {Gottes Wort}.') },
  ],
  notes: [
    { label: T('Genitive in front'), text: T('The Luther Bible puts in front genitives that would now follow: {des HERRN Engel} is today\'s {der Engel des Herrn} "the angel of the Lord". Notice that {Engel} has no article. Likewise {in meines Vaters Hause}, with an old dative {-e}; today, {im Haus meines Vaters}.') },
  ],
  examples: [
    { text: 'und das Leben war das Licht der Menschen', gloss: T('And the life was the light of men.') },
    { text: 'denn sie werden Gottes Kinder heißen', gloss: T('For they will be called God\'s children.') },
    { text: 'des HERRN Engel trat zu ihnen', gloss: T('The angel of the Lord came to them.') },
    { text: 'Die Stimme des Kindes ist schön.', gloss: T('The child\'s voice is beautiful.') },
  ],
  tables: [
    { caption: T('The genitive'), head: [T('Gender'), T('Article'), T('Noun'), T('Example')], rows: [[T('masculine'), 'des', '+ -s, -es', 'des Vaters'], [T('neuter'), 'des', '+ -s, -es', 'des Hauses'], [T('feminine'), 'der', T('no change'), 'der Mutter'], ['plural', 'der', T('no change'), 'der Kinder']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The father\'s house" is:'), options: [T('das Haus dem Vater'), T('das Haus des Vaters'), T('das Haus der Vaters')], answer: 1, explanation: T('{Vater} is masculine: {des}, and the noun gains {-s}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the article: "die Stimme ___ Mutter" ("the mother\'s voice").'), answer: 'der', hint: T('Feminine genitive.'), explanation: T('In the feminine the genitive article is {der} and the noun does not change.') },
    { kind: 'choose', prompt: T('"God\'s word" is:'), options: [T('Gott Wort'), T('Gottes Wort'), T('Gottes das Wort')], answer: 1, explanation: T('{Gott} gains {-es}, comes first, and {Wort} loses its article.') },
    { kind: 'match', prompt: T('Match the noun with its genitive.'), pairs: [{ a: 'das Haus', b: 'des Hauses' }, { a: 'der Mensch', b: 'des Menschen' }, { a: 'die Gnade', b: 'der Gnade' }, { a: 'der Vater', b: 'des Vaters' }], answer: [0, 1, 2, 3], explanation: T('{Mensch} is one of the masculines with {-en}; {Haus} ends in {-s} and needs {-es}.') },
  ],
};
