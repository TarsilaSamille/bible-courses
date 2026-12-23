import { C, T, V } from '../shared.mts';

export default {
  id: 36,
  title: T('Reading: John 1:1-5'),
  subtitle: T('Im Anfang war das Wort'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Five verses of simple words, with much grammar inside.

## Verse 1

{Im Anfang war das Wort}: the time opens the sentence, the verb comes second and the subject after it. {bei Gott} is dative. In {Gott war das Wort} both nouns are nominative, and the subject is {das Wort}.

## Verses 2 and 3

{Dasselbe} "the same" takes up {das Wort}, neuter. {durch dasselbe} and {ohne dasselbe} are accusative. {sind … gemacht} is a passive without {worden}: "were made". In {was gemacht ist} the relative clause sends the conjugated verb to the end.

## Verse 4

{In ihm}: {ihm} is the dative of {es} and refers to the Word. {der Menschen} is genitive plural: "of men".

## Verse 5

After so many cases of {war}, a present appears: {scheint} "shines". The light goes on shining. {hat's} is {hat es} shortened, and {es} is the light. {begriffen} is the participle of {begreifen}, without {ge-} because of {be-}. The verb means "to understand" and comes from {greifen} "to grasp", like English "grasp" an idea. The Elberfeld Bible uses {erfaßt}, which also joins the two meanings.`),
  vocab: [
    V('der Anfang', 'Anfang', 'beginning'),
    V('das Wort', 'Wort', 'word'),
    V('dasselbe', 'dasselbe', 'the same'),
    V('das Ding', 'Ding', 'thing'),
    V('machen', 'machen', 'to make'),
    V('das Leben', 'Leben', 'life'),
    V('die Finsternis', 'Finsternis', 'darkness'),
    V('begreifen', 'begreifen', 'to grasp, understand'),
    V('greifen', 'greifen', 'to grab, seize'),
    V('scheinen', 'scheinen', 'to shine'),
  ],
  rules: [
    { n: '1', text: T('What opens the sentence need not be the subject: {Im Anfang war das Wort}.') },
    { n: '2', text: T('{ihm} serves both {er} and {es}.') },
    { n: '3', text: T('A participle with {be-} takes no {ge-}: {begriffen}.') },
  ],
  notes: [
    { label: T('Other translations'), text: T('In verse 3 the Schlachter Bible says {Alles ist durch dasselbe entstanden}: {entstehen} "to come into being", with {sein}, instead of the passive. In verse 5 it uses {leuchtet} "gives light" where Luther has {scheint}.') },
  ],
  examples: [
    { text: 'Im Anfang war das Wort, und das Wort war bei Gott, und Gott war das Wort.', gloss: T('In the beginning was the Word, and the Word was with God, and the Word was God.') },
    { text: 'und ohne dasselbe ist nichts gemacht, was gemacht ist', gloss: T('And without it nothing was made that has been made.') },
    { text: 'In ihm war das Leben, und das Leben war das Licht der Menschen.', gloss: T('In it was life, and the life was the light of men.') },
    { text: 'und die Finsternis hat\'s nicht begriffen', gloss: T('And the darkness has not grasped it (the light).') },
  ],
  tables: [
    { caption: T('The words that refer back'), head: [T('Verse'), T('Word'), T('Refers to'), T('Case')], rows: [['2', 'dasselbe', 'das Wort', T('nominative')], ['3', 'durch dasselbe', 'das Wort', T('accusative')], ['4', 'in ihm', 'das Wort', T('dative')], ['5', 'hat\'s (es)', 'das Licht', T('accusative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {dasselbe} in verse 2 refer to?'), options: [T('das Wort'), T('Gott'), T('der Anfang')], answer: 0, explanation: T('{dasselbe} is neuter, and {das Wort} is the only neuter among the three.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {Mensch} in the plural: "das Licht der ___" ("the light of men").'), answer: 'Menschen', hint: T('A masculine with {-en}.'), explanation: T('In the genitive plural the article is {der} and the noun keeps its plural form.') },
    { kind: 'choose', prompt: T('Which verb in verses 4 and 5 is in the simple present?'), options: [T('scheint'), T('war'), T('hat begriffen')], answer: 0, explanation: T('{war} is Präteritum and {hat begriffen} is Perfekt; {scheint} speaks of now.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'im Anfang', b: T('in the beginning') }, { a: 'bei Gott', b: T('with God') }, { a: 'in ihm', b: T('in him, in it') }, { a: 'in der Finsternis', b: T('in the darkness') }], answer: [0, 1, 2, 3], explanation: T('All four phrases are dative: {in} here says where or when, and {bei} takes the dative.') },
  ],
};
