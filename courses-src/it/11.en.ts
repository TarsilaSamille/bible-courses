import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The imperative'),
  subtitle: T('prega! preghi! non temere!'),
  section: T('Verb tenses'),
  bibleRef: ['LUK.1.30', 'MAT.6.9-11', 'MRK.4.39'],
  body: C(`For commands Italian has special forms only for "tu". The rest comes from the present or the {congiuntivo}.

## tu

Verbs in {-are} end in {-a}: {ascolta!} "listen!", {parla!}. The others end in {-i}: {credi!}, {dormi!}, {finisci!}.

## noi and voi

They are the same as the present: {preghiamo!} "let us pray!", {ascoltate!} "listen!" to several people. Exceptions with "voi": {siate!} "be!", {abbiate!} "have!".

## Lei, formal address

Use the {congiuntivo}: {ascolti!} "listen!", {venga!} "come!", {dorma!} "sleep!".

## Forbidding

With "tu", it is {non} + infinitive: {non temere!} "do not fear!". With "voi", {non} + present: {non temete!}. With {Lei}, {non} + {congiuntivo}: {non tema!}.

## The short ones

{di’} "say", {fa’} "do", {da’} "give", {va’} "go", {sta’} "stay". Other irregular ones: {abbi} "have", {sii} "be", {sappi} "know this".`),
  vocab: [
    V('temere', 'temere', 'to fear'),
    V('tacere', 'tacere', 'to be silent'),
    V('cercare', 'cercare', 'to seek'),
    V('bussare', 'bussare', 'to knock'),
    V('abbi', 'avere', 'have!'),
    V('sii', 'essere', 'be!'),
    V('sappi', 'sapere', 'know this!'),
    V('grazia', 'grazia', 'grace'),
    V('trovare', 'trovare', 'to find'),
    V('andate', 'andare', 'go!'),
  ],
  rules: [
    { n: '1', text: T('"Tu": {-a} for verbs in {-are}, {-i} for the others.') },
    { n: '2', text: T('Forbidding "tu": {non} + infinitive.') },
    { n: '3', text: T('Formal {Lei}: {congiuntivo}.') },
  ],
  notes: [
    { label: T('Where the pronoun goes'), text: T('In an affirmative command with "tu", "noi" and "voi" it attaches: {ascoltami!}, {ascoltatemi!}. With {Lei} it goes before: {mi ascolti!}. With the short ones the sound doubles: {dimmi!}, {fammi!}, {dammi!}. In a prohibition with "tu" it can also come before: {non ci esporre}.') },
  ],
  examples: [
    { text: 'Non temere, Maria', gloss: T('Do not be afraid, Mary.') },
    { text: 'cercate e troverete; bussate e vi sarà aperto', gloss: T('Seek and you will find; knock and it will be opened to you.') },
    { text: 'Dimmi la verità.', gloss: T('Tell me the truth.') },
  ],
  tables: [
    { caption: T('The imperative'), head: [T('Person'), 'parlare', 'credere', 'dormire', 'finire'], rows: [['tu', 'parla', 'credi', 'dormi', 'finisci'], ['Lei', 'parli', 'creda', 'dorma', 'finisca'], ['noi', 'parliamo', 'crediamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'credete', 'dormite', 'finite']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Do not fear!", to a friend, is:'), options: [T('Non temi!'), T('Non teme!'), T('Non temere!')], answer: 2, explanation: T('A prohibition with "tu" uses the infinitive.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {di’} + {mi} into one word: ___'), answer: 'dimmi', hint: T('The sound of the pronoun doubles.'), explanation: T('With {di’}, {fa’}, {da’}, {sta’} and {va’}, the consonant of the pronoun doubles, except in {gli}: {digli}.') },
    { kind: 'choose', prompt: T('To a stranger, respectfully, you say:'), options: [T('Ascolta!'), T('Ascoltare!'), T('Ascolti!')], answer: 2, explanation: T('{Lei} uses the {congiuntivo}: for verbs in {-are}, ending {-i}.') },
    { kind: 'match', prompt: T('Match the infinitive with the "tu" imperative.'), pairs: [{ a: 'avere', b: 'abbi' }, { a: 'essere', b: 'sii' }, { a: 'sapere', b: 'sappi' }, { a: 'fare', b: 'fa’' }], answer: [0, 1, 2, 3], explanation: T('The first three come from the {congiuntivo}; {fa’} is a clipped form.') },
  ],
};
