import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Command, wish and purpose'),
  subtitle: T('слушай! да будет! чтобы вы имели'),
  section: T('The verb: tense, mood and negation'),
  bibleRef: ['MRK.12.29', 'MAT.6.10', 'JHN.16.33', 'EXO.20.13'],
  body: C(`To command, to wish and to say what for, Russian has three simple resources.

## The command

Start from the "they" form, in the present or the perfective future, and take off the ending. After a vowel add {-й}: {читают}, {читай!} "read!". After a consonant add {-и}, or {-ь} when the "I" form has no stress on the ending: {говорят}, {говори!} "speak!"; {приготовят}, {приготовь!} "prepare!".

For several people, or for respect, add {-те}: {читайте!}, {говорите!}. {будь!} "be!" follows the rule; {дай!} "give!" is irregular. After two consonants {-и} stays: {помни!} "remember!".

## The prohibition

A negative commandment usually takes the imperfective: {не убивай} "do not kill", {не бойся} "do not fear".

## The wish

{пусть} plus the verb in the third person is "let him do": {пусть он читает} "let him read". In the Bible and in prayer {да} appears: {да будет свет} "let there be light".

## The purpose

{чтобы} is "in order to, so that". With the same subject it takes the infinitive: {я пришёл, чтобы читать} "I came to read". With another subject it takes the past form: {я хочу, чтобы ты читал} "I want you to read".`),
  vocab: [
    V('слушать', 'слушать', 'to listen'),
    V('пусть', 'пусть', 'let (wish)'),
    V('да', 'да', 'may (solemn wish); yes'),
    V('чтобы', 'чтобы', 'in order to, so that'),
    V('воля', 'воля', 'will'),
    V('единый', 'единый', 'one, only'),
    V('убивать', 'убивать', 'to kill'),
    V('будь', 'быть', 'be!'),
    V('дай', 'дать', 'give!'),
    V('имели', 'иметь', 'had; might have'),
  ],
  rules: [
    { n: '1', text: T('Several people or respect: imperative + {-те}.') },
    { n: '2', text: T('Wish: {пусть} or {да} + third person.') },
    { n: '3', text: T('{чтобы} + infinitive with the same subject; {чтобы} + past with another.') },
  ],
  notes: [
    { label: T('Requests and aspect'), text: T('A request for a single act usually goes in the perfective: {дай мне хлеб} "give me bread". An order that holds for many times goes in the imperfective: {читай каждый день} "read every day".') },
  ],
  examples: [
    { text: 'слушай, Израиль! Господь Бог наш есть Господь единый', translit: 'slushay, Izrail’! Gospod’ Bog nash yest’ Gospod’ yedinɨy', gloss: T('Hear, Israel! The Lord our God is the one Lord.') },
    { text: 'да будет воля Твоя', translit: 'da budet volya Tvoya', gloss: T('Your will be done.') },
    { text: 'чтобы вы имели во Мне мир', translit: 'chtobɨ vɨ imeli vo Mne mir', gloss: T('So that in me you may have peace.') },
    { text: 'Не убивай.', translit: 'Ne ubivay.', gloss: T('Do not kill.') },
  ],
  tables: [
    { caption: T('The imperative'), head: [T('Infinitive'), T('They'), T('You (one)'), T('You (several)')], rows: [['читать', 'читают', 'читай', 'читайте'], ['говорить', 'говорят', 'говори', 'говорите'], ['любить', 'любят', 'люби', 'любите'], ['приготовить', 'приготовят', 'приготовь', 'приготовьте'], ['дать', 'дадут', 'дай', 'дайте'], ['быть', 'будут', 'будь', 'будьте']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I want him to read" is:'), options: [T('Я хочу, чтобы он читал.'), T('Я хочу, чтобы он читает.'), T('Я хочу, чтобы он читать.')], answer: 0, explanation: T('With another subject, {чтобы} takes the past form.') },
  exercises: [
    { kind: 'fill', prompt: T('Address the command {слушай!} to several people: ___'), answer: 'слушайте', hint: T('Compare {читай} and {читайте}.'), explanation: T('The plural of the imperative is made with {-те}.') },
    { kind: 'choose', prompt: T('What does {да} express in {да будет свет}?'), options: [T('a wish or decree'), T('a question'), T('a negation')], answer: 0, explanation: T('With the third person this {да} is solemn: "let there be light".') },
    { kind: 'match', prompt: T('Match the infinitive with the imperative.'), pairs: [{ a: 'дать', b: 'дай' }, { a: 'быть', b: 'будь' }, { a: 'любить', b: 'люби' }, { a: 'читать', b: 'читай' }], answer: [0, 1, 2, 3], explanation: T('{дай} is irregular; the others come from the "they" form.') },
  ],
};
