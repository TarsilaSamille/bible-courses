import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Irregular pasts'),
  subtitle: T('είπα, είδα, ήρθα, πήγα'),
  section: T('The verb'),
  bibleRef: ['LUK.15.20'],
  body: C(`The most used verbs have a past of their own, which is learnt by heart. The endings are the same: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.

## Say, see, come, go

{λέω}, {είπα} (ípa) "I said"; {βλέπω}, {είδα} (ídha) "I saw"; {έρχομαι} (érkhome) "I come", {ήρθα} (írtha) "I came"; {πάω}, {πήγα} (pígha) "I went".

## Eat, take, find, give

{τρώω}, {έφαγα} (éfagha) "I ate"; {παίρνω} (pérno) "I take", {πήρα} (píra) "I took"; {βρίσκω}, {βρήκα} (vríka) "I found"; {δίνω}, {έδωσα} (édhosa) "I gave".

## Do and stay

{κάνω}, {έκανα} (ékana) "I did"; {μένω}, {έμεινα} (émina) "I stayed".

## Was and had

{είμαι} has a single past: {ήμουν} (ímun), {ήσουν} (ísun), {ήταν} (ítan), {ήμασταν} (ímastan), {ήσασταν} (ísastan), {ήταν}. That of {έχω} is {είχα} (íkha) "I had".

## Two look-alikes

Compare {είπα} "I said" and {είδα} "I saw": a single letter separates them. Read slowly.`),
  vocab: [
    V('έρχομαι', 'έρχομαι', 'to come (érkhome)'),
    V('παίρνω', 'παίρνω', 'to take (pérno)'),
    V('είπα', 'λέω', 'I said (ípa)'),
    V('είδα', 'βλέπω', 'I saw (ídha)'),
    V('ήρθα', 'έρχομαι', 'I came (írtha)'),
    V('πήγα', 'πάω', 'I went (pígha)'),
    V('έφαγα', 'τρώω', 'I ate (éfagha)'),
    V('βρήκα', 'βρίσκω', 'I found (vríka)'),
    V('έδωσα', 'δίνω', 'I gave (édhosa)'),
    V('ήταν', 'είμαι', 'was, were (ítan)'),
  ],
  rules: [
    { n: '1', text: T('The endings are those of the regular past: {είπα}, {είπες}, {είπε}, {είπαμε}, {είπατε}, {είπαν}.') },
    { n: '2', text: T('{ήταν} is both "was" and "were".') },
    { n: '3', text: T('In {έφαγα} and {έδωσα} the {ε-} drops with "we" and plural "you": {φάγαμε}, {δώσαμε}.') },
  ],
  notes: [
    { label: T('Ancient relatives'), text: T('Many of these pasts come from New Testament Greek: {εἶπεν} is now {είπε}, {εἶδεν} is {είδε} and {ἦλθεν} is {ήρθε}. So a reader of Modern Greek recognizes several forms of the ancient narrative.') },
  ],
  examples: [
    { text: 'ἦλθεν πρὸς τὸν πατέρα αὐτοῦ', translit: 'ílthen pros ton patéra aftú', gloss: T('Ancient Greek: He came to his father.') },
    { text: 'Ο γιος ήρθε στο σπίτι και είδε τον πατέρα του.', translit: 'o yos írthe sto spíti ke ídhe ton patéra tu', gloss: T('The son came home and saw his father.') },
    { text: 'Ήμασταν στην εκκλησία.', translit: 'ímastan stin eklisía', gloss: T('We were in the church.') },
  ],
  tables: [
    { caption: T('Present and past'), head: [T('Meaning'), T('Present'), T('Past')], rows: [[T('say'), 'λέω', 'είπα'], [T('see'), 'βλέπω', 'είδα'], [T('come'), 'έρχομαι', 'ήρθα'], [T('go'), 'πάω', 'πήγα'], [T('eat'), 'τρώω', 'έφαγα'], [T('take'), 'παίρνω', 'πήρα'], [T('find'), 'βρίσκω', 'βρήκα'], [T('give'), 'δίνω', 'έδωσα'], [T('do'), 'κάνω', 'έκανα']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Είδαμε τον δάσκαλο} means:'), options: [T('We told the teacher'), T('We saw the teacher'), T('They saw the teacher')], answer: 1, explanation: T('{είδα} is the past of {βλέπω}, and {-αμε} is "we".') },
  exercises: [
    { kind: 'fill', prompt: T('Past of {έρχομαι}: "Ο άγγελος ___ στη Μαρία" ("the angel came to Mary").'), answer: ['ήρθε', 'ήλθε'], hint: T('The "I" form is {ήρθα}.'), explanation: T('"He" ends in {-ε} in the past.') },
    { kind: 'choose', prompt: T('How do you say "they were here"?'), options: [T('Είναι εδώ.'), T('Ήταν εδώ.'), T('Ήμασταν εδώ.')], answer: 1, explanation: T('{ήταν} works for "he" and "they"; {ήμασταν} is "we".') },
    { kind: 'match', prompt: T('Match the present with the past.'), pairs: [{ a: 'λέω', b: 'είπα' }, { a: 'παίρνω', b: 'πήρα' }, { a: 'πάω', b: 'πήγα' }, { a: 'τρώω', b: 'έφαγα' }], answer: [0, 1, 2, 3], explanation: T('These are irregular pasts, with a stem different from the present.') },
  ],
};
