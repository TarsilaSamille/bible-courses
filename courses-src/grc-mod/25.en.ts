import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Adverbs'),
  subtitle: T('καλά, γρήγορα, εδώ, σήμερα'),
  section: T('Adverbs and negation'),
  bibleRef: ['LUK.2.11'],
  body: C(`An adverb says how, where or when something happens. It does not change its form.

## From adjective to adverb

The usual way is to change the ending to {-α}: {καλός}, {καλά} "well"; {γρήγορος} "quick", {γρήγορα} "quickly"; {ήσυχος} "quiet", {ήσυχα} "quietly". {Μιλάει καλά} "he speaks well".

## Those in -ως

One group keeps the ancient ending {-ως}: {ευτυχώς} "fortunately", {ακριβώς} "exactly", {αμέσως} "immediately", {συνήθως} "usually".

## Place

{εδώ} "here", {εκεί} "there", {πάνω} "up, above", {κάτω} "down, below", {μέσα} "inside", {έξω} "outside", {κοντά} "near", {μακριά} "far".

## Time

{τώρα} "now", {σήμερα} "today", {χθες} "yesterday", {αύριο} "tomorrow", {πάντα} "always", {συχνά} "often", {νωρίς} "early", {αργά} "late" and also "slowly".

## Faster, better

{πιο} works here too: {πιο γρήγορα}. {καλά} has a form of its own: {καλύτερα} "better".

## Its place in the sentence

It usually comes after the verb: {Ο Πέτρος τρέχει γρήγορα} "Peter runs quickly".`),
  vocab: [
    V('καλά', 'καλά', 'well'),
    V('γρήγορα', 'γρήγορα', 'quickly'),
    V('αργά', 'αργά', 'late; slowly'),
    V('νωρίς', 'νωρίς', 'early'),
    V('αμέσως', 'αμέσως', 'immediately'),
    V('ακριβώς', 'ακριβώς', 'exactly'),
    V('μέσα', 'μέσα', 'inside'),
    V('έξω', 'έξω', 'outside'),
    V('κοντά', 'κοντά', 'near'),
    V('μακριά', 'μακριά', 'far'),
    V('τρέχω', 'τρέχω', 'to run'),
  ],
  rules: [
    { n: '1', text: T('Adverb of manner: usually {-α}, {καλά}, {γρήγορα}.') },
    { n: '2', text: T('A smaller group ends in {-ως}: {αμέσως}, {ακριβώς}.') },
    { n: '3', text: T('The adverb does not agree with the noun: {Η Μαρία μιλάει καλά}.') },
  ],
  notes: [
    { label: T('One form, two roles'), text: T('{καλά} is also the neuter plural of the adjective: {τα καλά παιδιά} "the good children". Next to a noun it is an adjective; next to the verb it is an adverb.') },
  ],
  examples: [
    { text: 'ἐτέχθη ὑμῖν σήμερον σωτήρ', translit: 'etékhthi imín símeron sotír', gloss: T('Ancient Greek: Today a Savior has been born to you.') },
    { text: 'Σήμερα γεννήθηκε ο Σωτήρας.', translit: 'símera yeníthike o sotíras', gloss: T('Today\'s Greek: Today the Savior was born.') },
    { text: 'Οι γυναίκες έφυγαν γρήγορα και είναι ήδη μακριά.', translit: 'i yinékes éfighan ghríghora ke íne ídhi makriá', gloss: T('The women left quickly and are already far away.') },
  ],
  tables: [
    { caption: T('Adjective and adverb'), head: [T('Adjective'), T('Adverb'), T('Meaning')], rows: [['καλός', 'καλά', T('well')], ['κακός', 'κακά', T('badly')], ['γρήγορος', 'γρήγορα', T('quickly')], ['ήσυχος', 'ήσυχα', T('quietly')], ['ακριβής', 'ακριβώς', T('exactly')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He writes well" is:'), options: [T('Γράφει καλός.'), T('Γράφει καλά.'), T('Γράφει καλή.')], answer: 1, explanation: T('Next to the verb goes the adverb, in {-α}.') },
  exercises: [
    { kind: 'fill', prompt: T('Make the adverb from {γρήγορος}: "Τρέχει ___" ("he runs quickly").'), answer: 'γρήγορα', hint: T('Change the ending {-ος}.'), explanation: T('The usual adverb ending is {-α}.') },
    { kind: 'choose', prompt: T('In {τα καλά βιβλία}, {καλά} is:'), options: [T('an adverb'), T('an adjective'), T('a verb')], answer: 1, explanation: T('It stands next to a noun and agrees with it: neuter plural.') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'μέσα', b: 'έξω' }, { a: 'πάνω', b: 'κάτω' }, { a: 'κοντά', b: 'μακριά' }, { a: 'νωρίς', b: 'αργά' }], answer: [0, 1, 2, 3], explanation: T('They are pairs of place and time.') },
  ],
};
