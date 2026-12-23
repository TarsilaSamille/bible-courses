import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('What would be: the Konjunktiv II'),
  subtitle: T('ich wäre, ich hätte, ich würde kommen'),
  section: T('Verbs'),
  bibleRef: ['JHN.11.21', 'JHN.4.10', '1CO.13.2'],
  body: C(`The {Konjunktiv II} speaks of what is not real: hypotheses, wishes and polite requests.

## The most used forms

Start from the past and add the dots: {ich war} gives {ich wäre} "I would be, I were"; {ich hatte} gives {ich hätte} "I would have, I had"; {ich konnte} gives {ich könnte} "I could". For other verbs people generally use {würde} with the infinitive: {ich würde kommen} "I would come".

## The condition

{Wenn ich Zeit hätte, würde ich kommen} "if I had time, I would come". Both parts take this form. Without {wenn}, the verb moves to the front: {Hätte ich Zeit, würde ich kommen}.

## What did not happen

{hätte} or {wäre} plus participle: {Wenn du hier gewesen wärst, wäre er nicht gestorben} "if you had been here, he would not have died".

## Politeness

{Ich hätte gern Wasser} "I would like some water". {Könnten Sie mir helfen?} "could you help me?"

## Literary forms

Careful texts also use {er gäbe} "he would give", {er käme} "he would come", without {würde}.`),
  vocab: [
    V('wäre', 'sein', 'would be, were'),
    V('hätte', 'haben', 'would have, had'),
    V('würde', 'werden', 'would'),
    V('könnte', 'können', 'could'),
    V('gäbe', 'geben', 'would give'),
    V('der Diener', 'Diener', 'servant'),
    V('kämpfen', 'kämpfen', 'to fight'),
    V('krank', 'krank', 'sick'),
    V('die Gabe', 'Gabe', 'gift'),
  ],
  rules: [
    { n: '1', text: T('{war} gives {wäre}, {hatte} gives {hätte}, {konnte} gives {könnte}.') },
    { n: '2', text: T('Other verbs: {würde} + infinitive at the end.') },
    { n: '3', text: T('Unreal condition: both parts in the {Konjunktiv II}.') },
  ],
  notes: [
    { label: T('Konjunktiv I'), text: T('There is another form, taken from the infinitive: {er komme}, {er sei}, {er habe}. It reports what someone said and expresses a solemn wish: {Friede sei mit euch!} "peace be with you!" (John 20:26). In 1 Corinthians 13:2 {der Liebe} is an old genitive; today one would say {hätte die Liebe nicht}.') },
  ],
  examples: [
    { text: 'HERR, wärest du hier gewesen, mein Bruder wäre nicht gestorben!', gloss: T('Lord, if you had been here, my brother would not have died!') },
    { text: 'und er gäbe dir lebendiges Wasser', gloss: T('And he would give you living water.') },
    { text: 'und hätte der Liebe nicht, so wäre ich nichts', gloss: T('And had not love, I would be nothing.') },
    { text: 'Wenn ich krank wäre, würde ich schlafen.', gloss: T('If I were sick, I would sleep.') },
  ],
  tables: [
    { caption: T('From the past to the Konjunktiv II'), head: [T('Verb'), T('Past'), 'ich, er', 'du', 'wir, sie'], rows: [['sein', 'war', 'wäre', 'wärst', 'wären'], ['haben', 'hatte', 'hätte', 'hättest', 'hätten'], ['werden', 'wurde', 'würde', 'würdest', 'würden'], ['können', 'konnte', 'könnte', 'könntest', 'könnten']] },
  ],
  exercise: { kind: 'choose', prompt: T('"If I had time, I would come" is:'), options: [T('Wenn ich Zeit hätte, würde ich kommen.'), T('Wenn ich Zeit hatte, würde ich kommen.'), T('Wenn ich hätte Zeit, würde ich kommen.')], answer: 0, explanation: T('The dots separate unreal {hätte} from past {hatte}, and {wenn} sends the verb to the end.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {sein}: "Wenn ich ein König ___, würde ich dir helfen" ("If I were a king, I would help you").'), answer: 'wäre', hint: T('The past of {sein} with dots and {-e}.'), explanation: T('It is a hypothesis: {war} becomes {wäre}.') },
    { kind: 'choose', prompt: T('Which one is a polite request?'), options: [T('Ich hätte gern Wasser.'), T('Ich hatte Wasser.'), T('Ich habe Wasser.')], answer: 0, explanation: T('{hätte gern} is a common way of asking politely; the others just state a fact.') },
    { kind: 'match', prompt: T('Match the real with the unreal.'), pairs: [{ a: 'ich bin', b: 'ich wäre' }, { a: 'ich habe', b: 'ich hätte' }, { a: 'ich kann', b: 'ich könnte' }, { a: 'ich komme', b: 'ich würde kommen' }], answer: [0, 1, 2, 3], explanation: T('The first three have their own everyday form; {kommen} makes use of {würde}.') },
  ],
};
