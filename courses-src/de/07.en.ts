import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Working out the gender'),
  subtitle: T('die Freiheit, der Frühling, das Zeugnis'),
  section: T('Nouns'),
  bibleRef: ['JHN.11.25', 'GEN.1.5'],
  body: C(`Gender is learned with each noun, but the ending of the word and its meaning help a lot.

## Feminine

Nouns in {-ung}, {-heit}, {-keit} and {-schaft} are feminine: {die Auferstehung} "the resurrection", {die Freiheit} "freedom", {die Barmherzigkeit} "mercy", {die Freundschaft} "friendship". Many nouns in {-e} are too: {die Liebe}, {die Stimme} "the voice".

## Masculine

Days, months and seasons are masculine: {der Sonntag}, {der Mai}, {der Frühling} "spring". So are those who do something, in {-er}: {der Hörer} "the hearer".

## Neuter

Nouns in {-chen} and {-lein} and verbs used as nouns are neuter: {leben} "to live" gives {das Leben} "life". Many nouns beginning with {Ge-} are too: {das Gebet} "the prayer".

## Common exceptions

{der Name} "the name" and {der Glaube} "faith" are masculine; {das Auge} "the eye" and {das Ende} "the end" are neuter, in spite of the {-e}. Nouns in {-nis} are divided: {die Finsternis} "darkness", {das Zeugnis} "the testimony".`),
  vocab: [
    V('die Auferstehung', 'Auferstehung', 'resurrection'),
    V('die Freiheit', 'Freiheit', 'freedom'),
    V('die Barmherzigkeit', 'Barmherzigkeit', 'mercy'),
    V('die Stimme', 'Stimme', 'voice'),
    V('der Frühling', 'Frühling', 'spring'),
    V('das Gebet', 'Gebet', 'prayer'),
    V('das Zeugnis', 'Zeugnis', 'testimony'),
    V('das Auge', 'Auge', 'eye'),
    V('das Ende', 'Ende', 'end'),
    V('der See', 'See', 'lake'),
    V('die See', 'See', 'sea'),
  ],
  rules: [
    { n: '1', text: T('{-ung}, {-heit}, {-keit}, {-schaft}: feminine.') },
    { n: '2', text: T('Days, months and seasons: masculine.') },
    { n: '3', text: T('A verb used as a noun: neuter, with a capital: {das Leben}.') },
  ],
  notes: [
    { label: T('The article changes the meaning'), text: T('In some pairs only the gender separates two meanings: {der See} "the lake", {die See} "the sea"; {der Leiter} "the leader", {die Leiter} "the ladder".') },
  ],
  examples: [
    { text: 'Ich bin die Auferstehung und das Leben.', gloss: T('I am the resurrection and the life.') },
    { text: 'und nannte das Licht Tag und die Finsternis Nacht', gloss: T('And called the light "day" and the darkness "night".') },
    { text: 'Der Frühling ist schön.', gloss: T('Spring is beautiful.') },
  ],
  tables: [
    { caption: T('Clues to gender'), head: [T('Clue'), T('Gender'), T('Example')], rows: [['-ung', T('feminine'), 'die Auferstehung'], ['-heit, -keit', T('feminine'), 'die Freiheit'], ['-schaft', T('feminine'), 'die Freundschaft'], [T('days, months, seasons'), T('masculine'), 'der Frühling'], ['-chen, -lein', T('neuter'), 'das Mädchen'], [T('verb as noun'), T('neuter'), 'das Leben']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which article goes with {Hoffnung}?'), options: [T('der'), T('die'), T('das')], answer: 1, explanation: T('It ends in {-ung}, and such nouns are feminine.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the definite article: "Gott gibt uns ___ Freiheit" ("God gives us freedom", literally "the freedom").'), answer: 'die', hint: T('Look at the ending {-heit}.'), explanation: T('{-heit} is feminine, and the feminine direct object has the same form as the subject.') },
    { kind: 'choose', prompt: T('Which of these nouns in {-e} is masculine?'), options: [T('Stimme'), T('Glaube'), T('Liebe')], answer: 1, explanation: T('{der Glaube} is an exception; {die Stimme} and {die Liebe} follow the tendency.') },
    { kind: 'match', prompt: T('Match the noun with its meaning.'), pairs: [{ a: 'der See', b: T('lake') }, { a: 'die See', b: T('sea') }, { a: 'der Leiter', b: T('leader') }, { a: 'die Leiter', b: T('ladder') }], answer: [0, 1, 2, 3], explanation: T('The spelling is the same; only the article separates the meanings.') },
  ],
};
