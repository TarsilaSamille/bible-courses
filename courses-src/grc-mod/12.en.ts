import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Wanting to do: να'),
  subtitle: T('θέλω να διαβάσω'),
  section: T('The verb'),
  bibleRef: ['JHN.13.34'],
  body: C(`Modern Greek has no infinitive. Where English says "I want to read", Greek says "I want that I read": {θέλω να διαβάσω}.

## Both verbs show the person

Each verb shows its own person: {θέλω να γράψω} "I want to write", {θέλεις να γράψεις} "you want to write". If the person changes, only the ending changes: {θέλω να γράψεις} "I want you to write".

## Once or always

After {να} there are two forms. With the stem of the past, the action is seen as a whole: {να γράψω}, from {έγραψα}. With the stem of the present, it is a habit or in progress: {να γράφω}. The endings are those of the present: {-ω}, {-εις}, {-ει}, {-ουμε}, {-ετε}, {-ουν}.

## The irregular ones

{είπα} gives {να πω}, {είδα} gives {να δω}, {ήρθα} gives {να έρθω}, {έφαγα} gives {να φάω}, {πήρα} gives {να πάρω}, {βρήκα} gives {να βρω}.

## What takes να

{μπορώ να} "I can", {πρέπει να} "must", {ελπίζω να} "I hope to". {πρέπει} does not change with the person: {πρέπει να πάμε} "we must go".

## The negative

With {να} use {μη} or {μην}, not {δεν}: {να μην πάω} "not to go".`),
  vocab: [
    V('να', 'να', 'particle that introduces a dependent verb'),
    V('πρέπει', 'πρέπει', 'must, it is necessary'),
    V('ελπίζω', 'ελπίζω', 'to hope'),
    V('βοηθάω', 'βοηθάω', 'to help'),
    V('μαθαίνω', 'μαθαίνω', 'to learn'),
    V('αρχίζω', 'αρχίζω', 'to begin'),
    V('γνωρίζω', 'γνωρίζω', 'to know, to get to know'),
    V('προσεύχομαι', 'προσεύχομαι', 'to pray'),
    V('μην', 'μην', 'not, with να and commands'),
    V('πω', 'λέω', 'say, after να'),
    V('δω', 'βλέπω', 'see, after να'),
  ],
  rules: [
    { n: '1', text: T('Verb + {να} + verb with a personal ending: {θέλω να μάθω}.') },
    { n: '2', text: T('Whole action: past stem, {να γράψω}. Habit: present stem, {να γράφω}.') },
    { n: '3', text: T('After {να}, the negative is {μη} or {μην}.') },
  ],
  notes: [
    { label: T('Where να comes from'), text: T('{να} comes from ancient {ἵνα} "so that, that", very common in the New Testament. In John 13:34, {ἵνα ἀγαπᾶτε ἀλλήλους} "that you love one another" already has almost today\'s construction: {να αγαπάτε}.') },
  ],
  examples: [
    { text: 'Θέλω να διαβάσω το βιβλίο.', translit: 'thélo na dhyaváso to vivlío', gloss: T('I want to read the book.') },
    { text: 'Πρέπει να πούμε την αλήθεια.', translit: 'prépi na púme tin alíthya', gloss: T('We must tell the truth.') },
    { text: 'ἵνα ἀγαπᾶτε ἀλλήλους', translit: 'ína aghapáte alílus', gloss: T('Ancient Greek: That you love one another.') },
  ],
  tables: [
    { caption: T('From the past to να'), head: [T('Present'), T('Past'), T('With να')], rows: [['γράφω', 'έγραψα', 'να γράψω'], ['διαβάζω', 'διάβασα', 'να διαβάσω'], ['αγαπάω', 'αγάπησα', 'να αγαπήσω'], ['μαθαίνω', 'έμαθα', 'να μάθω'], ['λέω', 'είπα', 'να πω'], ['βλέπω', 'είδα', 'να δω'], ['έρχομαι', 'ήρθα', 'να έρθω'], ['πάω', 'πήγα', 'να πάω']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We want to see the Lord" is:'), options: [T('Θέλουμε να δούμε τον Κύριο.'), T('Θέλουμε να δω τον Κύριο.'), T('Θέλουμε να είδαμε τον Κύριο.')], answer: 0, explanation: T('Both verbs are in the "we" form, and {είδα} gives {δω} after {να}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {γράφω}, a single action: "Θέλω να ___ ένα γράμμα" ("I want to write a letter").'), answer: 'γράψω', hint: T('Past stem, present "I" ending.'), explanation: T('From {έγραψα} drop {ε-} and change {-α} to {-ω}.') },
    { kind: 'choose', prompt: T('What difference does {να γράφω} make instead of {να γράψω}?'), options: [T('it speaks of a habit'), T('it speaks of the past'), T('it denies the action')], answer: 0, explanation: T('The present stem shows the action repeated or in progress.') },
    { kind: 'match', prompt: T('Match the past with the form after να.'), pairs: [{ a: 'είπα', b: 'να πω' }, { a: 'είδα', b: 'να δω' }, { a: 'ήρθα', b: 'να έρθω' }, { a: 'πήρα', b: 'να πάρω' }], answer: [0, 1, 2, 3], explanation: T('The past supplies the stem, and in very common verbs it is short.') },
  ],
};
