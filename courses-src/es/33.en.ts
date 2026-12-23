import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Sentences within sentences'),
  subtitle: T('dice que viene, dijo que venía'),
  section: T('Numbers and the sentence'),
  bibleRef: ['JHN.3.2', 'JHN.11.25'],
  body: C(`One sentence can enter another, joined by a word such as {que} "that", {porque} "because" or {cuando} "when". This is a subordinate clause.

## The links

{porque} gives the cause, {cuando} the time, {si} the condition, {aunque} "although, even if" an obstacle that does not prevent.

## Purpose

With the same subject, {para} + infinitive: {estudio para aprender} "I study in order to learn". With different subjects, {para que} + subjunctive: {hablo para que entiendas} "I speak so that you may understand".

## aunque

With the indicative, the fact is taken as certain: {aunque llueve, salgo} "although it is raining, I am going out". With the subjunctive, it is a possibility: {aunque llueva, saldré} "even if it rains, I will go out".

## Telling what someone said

When "said" is in the past, the verb steps back, much as in English. The present goes to the imperfect: "{Vengo}" → {dijo que venía}. The future goes to the conditional: "{Vendré}" → {dijo que vendría}. The preterite goes to {había} + participle: "{Vine}" → {dijo que había venido}. The word {que} cannot be dropped as "that" can.

## Orders and questions

An order goes to the subjunctive: "{Ven}" → {le dijo que viniera} "he told him to come". A yes-or-no question takes {si}: {preguntó si venía} "he asked whether he was coming".`),
  vocab: [
    V('que', 'que', 'that'),
    V('porque', 'porque', 'because'),
    V('aunque', 'aunque', 'although, even if'),
    V('estudiar', 'estudiar', 'to study'),
    V('contestar', 'contestar', 'to answer'),
    V('prometer', 'prometer', 'to promise'),
    V('señal', 'señal', 'sign'),
    V('muerto', 'muerto', 'dead'),
    V('resurrección', 'resurrección', 'resurrection'),
    V('ayer', 'ayer', 'yesterday'),
  ],
  rules: [
    { n: '1', text: T('Same subject: {para} + infinitive. Another subject: {para que} + subjunctive.') },
    { n: '2', text: T('"{Vengo}" → {dijo que venía}. "{Vendré}" → {dijo que vendría}.') },
    { n: '3', text: T('A reported order: {le dijo que} + past subjunctive.') },
  ],
  notes: [
    { label: T('The pointing words shift'), text: T('Along with the verb, the person and the time change: "{Te veré mañana}" → {dijo que me vería al día siguiente} "he said he would see me the next day". The Reina-Valera usually quotes the direct words after a colon.') },
  ],
  examples: [
    { text: 'sabemos que has venido de Dios como maestro', gloss: T('We know that you have come from God as a teacher.') },
    { text: 'el que cree en mí, aunque esté muerto, vivirá', gloss: T('Whoever believes in me, even if he is dead, will live.') },
    { text: 'Jesús prometió que volvería.', gloss: T('Jesus promised that he would return.') },
  ],
  tables: [
    { caption: T('From direct to reported speech'), head: [T('What was said'), T('How it is told'), T('Change')], rows: [['Vengo', 'Dijo que venía', T('present → imperfect')], ['Vendré', 'Dijo que vendría', T('future → conditional')], ['Vine', 'Dijo que había venido', T('preterite → {había} + participle')], ['¡Ven!', 'Le dijo que viniera', T('order → subjunctive')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Peter said yesterday: "Vengo". You report: {Pedro dijo que ___}.'), options: [T('venía'), T('vendría'), T('vengo')], answer: 0, explanation: T('The present steps back to the imperfect. {vendría} would come from "Vendré".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the conditional of {volver}: "Dijo: Volveré. Dijo que ___".'), answer: 'volvería', hint: T('The whole infinitive as base.'), explanation: T('The future, told in the past, becomes conditional.') },
    { kind: 'choose', prompt: T('I study and I learn. Which sentence is right?'), options: [T('Estudio para aprender'), T('Estudio para que aprendo'), T('Estudio para aprendo')], answer: 0, explanation: T('With the same subject, {para} goes with the infinitive.') },
    { kind: 'match', prompt: T('Match the word with the idea.'), pairs: [{ a: 'porque', b: T('cause') }, { a: 'para que', b: T('purpose') }, { a: 'si', b: T('condition') }, { a: 'aunque', b: T('obstacle that does not prevent') }], answer: [0, 1, 2, 3], explanation: T('The linking word already announces what kind of clause follows.') },
  ],
};
