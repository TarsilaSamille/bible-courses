import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The imperative'),
  subtitle: T('Έλα! Άκουσε! Μη φοβάσαι!'),
  section: T('The verb'),
  bibleRef: ['LUK.1.30', 'JHN.5.8'],
  body: C(`For commands and requests Greek has one form for one person and another for several. The second also serves for polite address.

## The common form

Use the stem of the past: {γράψε!} "write!", {γράψτε!} "write!" to several; {άνοιξε!} "open!", {ανοίξτε!}; {άκουσε!} "listen!", {ακούστε!}.

## Verbs in -άω

{μίλα!} or {μίλησε!} "speak!", {μιλήστε!}; {περπάτα!} "walk!".

## The irregular ones

{έλα!}, {ελάτε!} "come!"; {πες!}, {πείτε!} "say!"; {δες!}, {δείτε!} "see!"; {πάρε!}, {πάρτε!} "take!"; {δώσε!}, {δώστε!} "give!"; {φάε!}, {φάτε!} "eat!".

## Forbidding

{μη} or {μην} + the form that follows {να}: {Μη φοβάσαι!} "Do not be afraid!", {Μην πας!} "Do not go!".

## Inviting

{ας} + verb is an invitation: {Ας προσευχηθούμε} "let us pray", {Ας πάμε} "let us go".

## The pronoun goes after

In an affirmative command the pronoun follows the verb: {Πες μου!} "Tell me!". In a prohibition it comes before: {Μη μου λες!}`),
  vocab: [
    V('έλα', 'έρχομαι', 'come!'),
    V('πες', 'λέω', 'say!'),
    V('δες', 'βλέπω', 'see!'),
    V('πάρε', 'παίρνω', 'take!'),
    V('δώσε', 'δίνω', 'give!'),
    V('σήκω', 'σηκώνομαι', 'get up!'),
    V('ας', 'ας', 'let, let us'),
    V('κρεβάτι', 'κρεβάτι', 'bed'),
    V('κλαίω', 'κλαίω', 'to weep'),
    V('ακολουθώ', 'ακολουθώ', 'to follow'),
  ],
  rules: [
    { n: '1', text: T('One person: past stem + {-ε}. Several: usually {-τε}.') },
    { n: '2', text: T('Prohibition: {μη} or {μην} + verb, without {να}.') },
    { n: '3', text: T('Pronoun after the command, before in the prohibition.') },
  ],
  notes: [
    { label: T('Once or always'), text: T('There is also an imperative with the present stem, for what repeats or goes on: {γράφε!}, {γράφετε!} "keep writing, write regularly". The past stem asks for the whole action, once.') },
  ],
  examples: [
    { text: 'μὴ φοβοῦ, Μαριάμ', translit: 'mi fovú, mariám', gloss: T('Ancient Greek: Do not be afraid, Mary.') },
    { text: 'Μη φοβάσαι, Μαρία.', translit: 'mi fováse, maría', gloss: T('The same in today\'s Greek: Do not be afraid, Mary.') },
    { text: 'ἔγειρε ἆρον τὸν κράβαττόν σου καὶ περιπάτει', translit: 'éyire áron ton krávatón su ke peripáti', gloss: T('Ancient Greek: Get up, take your mat and walk.') },
    { text: 'Σήκω, πάρε το κρεβάτι σου και περπάτα.', translit: 'síko, páre to kreváti su ke perpáta', gloss: T('Today\'s Greek: Get up, take your bed and walk.') },
  ],
  tables: [
    { caption: T('Commands'), head: [T('Verb'), T('To one person'), T('To several')], rows: [['γράφω', 'γράψε', 'γράψτε'], ['ακούω', 'άκουσε', 'ακούστε'], ['μιλάω', 'μίλησε', 'μιλήστε'], ['έρχομαι', 'έλα', 'ελάτε'], ['λέω', 'πες', 'πείτε'], ['δίνω', 'δώσε', 'δώστε']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Do not be afraid!", to one person, is:'), options: [T('Δεν φοβάσαι!'), T('Να φοβάσαι!'), T('Μη φοβάσαι!')], answer: 2, explanation: T('A negative command uses {μη}; {δεν} only states a fact: "you are not afraid".') },
  exercises: [
    { kind: 'fill', prompt: T('Call one friend with {έρχομαι}: "___ εδώ!" ("Come here!").'), answer: 'έλα', hint: T('An irregular form of three letters.'), explanation: T('To one person it is {έλα}, to several {ελάτε}.') },
    { kind: 'choose', prompt: T('To several people, "Listen!" is:'), options: [T('Άκουσε!'), T('Άκουσαν!'), T('Ακούστε!')], answer: 2, explanation: T('{-τε} is the ending for several people.') },
    { kind: 'match', prompt: T('Match the command with the verb.'), pairs: [{ a: 'πες', b: 'λέω' }, { a: 'δες', b: 'βλέπω' }, { a: 'πάρε', b: 'παίρνω' }, { a: 'δώσε', b: 'δίνω' }], answer: [0, 1, 2, 3], explanation: T('They are the stems of the past: {είπα}, {είδα}, {πήρα}, {έδωσα}.') },
  ],
};
