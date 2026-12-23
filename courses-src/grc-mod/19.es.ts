import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Adjetivos y comparación'),
  subtitle: T('καλός, πιο καλός, ο καλύτερος'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.10.11', '1CO.13.13'],
  body: C(`El adjetivo dice cómo es la cosa, y concuerda con el nombre en género, número y caso.

## Tres finales

{καλός}, {καλή}, {καλό} «bueno, buena»: {ο καλός φίλος}, {η καλή μητέρα}, {το καλό παιδί}. En plural: {καλοί}, {καλές}, {καλά}. Después de vocal el femenino suele ser en {-α}: {νέος}, {νέα}, {νέο} «nuevo, joven».

## El lugar

El adjetivo va por lo general antes del nombre, con el artículo delante: {ο καλός ποιμένας} «el buen pastor». Si va después, el artículo se repite: {ο ποιμένας ο καλός}.

## Más que

{πιο} «más» + adjetivo: {πιο μεγάλος} «más grande». «Que» es {από} + acusativo: {Ο Πέτρος είναι πιο μεγάλος από τον Ανδρέα} «Pedro es mayor que Andrés».

Algunos tienen forma propia: {μεγάλος}, {μεγαλύτερος} «mayor»; {καλός}, {καλύτερος} «mejor»; {κακός}, {χειρότερος} «peor».

## El más

Con artículo, el comparativo pasa a «el más»: {ο πιο μεγάλος}, {ο μεγαλύτερος} «el más grande».

## Mucho, muy

{πολύς}, {πολλή}, {πολύ} es «mucho» con nombre: {πολλοί άνθρωποι} «mucha gente». Con adjetivo queda {πολύ}: {πολύ καλός} «muy bueno».`),
  vocab: [
    V('καλός', 'καλός', 'bueno'),
    V('κακός', 'κακός', 'malo'),
    V('μεγάλος', 'μεγάλος', 'grande; mayor'),
    V('μικρός', 'μικρός', 'pequeño'),
    V('νέος', 'νέος', 'nuevo, joven'),
    V('πιο', 'πιο', 'más'),
    V('καλύτερος', 'καλύτερος', 'mejor'),
    V('χειρότερος', 'χειρότερος', 'peor'),
    V('πολύς', 'πολύς', 'mucho'),
    V('ποιμένας', 'ποιμένας', 'pastor'),
    V('άγιος', 'άγιος', 'santo'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo concuerda en género, número y caso: {τον καλό φίλο}.') },
    { n: '2', text: T('Comparación: {πιο} + adjetivo + {από} + acusativo.') },
    { n: '3', text: T('Artículo + comparativo: «el más». {ο καλύτερος} «el mejor».') },
  ],
  notes: [
    { label: T('El mayor de estos'), text: T('En 1 Corintios 13:13 el texto antiguo dice {μείζων δὲ τούτων ἡ ἀγάπη}. {μείζων} es un comparativo, «mayor», pero entre tres el sentido es «el mayor». Hoy: {Η πιο μεγάλη είναι η αγάπη}.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ὁ ποιμὴν ὁ καλός', translit: 'eghó imi o pimín o kalós', gloss: T('Griego antiguo: Yo soy el buen pastor.') },
    { text: 'Εγώ είμαι ο καλός ποιμένας.', translit: 'eghó íme o kalós piménas', gloss: T('Griego de hoy: Yo soy el buen pastor.') },
    { text: 'Η αγάπη είναι πιο μεγάλη από τον φόβο.', translit: 'i aghápi íne pyo megháli apó ton fóvo', gloss: T('El amor es más grande que el miedo.') },
  ],
  tables: [
    { caption: T('καλός en tres géneros'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'καλός', 'καλή', 'καλό'], [T('acusativo singular'), 'καλό', 'καλή', 'καλό'], [T('nominativo plural'), 'καλοί', 'καλές', 'καλά'], [T('acusativo plural'), 'καλούς', 'καλές', 'καλά']] },
  ],
  exercise: { kind: 'choose', prompt: T('«La buena hermana» es:'), options: [T('η καλός αδελφή'), T('η καλή αδελφή'), T('το καλό αδελφή')], answer: 1, explanation: T('{αδελφή} es femenino, y el adjetivo toma el final femenino.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «más»: «Το σπίτι είναι ___ μεγάλο από την εκκλησία» («la casa es más grande que la iglesia»).'), answer: 'πιο', hint: T('Va antes del adjetivo y no cambia.'), explanation: T('{πιο} + adjetivo hace el comparativo, y {από} introduce el segundo término.') },
    { kind: 'choose', prompt: T('{ο καλύτερος μαθητής} quiere decir:'), options: [T('un alumno bueno'), T('el mejor alumno'), T('el peor alumno')], answer: 1, explanation: T('Artículo más comparativo da «el mejor».') },
    { kind: 'match', prompt: T('Une el adjetivo con su comparativo.'), pairs: [{ a: 'καλός', b: 'καλύτερος' }, { a: 'κακός', b: 'χειρότερος' }, { a: 'μεγάλος', b: 'μεγαλύτερος' }, { a: 'νέος', b: 'πιο νέος' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros tienen forma propia; {πιο} sirve para cualquier adjetivo común.') },
  ],
};
