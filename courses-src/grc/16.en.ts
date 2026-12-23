import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('The perfect'),
  subtitle: T('πεπίστευκα, γέγραπται, τετέλεσται'),
  section: T('The verb'),
  bibleRef: ['JHN.11.27', 'JHN.19.30', '2TI.4.7', 'JHN.20.18', 'MAT.4.4'],
  body: C(`The perfect looks at a present state that results from something earlier.

## The form

The first consonant is repeated with {ε}, and the active adds {κ}: {λύω}, {λέλυκα}; {πιστεύω}, {πεπίστευκα} "I have come to believe". This repetition is called reduplication. The consonants {φ}, {θ}, {χ} are repeated as {π}, {τ}, {κ}: {φανερόω}, {πεφανέρωκα}. A verb that begins with a vowel lengthens it.

## The meaning

{γέγραπται} is "it is written": it was written, and the text stands. {τετέλεσται} is "it is finished". The translation varies: "I have believed", "I believe", "it is written". Choose by the context.

## Perfect and aorist

The aorist {ἔγραψα} reports the fact: "I wrote". The perfect {γέγραφα} turns attention to the result. English "I have written" is often close, though not always.

## Perfects without {κ}

Some have no {κ}: {γέγονα} from {γίνομαι}, {ἀκήκοα} "I have heard" from {ἀκούω}. {ἑώρακα} "I have seen" comes from {ὁράω}.`),
  vocab: [
    V('τελέω', 'τελέω', 'to finish, to complete'),
    V('ὁράω', 'ὁράω', 'to see'),
    V('τηρέω', 'τηρέω', 'to keep'),
    V('φανερόω', 'φανερόω', 'to reveal, to make known'),
    V('δρόμος', 'δρόμος', 'race, course'),
    V('Χριστός', 'Χριστός', 'Christ, anointed one'),
    V('γέγραπται', 'γράφω', 'it is written'),
    V('γέγονα', 'γίνομαι', 'I have become'),
    V('ἀκήκοα', 'ἀκούω', 'I have heard'),
  ],
  rules: [
    { n: '1', text: T('Perfect active: reduplication with {ε} + stem + {-κα}.') },
    { n: '2', text: T('The aorist reports the fact; the perfect shows the state that results.') },
    { n: '3', text: T('{φ}, {θ}, {χ} are reduplicated as {π}, {τ}, {κ}.') },
  ],
  notes: [
    { label: T('Augment or reduplication'), text: T('A verb whose stem begins with two consonants often has just {ε-} in the perfect: {ἔγνωκα} "I have come to know", from {γινώσκω}. The {κ} is the clue. But {ἔδωκα} and {ἔθηκα} also have {κ} and are aorists; the perfects are {δέδωκα} and {τέθεικα}.') },
  ],
  examples: [
    { text: 'ἐγὼ πεπίστευκα ὅτι σὺ εἶ ὁ Χριστός', translit: 'egō pepisteuka hoti sy ei ho Christos', gloss: T('I have come to believe that you are the Christ.') },
    { text: 'εἶπεν· τετέλεσται', translit: 'eipen: tetelestai', gloss: T('He said, "It is finished".') },
    { text: 'τὸν δρόμον τετέλεκα, τὴν πίστιν τετήρηκα', translit: 'ton dromon teteleka, tēn pistin tetērēka', gloss: T('I have finished the race, I have kept the faith.') },
    { text: 'ἑώρακα τὸν κύριον', translit: 'heōraka ton kyrion', gloss: T('I have seen the Lord.') },
  ],
  tables: [
    { caption: T('The perfect active'), head: [T('Person'), 'λύω', 'πιστεύω'], rows: [[T('I'), 'λέλυκα', 'πεπίστευκα'], [T('you (one)'), 'λέλυκας', 'πεπίστευκας'], [T('he, she, it'), 'λέλυκε(ν)', 'πεπίστευκε(ν)'], [T('we'), 'λελύκαμεν', 'πεπιστεύκαμεν'], [T('you (several)'), 'λελύκατε', 'πεπιστεύκατε'], [T('they'), 'λελύκασι(ν)', 'πεπιστεύκασι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {γέγραπται} draw attention to?'), options: [T('the act of writing in progress'), T('the present state: it is written'), T('a text that will be written')], answer: 1, explanation: T('The reduplication {γε-} marks the perfect, which looks at the result that stands.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {λύω} in the perfect active, "I": ___'), answer: 'λέλυκα', hint: T('Repeat the {λ} with {ε} and add the ending with {κ}.'), explanation: T('{λε} + {λυ} + {κα}: "I have loosed".') },
    { kind: 'choose', prompt: T('Which of these forms is a perfect?'), options: [T('ἔδωκα'), T('δέδωκα'), T('δίδωμι')], answer: 1, explanation: T('{δέδωκα} has reduplication with {ε}. {ἔδωκα} has an augment and is aorist; {δίδωμι} is present, with {ι}.') },
    { kind: 'match', prompt: T('Match the perfect with the dictionary verb.'), pairs: [{ a: 'ἑώρακα', b: 'ὁράω' }, { a: 'ἀκήκοα', b: 'ἀκούω' }, { a: 'γέγονα', b: 'γίνομαι' }, { a: 'ἔγνωκα', b: 'γινώσκω' }], answer: [0, 1, 2, 3], explanation: T('These are frequent perfects that do not follow the pattern of {λέλυκα}; learn them whole.') },
  ],
};
