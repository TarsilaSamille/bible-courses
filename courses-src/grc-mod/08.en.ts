import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('My, your, his, her'),
  subtitle: T('ο πατέρας μου, το όνομά σου'),
  section: T('Noun and article'),
  bibleRef: ['JHN.20.28'],
  body: C(`For "my", Greek puts a small word after the noun and keeps the article: {ο πατέρας μου} (o patéras mu), literally "the father of me".

## The forms

{μου} (mu) "my", {σου} (su) "your", one person, {του} (tu) "his, its", {της} (tis) "her", {μας} (mas) "our", {σας} (sas) "your", several people, {τους} (tus) "their".

They do not change with the thing owned: {το βιβλίο μου} "my book", {τα βιβλία μου} "my books".

## His or her

As in English, the owner decides: {η μητέρα του} (i mitéra tu) "his mother", {η μητέρα της} (i mitéra tis) "her mother".

## A second accent

These small words have no stress of their own and lean on the noun. If the noun is stressed on the third syllable from the end, it gains another accent on the last: {το όνομα}, {το όνομά μου} (to ónomá mu); {ο δάσκαλος}, {ο δάσκαλός μας} (o dháskalós mas).

## With emphasis

"It is mine" uses {δικός} (dhikós): {Το βιβλίο είναι δικό μου} (to vivlío íne dhikó mu) "the book is mine".`),
  vocab: [
    V('μου', 'μου', 'my (mu)'),
    V('σου', 'σου', 'your, one owner (su)'),
    V('του', 'του', 'his, its (tu)'),
    V('της', 'της', 'her (tis)'),
    V('μας', 'μας', 'our (mas)'),
    V('σας', 'σας', 'your, several owners (sas)'),
    V('τους', 'τους', 'their (tus)'),
    V('Κύριος', 'κύριος', 'Lord (kírios)'),
    V('δικός', 'δικός', 'one\'s own (dhikós)'),
    V('λαός', 'λαός', 'people (laós)'),
  ],
  rules: [
    { n: '1', text: T('Article + noun + {μου}, {σου}, {του}, {της}, {μας}, {σας}, {τους}.') },
    { n: '2', text: T('The possessive does not change with the thing owned.') },
    { n: '3', text: T('A noun stressed on the third syllable from the end gains a second accent: {το όνομά σου}.') },
  ],
  notes: [
    { label: T('The noun changes, the possessive does not'), text: T('In the accusative the article and the noun change as in the previous lesson: {ο φίλος μου}, {βλέπω τον φίλο μου} (vlépo ton fílo mu) "I see my friend".') },
  ],
  examples: [
    { text: 'ὁ κύριός μου καὶ ὁ θεός μου', translit: 'o kíriós mu ke o theós mu', gloss: T('Ancient Greek: My Lord and my God.') },
    { text: 'Ο Κύριός μου και ο Θεός μου.', translit: 'o kíriós mu ke o theós mu', gloss: T('The same phrase in today\'s spelling: My Lord and my God.') },
    { text: 'Τα παιδιά μας αγαπούν τον δάσκαλό τους.', translit: 'ta pedhyá mas aghapún ton dháskaló tus', gloss: T('Our children love their teacher.') },
  ],
  tables: [
    { caption: T('The possessives'), head: [T('Owner'), T('Form'), T('Example')], rows: [[T('I'), 'μου', 'το σπίτι μου'], [T('you, one'), 'σου', 'το σπίτι σου'], [T('he'), 'του', 'το σπίτι του'], [T('she'), 'της', 'το σπίτι της'], [T('we'), 'μας', 'το σπίτι μας'], [T('you, several'), 'σας', 'το σπίτι σας'], [T('they'), 'τους', 'το σπίτι τους']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Her mother" is:'), options: [T('η μητέρα του'), T('η της μητέρα'), T('η μητέρα της')], answer: 2, explanation: T('{της} points to a woman as owner, and the possessive follows the noun.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the possessive: "ο πατέρας ___" ("our father").'), answer: 'μας', hint: T('The owner is "we".'), explanation: T('{μας} is "our", for one thing or many.') },
    { kind: 'choose', prompt: T('Which spelling is right?'), options: [T('το όνομα μού'), T('το ονομά μου'), T('το όνομά μου')], answer: 2, explanation: T('{όνομα} is stressed on the third syllable from the end; with {μου} it gains another accent on the last and keeps the first.') },
    { kind: 'match', prompt: T('Match the Greek with its meaning.'), pairs: [{ a: 'ο φίλος μου', b: T('my friend') }, { a: 'ο φίλος μας', b: T('our friend') }, { a: 'ο φίλος τους', b: T('their friend') }, { a: 'ο φίλος σου', b: T('your friend') }], answer: [0, 1, 2, 3], explanation: T('Only the possessive changes, and it shows the owner.') },
  ],
};
