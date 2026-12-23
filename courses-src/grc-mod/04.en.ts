import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('To be and to have'),
  subtitle: T('είμαι, είσαι, είναι; έχω, έχεις, έχει'),
  section: T('The verb'),
  bibleRef: ['JHN.14.6'],
  body: C(`These are the two most used verbs. A Greek dictionary lists a verb in its "I" form, because Modern Greek has no infinitive like "to be" or "to have".

## είμαι

{είμαι} (íme) "I am", {είσαι} (íse) "you are", {είναι} (íne) "he, she, it is", {είμαστε} (ímaste) "we are", {είστε} (íste) "you are" to several people, {είναι} "they are".

## έχω

{έχω} (ékho) "I have", {έχεις} (ékhis), {έχει} (ékhi), {έχουμε} (ékhume), {έχετε} (ékhete), {έχουν} (ékhun).

## The pronoun is optional

The verb ending already says who it is. {εγώ} (eghó) "I", {εσύ} (esí) "you", {εμείς} (emís) "we" and {εσείς} (esís) plural "you" appear for emphasis.

## Polite address

{εσείς} with a plural verb is also used to one person, with respect: {Είστε ο δάσκαλος;} (íste o dháskalos) "Are you the teacher?".

## Denying and asking

{δεν} (dhen) "not" comes before the verb: {δεν έχω ψωμί} (dhen ékho psomí) "I do not have bread". A question ends in {;}, which is the Greek question mark.`),
  vocab: [
    V('είμαι', 'είμαι', 'to be (íme)'),
    V('έχω', 'έχω', 'to have (ékho)'),
    V('εγώ', 'εγώ', 'I (eghó)'),
    V('εσύ', 'εσύ', 'you, one person (esí)'),
    V('εμείς', 'εμείς', 'we (emís)'),
    V('εσείς', 'εσείς', 'you, several people (esís)'),
    V('δεν', 'δεν', 'not (dhen)'),
    V('δάσκαλος', 'δάσκαλος', 'teacher (dháskalos)'),
    V('αλήθεια', 'αλήθεια', 'truth (alíthya)'),
    V('ελπίδα', 'ελπίδα', 'hope (elpídha)'),
  ],
  rules: [
    { n: '1', text: T('{είμαι}: είμαι, είσαι, είναι, είμαστε, είστε, είναι.') },
    { n: '2', text: T('{έχω}: έχω, έχεις, έχει, έχουμε, έχετε, έχουν.') },
    { n: '3', text: T('{δεν} stands right before the verb.') },
  ],
  notes: [
    { label: T('Two living forms'), text: T('For plural "you are" you will hear {είστε} and also {είσαστε} (ísaste). For "they have", {έχουν} and, in conversation, {έχουνε} (ékhune). The meaning is the same.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή', translit: 'eghó imi i odhós ke i alíthia ke i zoí', gloss: T('Ancient Greek: I am the way, the truth and the life. Today εἰμι is είμαι.') },
    { text: 'Εμείς έχουμε ελπίδα.', translit: 'emís ékhume elpídha', gloss: T('We have hope.') },
    { text: 'Δεν είσαι ο Πέτρος;', translit: 'dhen íse o pétros', gloss: T('Are you not Peter?') },
  ],
  tables: [
    { caption: T('είμαι and έχω in the present'), head: [T('Person'), 'είμαι', 'έχω'], rows: [['εγώ', 'είμαι', 'έχω'], ['εσύ', 'είσαι', 'έχεις'], [T('he, she'), 'είναι', 'έχει'], ['εμείς', 'είμαστε', 'έχουμε'], ['εσείς', 'είστε', 'έχετε'], [T('they'), 'είναι', 'έχουν']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We are disciples" is:'), options: [T('Είστε μαθητές.'), T('Είμαστε μαθητές.'), T('Είναι μαθητές.')], answer: 1, explanation: T('{είμαστε} is "we"; {είστε} is plural "you", and {είναι} is "he" or "they".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {έχω}: "Εσύ ___ ψωμί" ("you have bread").'), answer: 'έχεις', hint: T('Ending for "you", one person.'), explanation: T('The "you" form for one person ends in {-εις}.') },
    { kind: 'choose', prompt: T('What does the sign {;} show at the end of a Greek sentence?'), options: [T('a pause'), T('a question'), T('a command')], answer: 1, explanation: T('The Greek question mark looks like our semicolon.') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'είμαι', b: 'εγώ' }, { a: 'είσαι', b: 'εσύ' }, { a: 'έχουμε', b: 'εμείς' }, { a: 'έχετε', b: 'εσείς' }], answer: [0, 1, 2, 3], explanation: T('The verb ending shows the person, so the pronoun can be left out.') },
  ],
};
