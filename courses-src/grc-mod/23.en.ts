import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Object pronouns: me, you, him, to him'),
  subtitle: T('με βλέπει, μου μιλάει, σ’ αγαπώ'),
  section: T('Pronouns'),
  bibleRef: ['JHN.21.17'],
  body: C(`Greek has short pronouns that lean on the verb and usually stand before it.

## Whom you see

These are accusative forms: {με} "me", {σε} "you", {τον} "him", {την} "her", {το} "it"; {μας} "us", {σας} "you", several, {τους}, {τις}, {τα} "them". {Ο Θεός με βλέπει} "God sees me". {Τον ξέρω} "I know him".

## Whom you tell or give to

These are genitive forms, the same as the possessives: {μου} "to me", {σου}, {του} "to him", {της} "to her", {μας}, {σας}, {τους}. {Μου μιλάει} "he speaks to me". {Του δίνω νερό} "I give him water".

## Both together

The person comes first, the thing second: {Μου το δίνει} "he gives it to me".

## Their place

With {δεν}, {θα} and {να}, the pronoun stands between them and the verb: {δεν τον ξέρω}, {θα σε δω}, {θέλω να σου πω}. After an affirmative command it follows: {Δώσε μου νερό!}

## Strong forms

{εμένα} "me" and {εσένα} "you" serve for emphasis and after a preposition: {για εσένα} "for you".`),
  vocab: [
    V('με', 'εγώ', 'me'),
    V('σε', 'εσύ', 'you, object'),
    V('τον', 'αυτός', 'him'),
    V('εμένα', 'εγώ', 'me, strong form'),
    V('εσένα', 'εσύ', 'you, strong form'),
    V('για', 'για', 'for, about'),
    V('αρέσω', 'αρέσω', 'to please, to be liked'),
    V('στέλνω', 'στέλνω', 'to send'),
    V('ψαλμός', 'ψαλμός', 'psalm'),
    V('δείχνω', 'δείχνω', 'to show'),
  ],
  rules: [
    { n: '1', text: T('Short pronoun before the verb: {τον βλέπω}.') },
    { n: '2', text: T('Person before thing: {μου το δίνει}.') },
    { n: '3', text: T('{δεν}, {θα}, {να} + pronoun + verb.') },
  ],
  notes: [
    { label: T('To like'), text: T('In Greek the thing pleases the person: {Μου αρέσει το βιβλίο} "I like the book", {Μου αρέσουν οι ψαλμοί} "I like the psalms". The verb agrees with the thing.') },
  ],
  examples: [
    { text: 'σὺ γινώσκεις ὅτι φιλῶ σε', translit: 'si yinóskis óti filó se', gloss: T('Ancient Greek, with the pronoun after the verb: You know that I love you.') },
    { text: 'Ξέρεις ότι σ’ αγαπώ.', translit: 'kséris óti saghapó', gloss: T('Today\'s Greek, with the pronoun before: You know that I love you.') },
    { text: 'Ο δάσκαλος μας έδειξε το βιβλίο.', translit: 'o dháskalos mas édhikse to vivlío', gloss: T('The teacher showed us the book.') },
  ],
  tables: [
    { caption: T('The short pronouns'), head: [T('Person'), T('Sees'), T('Speaks to')], rows: [[T('I'), 'με βλέπει', 'μου μιλάει'], [T('you, one'), 'σε βλέπει', 'σου μιλάει'], [T('he'), 'τον βλέπει', 'του μιλάει'], [T('she'), 'τη βλέπει', 'της μιλάει'], [T('we'), 'μας βλέπει', 'μας μιλάει'], [T('you, several'), 'σας βλέπει', 'σας μιλάει'], [T('they'), 'τους βλέπει', 'τους μιλάει']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I do not know him" is:'), options: [T('Τον δεν ξέρω.'), T('Δεν ξέρω τον.'), T('Δεν τον ξέρω.')], answer: 2, explanation: T('The short pronoun stands between {δεν} and the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Η μητέρα ___ δίνει ψωμί" ("the mother gives me bread").'), answer: 'μου', hint: T('"To me", the same as the possessive "my".'), explanation: T('The receiver is in the genitive: {μου}, not {με}.') },
    { kind: 'choose', prompt: T('{Θα της το πω} means:'), options: [T('I will tell him that'), T('She will tell me that'), T('I will tell her that')], answer: 2, explanation: T('{της} is "to her", {το} is "that", and {πω} is "I".') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: 'Με ακούει.', b: T('He hears me.') }, { a: 'Σε ακούει.', b: T('He hears you.') }, { a: 'Τους ακούει.', b: T('He hears them.') }, { a: 'Μας ακούει.', b: T('He hears us.') }], answer: [0, 1, 2, 3], explanation: T('The verb is the same; the pronoun says who is heard.') },
  ],
};
