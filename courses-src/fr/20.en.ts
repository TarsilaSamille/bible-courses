import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('The imperative'),
  subtitle: T('Viens! Soyez patients! Ne crains point!'),
  section: T('Verbs'),
  bibleRef: ['JHN.5.8', 'ROM.12.12', 'JHN.20.17', 'LUK.15.23'],
  body: C(`The imperative gives an order or advice, or makes a request. It has three persons, {tu}, {nous} and {vous}, and the pronoun is not said.

## The form

It is that of the present: {finis!} "finish!", {finissons!} "let us finish!", {finissez!} "finish!" to several people.

In {-er} verbs, the {tu} form loses its {-s}: {tu parles}, but {parle!}. The same with {aller}: {va!} "go!".

## Four irregular ones

{être}: {sois}, {soyons}, {soyez}. {avoir}: {aie}, {ayons}, {ayez}. {savoir}: {sache}, {sachons}, {sachez}. {vouloir}: {veuillez} "please, be so kind as to".

## With a pronoun

In a positive command the pronoun comes after, with a hyphen: {suis-le!} "follow him!", {donne-nous} "give us". {me} and {te} become {moi} and {toi}: {suis-moi!} "follow me!", {lève-toi!} "get up!".

## Forbidding

{ne} … {pas} surrounds the verb, and the pronoun goes back in front: {ne parle pas!} "do not speak!", {ne me touche pas!} "do not touch me!".`),
  vocab: [
    V('toucher', 'toucher', 'to touch'),
    V('craindre', 'craindre', 'to fear'),
    V('marcher', 'marcher', 'to walk'),
    V('manger', 'manger', 'to eat'),
    V('se réjouir', 'réjouir', 'to rejoice'),
    V('lit', 'lit', 'bed'),
    V('patient', 'patient', 'patient'),
    V('écouter', 'écouter', 'to listen to'),
    V('ouvrir', 'ouvrir', 'to open'),
    V('prière', 'prière', 'prayer'),
  ],
  rules: [
    { n: '1', text: T('Present without the pronoun; {-er} and {aller} lose the {-s} of {tu}.') },
    { n: '2', text: T('Positive command: verb + hyphen + pronoun.') },
    { n: '3', text: T('Forbidding: {ne} + pronoun + verb + {pas}.') },
  ],
  notes: [
    { label: T('The s that comes back'), text: T('Before {y} "there" and {en} "of it", the {tu} form gets its {-s} back, to make the linking easy: {va!}, but {vas-y!} "go there!".') },
  ],
  examples: [
    { text: 'prends ton lit, et marche', gloss: T('Take your bed and walk.') },
    { text: 'Soyez patients dans l’affliction', gloss: T('Be patient in affliction.') },
    { text: 'Ne me touche pas', gloss: T('Do not touch me.') },
    { text: 'Mangeons et réjouissons-nous', gloss: T('Let us eat and rejoice.') },
  ],
  tables: [
    { caption: T('Imperative'), head: [T('Verb'), 'tu', 'nous', 'vous'], rows: [['parler', 'parle', 'parlons', 'parlez'], ['finir', 'finis', 'finissons', 'finissez'], ['venir', 'viens', 'venons', 'venez'], ['aller', 'va', 'allons', 'allez'], ['faire', 'fais', 'faisons', 'faites'], ['être', 'sois', 'soyons', 'soyez'], ['avoir', 'aie', 'ayons', 'ayez']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Speak!", to someone you call {tu}, is:'), options: [T('Parles!'), T('Parlez!'), T('Parle!')], answer: 2, explanation: T('In {-er} verbs, the {tu} form loses its {-s} in the imperative.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "___ patients!" (être, to several people).'), answer: 'soyez', hint: T('It is irregular; "we" is {soyons}.'), explanation: T('{être} does not use {êtes} in the imperative, but {soyez}.') },
    { kind: 'choose', prompt: T('"Do not follow me!" is:'), options: [T('Ne suis-moi pas!'), T('Ne suis pas me!'), T('Ne me suis pas!')], answer: 2, explanation: T('When forbidding, the pronoun comes before the verb and stays {me}.') },
    { kind: 'match', prompt: T('Match the command with its meaning.'), pairs: [{ a: 'viens', b: T('come') }, { a: 'va', b: T('go') }, { a: 'dis', b: T('say') }, { a: 'fais', b: T('do') }], answer: [0, 1, 2, 3], explanation: T('These are {tu} forms, the same as in the present, except {va}, which loses its {-s}.') },
  ],
};
