import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('The second aorist'),
  subtitle: T('ἦλθεν, ἔλαβον, εἶδον, ἔγνω'),
  section: T('The verb'),
  bibleRef: ['JHN.1.10-11', 'MAT.2.2', 'JHN.12.21', 'MRK.2.17'],
  body: C(`Some of the most used verbs form the aorist without {σ}. They change the stem, like English "take" and "took".

## The form

{λαμβάνω} "I receive" has {ἔλαβον} "I received". There is an augment, a new stem and the same endings as the imperfect: {ἔλαβον}, {ἔλαβες}, {ἔλαβεν}. What separates the two is the stem: {ἐλάμβανον} "I was receiving", {ἔλαβον} "I received".

## The meaning is the same

"First" and "second" are two ways of forming the tense, not two meanings.

## Very different stems

{ἔρχομαι}, {ἦλθον} "I came"; {ὁράω}, {εἶδον} "I saw"; {λέγω}, {εἶπον} "I said"; {ἐσθίω}, {ἔφαγον} "I ate".

## Outside the indicative

The augment drops: {λαβεῖν} "to receive", {ἐλθεῖν} "to come", {ἰδεῖν} "to see", {εἰπεῖν} "to say", where the {ε} belongs to the stem {εἰπ-}. The infinitive has a circumflex at the end.

## {ἔγνων}

{γινώσκω} has {ἔγνων}, {ἔγνως}, {ἔγνω}, {ἔγνωμεν}, {ἔγνωτε}, {ἔγνωσαν}, with a long vowel in every person.`),
  vocab: [
    V('ἔλαβον', 'λαμβάνω', 'I received, they received'),
    V('εἶδον', 'ὁράω', 'I saw, they saw'),
    V('εἶπον', 'λέγω', 'I said, they said'),
    V('ἔσχον', 'ἔχω', 'I had, they had'),
    V('παραλαμβάνω', 'παραλαμβάνω', 'to receive, to welcome'),
    V('εὑρίσκω', 'εὑρίσκω', 'to find'),
    V('πίπτω', 'πίπτω', 'to fall'),
    V('ἀποθνῄσκω', 'ἀποθνῄσκω', 'to die'),
    V('προσκυνέω', 'προσκυνέω', 'to bow down, to worship'),
    V('ἴδιος', 'ἴδιος', 'one\'s own'),
    V('ἁμαρτωλός', 'ἁμαρτωλός', 'sinner'),
  ],
  rules: [
    { n: '1', text: T('Second aorist: augment + its own stem + {-ον}, {-ες}, {-ε(ν)}.') },
    { n: '2', text: T('The endings are those of the imperfect; the stem decides.') },
    { n: '3', text: T('Second aorist active infinitive: {-εῖν}, no augment.') },
  ],
  notes: [
    { label: T('Mixed endings'), text: T('In the New Testament, the second aorist sometimes takes endings with {α}: {εἶπαν} "they said" beside {εἶπον}. {φέρω} "carry" has {ἤνεγκα}, with {α}, and {ἤνεγκαν} "they carried". The meaning does not change.') },
  ],
  examples: [
    { text: 'εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον', translit: 'eis ta idia ēlthen, kai hoi idioi auton ou parelabon', gloss: T('He came to what was his own, and his own people did not receive him.') },
    { text: 'ὁ κόσμος αὐτὸν οὐκ ἔγνω', translit: 'ho kosmos auton ouk egnō', gloss: T('The world did not know him.') },
    { text: 'ἤλθομεν προσκυνῆσαι αὐτῷ', translit: 'ēlthomen proskynēsai autō', gloss: T('We came to worship him.') },
    { text: 'θέλομεν τὸν Ἰησοῦν ἰδεῖν', translit: 'thelomen ton Iēsoun idein', gloss: T('We want to see Jesus.') },
  ],
  tables: [
    { caption: T('Frequent second aorists'), head: [T('Present'), T('Aorist'), T('Aorist infinitive'), T('Meaning')], rows: [['λαμβάνω', 'ἔλαβον', 'λαβεῖν', T('to receive')], ['ἔρχομαι', 'ἦλθον', 'ἐλθεῖν', T('to come')], ['ὁράω', 'εἶδον', 'ἰδεῖν', T('to see')], ['λέγω', 'εἶπον', 'εἰπεῖν', T('to say')], ['ἔχω', 'ἔσχον', 'σχεῖν', T('to have')], ['ἐσθίω', 'ἔφαγον', 'φαγεῖν', T('to eat')], ['εὑρίσκω', 'εὗρον', 'εὑρεῖν', T('to find')], ['πίπτω', 'ἔπεσον', 'πεσεῖν', T('to fall')], ['ἀποθνῄσκω', 'ἀπέθανον', 'ἀποθανεῖν', T('to die')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which form is aorist, "he received"?'), options: [T('ἐλάμβανεν'), T('ἔλαβεν'), T('λαμβάνει')], answer: 1, explanation: T('The aorist stem is {λαβ-}. {λαμβαν-} is that of the present and imperfect.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {ἔρχομαι} in the aorist infinitive: "θέλω ___" ("I want to come").'), answer: 'ἐλθεῖν', hint: T('Start from {ἦλθον}, without the augment.'), explanation: T('Without the augment, the stem is {ἐλθ-}; the ending is {-εῖν}.') },
    { kind: 'choose', prompt: T('The difference between first and second aorist lies in:'), options: [T('the meaning'), T('the form'), T('the time: one is earlier')], answer: 1, explanation: T('They are two ways of forming the same tense, like "took" and "walked".') },
    { kind: 'match', prompt: T('Match the present with the aorist.'), pairs: [{ a: 'ὁράω', b: 'εἶδον' }, { a: 'λέγω', b: 'εἶπον' }, { a: 'ἐσθίω', b: 'ἔφαγον' }, { a: 'πίπτω', b: 'ἔπεσον' }], answer: [0, 1, 2, 3], explanation: T('These stems cannot be guessed from the present; learn the pair.') },
  ],
};
