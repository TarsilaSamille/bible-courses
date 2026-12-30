import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('The subjunctive'),
  subtitle: T('que ton règne vienne; il faut que je fasse'),
  section: T('Verbs'),
  bibleRef: ['MAT.6.10', 'JHN.10.10', 'JHN.9.4', 'JHN.15.11'],
  body: C(`The subjunctive presents the action as wished for, necessary or uncertain. It nearly always comes after {que}. English has only traces of it, as in "thy kingdom come".

## The form

Take the {ils} form of the present, remove {-ent} and add {-e}, {-es}, {-e}, {-ions}, {-iez}, {-ent}: {ils finissent}, {que je finisse}. In {parler}, the singular is the same as the present: {que je parle}.

{venir} has two roots: {que je vienne}, {que nous venions}.

## Irregular ones

{être}: {qu’il soit}. {avoir}: {qu’il ait}. {aller}: {qu’il aille}. {faire}: {qu’il fasse}. {pouvoir}: {qu’il puisse}. {savoir}: {qu’il sache}.

## When to use it

Necessity: {il faut que} "it is necessary that". Will: {je veux que}. Purpose: {afin que}, {pour que} "so that". Also {avant que} "before" and {bien que} "although".

Alone with {que}, it expresses a wish: {que ton règne vienne} "may your kingdom come".

## When not to use it

Positive {je crois que} and {j’espère que} take the indicative, the ordinary form of the verb: {j’espère qu’il viendra} "I hope he will come".`),
  vocab: [
    V('il faut', 'falloir', 'it is necessary'),
    V('afin que', 'afin que', 'so that'),
    V('pour que', 'pour que', 'so that'),
    V('avant que', 'avant que', 'before'),
    V('bien que', 'bien que', 'although'),
    V('volonté', 'volonté', 'will'),
    V('joie', 'joie', 'joy'),
    V('abondance', 'abondance', 'abundance'),
    V('sauver', 'sauver', 'to save'),
    V('parfait', 'parfait', 'perfect'),
  ],
  rules: [
    { n: '1', text: T('{ils} form without {-ent} + {-e}, {-es}, {-e}, {-ions}, {-iez}, {-ent}.') },
    { n: '2', text: T('{il faut que}, {vouloir que}, {afin que}, {avant que}, {bien que} + subjunctive.') },
    { n: '3', text: T('{je crois que} and {j’espère que} + indicative.') },
  ],
  notes: [
    { label: T('Forms you will only read'), text: T('John 1.7 says {afin que tous crussent par lui} "so that all might believe through him". {crussent} is the imperfect subjunctive of {croire}, which today\'s speech has replaced with {croient}.') },
  ],
  examples: [
    { text: 'que ton règne vienne', gloss: T('May your kingdom come.') },
    { text: 'afin que les brebis aient la vie', gloss: T('So that the sheep may have life.') },
    { text: 'Il faut que je fasse … les œuvres de celui qui m’a envoyé', gloss: T('I must do … the works of the one who sent me.') },
    { text: 'afin que ma joie soit en vous', gloss: T('So that my joy may be in you.') },
  ],
  tables: [
    { caption: T('Present subjunctive'), head: [T('Person'), 'finir', 'être', 'avoir', 'faire'], rows: [['que je, que j’', 'finisse', 'sois', 'aie', 'fasse'], ['que tu', 'finisses', 'sois', 'aies', 'fasses'], ['qu’il, qu’elle', 'finisse', 'soit', 'ait', 'fasse'], ['que nous', 'finissions', 'soyons', 'ayons', 'fassions'], ['que vous', 'finissiez', 'soyez', 'ayez', 'fassiez'], ['qu’ils, qu’elles', 'finissent', 'soient', 'aient', 'fassent']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: "Il faut qu’il ___" ("he must come").'), options: [T('vienne'), T('vient'), T('viendra')], answer: 0, explanation: T('{il faut que} expresses necessity and requires the subjunctive.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Que ta volonté ___ faite" (être, subjunctive).'), answer: 'soit', hint: T('Third person singular.'), explanation: T('{que} + subjunctive expresses a wish or a request.') },
    { kind: 'choose', prompt: T('Which of these expressions takes the indicative?'), options: [T('je crois que'), T('il faut que'), T('afin que')], answer: 0, explanation: T('Whoever says {je crois que} presents the fact as true for them. The others speak of necessity and purpose.') },
    { kind: 'match', prompt: T('Match the subjunctive with the infinitive.'), pairs: [{ a: 'soit', b: 'être' }, { a: 'ait', b: 'avoir' }, { a: 'fasse', b: 'faire' }, { a: 'puisse', b: 'pouvoir' }], answer: [0, 1, 2, 3], explanation: T('These are roots of the subjunctive itself and do not come from the {ils} form.') },
  ],
};
