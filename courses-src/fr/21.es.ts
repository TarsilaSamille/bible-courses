import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('El subjuntivo'),
  subtitle: T('que ton règne vienne; il faut que je fasse'),
  section: T('Los verbos'),
  bibleRef: ['MAT.6.10', 'JHN.10.10', 'JHN.9.4', 'JHN.15.11'],
  body: C(`El subjuntivo presenta la acción como deseada, necesaria o incierta. Va casi siempre después de {que}.

## La forma

Se toma la forma de {ils} en presente, se quita {-ent} y se pone {-e}, {-es}, {-e}, {-ions}, {-iez}, {-ent}: {ils finissent}, {que je finisse}. En {parler}, el singular queda igual que el presente: {que je parle}.

{venir} tiene dos raíces: {que je vienne}, {que nous venions}.

## Irregulares

{être}: {qu’il soit}. {avoir}: {qu’il ait}. {aller}: {qu’il aille}. {faire}: {qu’il fasse}. {pouvoir}: {qu’il puisse}. {savoir}: {qu’il sache}.

## Cuándo se usa

Necesidad: {il faut que} «es necesario que». Voluntad: {je veux que}. Finalidad: {afin que}, {pour que} «para que». También {avant que} «antes de que» y {bien que} «aunque».

Solo con {que}, expresa un deseo: {que ton règne vienne} «venga tu reino».

## Cuándo no se usa

{je crois que} y {j’espère que} afirmativos llevan indicativo: {j’espère qu’il viendra} «espero que venga». En español, «espero que» pide subjuntivo.`),
  vocab: [
    V('il faut', 'falloir', 'hay que, es necesario'),
    V('afin que', 'afin que', 'para que, a fin de que'),
    V('pour que', 'pour que', 'para que'),
    V('avant que', 'avant que', 'antes de que'),
    V('bien que', 'bien que', 'aunque'),
    V('volonté', 'volonté', 'voluntad'),
    V('joie', 'joie', 'alegría'),
    V('abondance', 'abondance', 'abundancia'),
    V('sauver', 'sauver', 'salvar'),
    V('parfait', 'parfait', 'perfecto'),
  ],
  rules: [
    { n: '1', text: T('Forma de {ils} sin {-ent} + {-e}, {-es}, {-e}, {-ions}, {-iez}, {-ent}.') },
    { n: '2', text: T('{il faut que}, {vouloir que}, {afin que}, {avant que}, {bien que} + subjuntivo.') },
    { n: '3', text: T('{je crois que} y {j’espère que} + indicativo.') },
  ],
  notes: [
    { label: T('Formas que solo se leen'), text: T('Juan 1.7 dice {afin que tous crussent par lui} «para que todos creyeran por medio de él». {crussent} es el imperfecto de subjuntivo de {croire}, que el habla de hoy ha cambiado por {croient}.') },
  ],
  examples: [
    { text: 'que ton règne vienne', gloss: T('Venga tu reino.') },
    { text: 'afin que les brebis aient la vie', gloss: T('Para que las ovejas tengan la vida.') },
    { text: 'Il faut que je fasse … les œuvres de celui qui m’a envoyé', gloss: T('Es necesario que yo haga … las obras del que me envió.') },
    { text: 'afin que ma joie soit en vous', gloss: T('Para que mi alegría esté en vosotros.') },
  ],
  tables: [
    { caption: T('Subjuntivo presente'), head: [T('Persona'), 'finir', 'être', 'avoir', 'faire'], rows: [['que je, que j’', 'finisse', 'sois', 'aie', 'fasse'], ['que tu', 'finisses', 'sois', 'aies', 'fasses'], ['qu’il, qu’elle', 'finisse', 'soit', 'ait', 'fasse'], ['que nous', 'finissions', 'soyons', 'ayons', 'fassions'], ['que vous', 'finissiez', 'soyez', 'ayez', 'fassiez'], ['qu’ils, qu’elles', 'finissent', 'soient', 'aient', 'fassent']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Il faut qu’il ___» («es necesario que él venga»).'), options: [T('vienne'), T('vient'), T('viendra')], answer: 0, explanation: T('{il faut que} expresa necesidad y pide subjuntivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Que ta volonté ___ faite» (être, subjuntivo).'), answer: 'soit', hint: T('Tercera persona del singular.'), explanation: T('{que} + subjuntivo expresa un deseo o una petición.') },
    { kind: 'choose', prompt: T('¿Cuál de estas expresiones lleva indicativo?'), options: [T('je crois que'), T('il faut que'), T('afin que')], answer: 0, explanation: T('Quien dice {je crois que} presenta el hecho como verdadero para sí. Las otras hablan de necesidad y finalidad.') },
    { kind: 'match', prompt: T('Une el subjuntivo con el infinitivo.'), pairs: [{ a: 'soit', b: 'être' }, { a: 'ait', b: 'avoir' }, { a: 'fasse', b: 'faire' }, { a: 'puisse', b: 'pouvoir' }], answer: [0, 1, 2, 3], explanation: T('Son raíces propias del subjuntivo, que no salen de la forma de {ils}.') },
  ],
};
