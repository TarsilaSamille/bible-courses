import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Possession and -nya'),
  subtitle: T('buku Maria, hatiku, hatimu, hatinya'),
  section: T('The noun'),
  bibleRef: ['PRO.3.5', 'JHN.14.1', 'PSA.23.1'],
  body: C(`The owner comes after what is owned, with no "of": {buku Maria} "Maria's book", {Anak Allah} "the Son of God".

## Three attached forms

{-ku} is "my", {-mu} is "your" and {-nya} is "his, her". With {hati} "heart": {hatiku} "my heart", {hatimu} "your heart", {hatinya} "his heart". For "our" and "their" use the separate pronoun: {hati kami}, {hati mereka}.

## The -nya that means "the"

{-nya} also points to something known, with no owner: {pintunya} can be "his door" or just "the door". In {pada mulanya} "in the beginning" it is this second use.

## To have

"Have" is {punya} in conversation and {mempunyai} in careful writing: {saya punya buku} "I have a book".`),
  vocab: [
    V('hati', 'hati', 'heart'),
    V('hatiku', 'hati', 'my heart'),
    V('hatimu', 'hati', 'your heart'),
    V('hatinya', 'hati', 'his, her heart'),
    V('pintu', 'pintu', 'door'),
    V('punya', 'punya', 'to have'),
    V('mempunyai', 'punya', 'to have, to own'),
    V('gembala', 'gembala', 'shepherd'),
    V('gelisah', 'gelisah', 'troubled, restless'),
  ],
  rules: [
    { n: '1', text: T('The owner comes after: thing + owner.') },
    { n: '2', text: T('{-ku} my, {-mu} your (in the Bible also plural), {-nya} his or her, always attached to the noun.') },
    { n: '3', text: T('{-nya} with no owner in sight amounts to "the".') },
  ],
  notes: [
    { label: T('Hyphen with a capital'), text: T('When the owner is God, the form takes a capital and a hyphen: {nama-Nya} "his name", {murid-Ku} "my disciples".') },
  ],
  examples: [
    { text: 'Janganlah gelisah hatimu', gloss: T('Let not your heart be troubled.') },
    { text: 'Tuhan adalah gembalaku', gloss: T('The Lord is my shepherd.') },
    { text: 'Percayalah kepada Tuhan dengan segenap hatimu', gloss: T('Trust in the Lord with all your heart.') },
  ],
  tables: [
    { caption: T('Whose it is'), head: [T('Form'), T('With nama (name)'), T('Meaning')], rows: [['-ku', 'namaku', T('my name')], ['-mu', 'namamu', T('your name')], ['-nya', 'namanya', T('his, her name')], ['kami', 'nama kami', T('our name')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {hatimu} mean?'), options: [T('my heart'), T('his heart'), T('your heart')], answer: 2, explanation: T('{-mu} is second person. "My heart" is {hatiku}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "my shepherd", from {gembala}: "Tuhan adalah ___" ("the Lord is my shepherd").'), answer: 'gembalaku', hint: T('Add the attached form of aku to the noun.'), explanation: T('{-ku} attaches to the noun: {gembalaku}.') },
    { kind: 'choose', prompt: T('How do you say "Maria\'s book"?'), options: [T('Maria buku'), T('buku dari Maria'), T('buku Maria')], answer: 2, explanation: T('Just put the owner after the thing. {buku dari Maria} would be "a book that comes from Maria".') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'namaku', b: T('my name') }, { a: 'namamu', b: T('your name') }, { a: 'namanya', b: T('his name') }, { a: 'nama mereka', b: T('their name') }], answer: [0, 1, 2, 3], explanation: T('Only {-ku}, {-mu} and {-nya} attach; the others stay separate.') },
  ],
};
