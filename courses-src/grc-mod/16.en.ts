import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Verbs in -μαι and the passive'),
  subtitle: T('έρχομαι, φοβάμαι, γεννήθηκε'),
  section: T('The verb'),
  bibleRef: ['LUK.15.24'],
  body: C(`Many Greek verbs have another set of endings, in {-μαι}. Some are like that by nature; others are the passive of an ordinary verb.

## Two models

{έρχομαι} "I come", {έρχεσαι}, {έρχεται}, {ερχόμαστε}, {έρχεστε}, {έρχονται}.

{φοβάμαι} "I am afraid", {φοβάσαι}, {φοβάται}, {φοβόμαστε}, {φοβάστε}, {φοβούνται}. {κοιμάμαι} "I sleep" and {θυμάμαι} "I remember" go the same way.

## The passive

From {γράφω} comes {γράφομαι}: {Το γράμμα γράφεται} "the letter is being written". The one who acts comes with {από}: {από τον Παύλο} "by Paul".

## The past in -θηκα

{φοβήθηκα} "I was afraid", {κοιμήθηκα} "I slept", {γεννήθηκα} "I was born", {χάθηκα} "I got lost", {βρέθηκα} "I was found". The endings are those of the ordinary past: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}. Some verbs have {-τηκα}: {γράφτηκε} "it was written". {έρχομαι} is an exception, with {ήρθα}.

## Each other

In the plural, the form can be reciprocal: {αγαπιούνται} "they love each other".`),
  vocab: [
    V('φοβάμαι', 'φοβάμαι', 'to be afraid'),
    V('κοιμάμαι', 'κοιμάμαι', 'to sleep'),
    V('θυμάμαι', 'θυμάμαι', 'to remember'),
    V('κάθομαι', 'κάθομαι', 'to sit'),
    V('σηκώνομαι', 'σηκώνομαι', 'to get up'),
    V('γεννιέμαι', 'γεννιέμαι', 'to be born'),
    V('χάνομαι', 'χάνομαι', 'to get lost'),
    V('βρίσκομαι', 'βρίσκομαι', 'to be found, to be located'),
    V('από', 'από', 'from, by'),
    V('Βηθλεέμ', 'Βηθλεέμ', 'Bethlehem'),
  ],
  rules: [
    { n: '1', text: T('Present: {-ομαι}, {-εσαι}, {-εται}, {-όμαστε}, {-εστε}, {-ονται}.') },
    { n: '2', text: T('Past: usually {-θηκα} or {-τηκα}, with the ordinary past endings.') },
    { n: '3', text: T('The one who acts in the passive: {από} + accusative.') },
  ],
  notes: [
    { label: T('After να and θα'), text: T('These verbs change {-ηκα} to {-ώ}: {φοβήθηκα}, {να φοβηθώ}; {γεννήθηκε}, {θα γεννηθεί} "he will be born". The endings are those of {μπορώ}.') },
  ],
  examples: [
    { text: 'Ο Ιησούς γεννήθηκε στη Βηθλεέμ.', translit: 'o iisús yeníthike sti vithleém', gloss: T('Jesus was born in Bethlehem.') },
    { text: 'ἦν ἀπολωλὼς καὶ εὑρέθη', translit: 'in apololós ke evréthi', gloss: T('Ancient Greek: He was lost and has been found.') },
    { text: 'Ο γιος μου χάθηκε και βρέθηκε.', translit: 'o yos mu kháthike ke vréthike', gloss: T('My son got lost and was found.') },
  ],
  tables: [
    { caption: T('Present in -μαι'), head: [T('Person'), 'έρχομαι', 'φοβάμαι'], rows: [['εγώ', 'έρχομαι', 'φοβάμαι'], ['εσύ', 'έρχεσαι', 'φοβάσαι'], [T('he, she'), 'έρχεται', 'φοβάται'], ['εμείς', 'ερχόμαστε', 'φοβόμαστε'], ['εσείς', 'έρχεστε', 'φοβάστε'], [T('they'), 'έρχονται', 'φοβούνται']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The disciples are afraid" is:'), options: [T('Οι μαθητές φοβάται.'), T('Οι μαθητές φοβούνται.'), T('Οι μαθητές φοβάσαι.')], answer: 1, explanation: T('"They" in verbs like {φοβάμαι} ends in {-ούνται}.') },
  exercises: [
    { kind: 'fill', prompt: T('Who wrote it? "Το γράμμα γράφτηκε ___ τον Παύλο" ("by Paul").'), answer: 'από', hint: T('The preposition that also means "from".'), explanation: T('In the passive, the one who acts follows {από}, in the accusative.') },
    { kind: 'choose', prompt: T('Which form is the past of {κοιμάμαι}?'), options: [T('κοιμάται'), T('κοιμήθηκα'), T('θα κοιμηθώ')], answer: 1, explanation: T('{-θηκα} marks the past; {κοιμάται} is present and {θα κοιμηθώ} is future.') },
    { kind: 'match', prompt: T('Match the present with the past.'), pairs: [{ a: 'έρχομαι', b: 'ήρθα' }, { a: 'φοβάμαι', b: 'φοβήθηκα' }, { a: 'χάνομαι', b: 'χάθηκα' }, { a: 'βρίσκομαι', b: 'βρέθηκα' }], answer: [0, 1, 2, 3], explanation: T('Three follow {-θηκα}; {έρχομαι} has a past of its own.') },
  ],
};
