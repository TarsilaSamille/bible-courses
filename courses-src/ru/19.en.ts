import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbs of motion'),
  subtitle: T('идти — ходить, нести — носить'),
  section: T('The verb: present and aspect'),
  bibleRef: ['MAT.11.28', 'JHN.5.8', 'PSA.22.2'],
  body: C(`Russian tells going on foot from going by vehicle or on an animal. It also tells a single trip from going back and forth.

## One direction or many

{идти} is to go on foot in one direction, at this moment: {я иду домой} "I am going home". {ходить} is to walk about, go and come back, go often: {я хожу в храм каждый день} "I go to the temple every day". Both are imperfective.

The same contrast appears in {ехать} and {ездить} "to go by vehicle", {нести} and {носить} "to carry", {вести} and {водить} "to lead".

## With a prefix

A prefix tells where to: {при-} arrival, {у-} departure, {в-} or {во-} entry, {вы-} exit. With it, the family of {идти} becomes perfective and that of {ходить} gives the imperfective partner: {прийти}, {приходить} "to arrive, come".

## The past

{идти} gives {шёл}, {шла}, {шло}, {шли}. With a prefix: {он пришёл} "he came", {она ушла} "she went away", {они вошли} "they went in".`),
  vocab: [
    V('ходить', 'ходить', 'to walk; to go regularly'),
    V('ехать', 'ехать', 'to go (by vehicle, on an animal)'),
    V('нести', 'нести', 'to carry'),
    V('вести', 'вести', 'to lead (in one direction)'),
    V('водить', 'водить', 'to lead (habitually)'),
    V('прийти', 'прийти', 'to come, arrive'),
    V('войти', 'войти', 'to enter'),
    V('выйти', 'выйти', 'to go out'),
    V('домой', 'домой', 'home(wards)'),
    V('постель', 'постель', 'bed, mat'),
  ],
  rules: [
    { n: '1', text: T('{идти}: on foot, one direction. {ходить}: walking about, there and back, regularly.') },
    { n: '2', text: T('Prefix + {идти}: perfective, with a direction: {прийти}, {уйти}, {войти}, {выйти}.') },
    { n: '3', text: T('Past of {идти}: {шёл}, {шла}, {шло}, {шли}.') },
  ],
  notes: [
    { label: T('Going into'), text: T('{войти} takes {в} with the accusative, because it is movement: {войти в дом} "to go into the house". The preposition repeats the idea of the prefix.') },
  ],
  examples: [
    { text: 'Придите ко Мне все', translit: 'Pridite ko Mne vse', gloss: T('Come to me, all of you.') },
    { text: 'встань, возьми постель твою и ходи', translit: 'vstan’, voz’mi postel’ tvoyu i khodi', gloss: T('Get up, take your mat and walk.') },
    { text: 'водит меня к водам тихим', translit: 'vodit menya k vodam tikhim', gloss: T('He leads me to quiet waters.') },
  ],
  tables: [
    { caption: T('One direction and many'), head: [T('One direction'), T('Many, habit'), T('Meaning')], rows: [['идти', 'ходить', T('to go on foot')], ['ехать', 'ездить', T('to go by vehicle')], ['нести', 'носить', T('to carry')], ['вести', 'водить', T('to lead')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I go to the temple every day (and come back)":'), options: [T('Я шёл в храм каждый день.'), T('Я хожу в храм каждый день.'), T('Я иду домой.')], answer: 1, explanation: T('A habit of going and coming back takes {ходить}. {шёл} is past, and {домой} is "home".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {идти} in the present: "Они сейчас ___ домой" ("They are going home now").'), answer: 'идут', hint: T('The ending is that of {живут}.'), explanation: T('{идти} belongs to the first conjugation: {они идут}.') },
    { kind: 'choose', prompt: T('What does the prefix say in {он вышел}?'), options: [T('arrival'), T('exit'), T('entry')], answer: 1, explanation: T('{вы-} is movement from inside to outside; {при-} is arrival and {во-} entry.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'идти', b: T('to go on foot') }, { a: 'ехать', b: T('to go by vehicle') }, { a: 'нести', b: T('to carry') }, { a: 'вести', b: T('to lead someone') }], answer: [0, 1, 2, 3], explanation: T('Russian chooses the verb by the way of moving or carrying.') },
  ],
};
