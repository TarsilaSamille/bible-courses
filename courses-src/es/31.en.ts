import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Numbers'),
  subtitle: T('dos, doce, cien; primero, tercer día'),
  section: T('Numbers and the sentence'),
  bibleRef: ['JHN.20.24', 'JHN.20.1', 'LUK.10.35'],
  body: C(`Cardinals count: {uno}, {dos}, {tres}. Ordinals put in order: {primero} "first", {segundo} "second", {tercero} "third".

## From 0 to 29

From {cero} to {quince} each number has its own name. From 16 to 29 everything is written as one word: {dieciséis}, {diecisiete}, {veintiuno}, {veintidós}.

## From 30 on

Tens are joined with {y}: {treinta y uno}, {cuarenta y dos}. The {y} stands only between tens and units: {ciento cinco} "a hundred and five", {doscientos veinte}.

## A hundred and the hundreds

{cien} goes before the noun and before {mil}: {cien ovejas}. {ciento} goes before a smaller number: {ciento diez}. The hundreds agree: {doscientas ovejas}. Three are irregular: {quinientos}, {setecientos}, {novecientos}. {mil} does not change: {dos mil}. {millón} needs {de} before the noun: {un millón de hombres}.

## uno shortens

{un} before a masculine noun: {veintiún días}, {treinta y un días}. In the feminine, {veintiuna casas}.

## The ordinals

They agree and usually go before the noun: {la segunda vez} "the second time". {primero} and {tercero} shorten: {el primer día}, {el tercer día}. After {décimo} "tenth", everyday speech uses the cardinal: {el capítulo doce} "chapter twelve".`),
  vocab: [
    V('dos', 'dos', 'two'),
    V('diez', 'diez', 'ten'),
    V('ciento', 'ciento', 'a hundred'),
    V('mil', 'mil', 'thousand'),
    V('millón', 'millón', 'million'),
    V('primero', 'primero', 'first'),
    V('segundo', 'segundo', 'second'),
    V('tercero', 'tercero', 'third'),
    V('semana', 'semana', 'week'),
    V('capítulo', 'capítulo', 'chapter'),
  ],
  rules: [
    { n: '1', text: T('16 to 29 in one word; from 31 on, tens + {y} + units.') },
    { n: '2', text: T('The hundreds agree: {doscientos hombres}, {doscientas mujeres}.') },
    { n: '3', text: T('{primer} and {tercer} before a masculine singular.') },
  ],
  notes: [
    { label: T('Dates and kings'), text: T('Dates use the cardinal: {el dos de mayo} "May 2"; for the 1st, {el primero de mayo} or {el uno de mayo}. With kings, the ordinal up to ten, {Felipe II} is read {Felipe segundo}, and then the cardinal, {Alfonso XIII} is read {Alfonso trece}.') },
  ],
  examples: [
    { text: 'El primer día de la semana', gloss: T('on the first day of the week') },
    { text: 'Pero Tomás, uno de los doce, llamado Dídimo', gloss: T('But Thomas, one of the twelve, called Didymus') },
    { text: 'sacó dos denarios, y los dio al mesonero', gloss: T('He took out two denarii and gave them to the innkeeper.') },
  ],
  tables: [
    { caption: T('Numbers that need attention'), head: [T('Number'), T('Spelling')], rows: [['11, 12, 13, 14, 15', 'once, doce, trece, catorce, quince'], ['16, 17, 18, 19', 'dieciséis, diecisiete, dieciocho, diecinueve'], ['20, 30, 40, 50', 'veinte, treinta, cuarenta, cincuenta'], ['60, 70, 80, 90', 'sesenta, setenta, ochenta, noventa'], ['500, 700, 900', 'quinientos, setecientos, novecientos']] },
    { caption: T('The ordinals'), head: [T('Number'), 'Ordinal', T('Number'), 'Ordinal'], rows: [['1', 'primero', '6', 'sexto'], ['2', 'segundo', '7', 'séptimo'], ['3', 'tercero', '8', 'octavo'], ['4', 'cuarto', '9', 'noveno'], ['5', 'quinto', '10', 'décimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you write "300 sheep"?'), options: [T('trescientos ovejas'), T('trescientas ovejas'), T('tres cien ovejas')], answer: 1, explanation: T('The hundreds agree with the noun, and {oveja} is feminine.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the number 16 in words. "___ años".'), answer: 'dieciséis', hint: T('One word, with an accent.'), explanation: T('From 16 to 29 numbers are written as one word. This one ends in {-s} with the stress at the end, hence the accent.') },
    { kind: 'choose', prompt: T('Which phrase is right?'), options: [T('el tercero día'), T('el tercer día'), T('el tres día')], answer: 1, explanation: T('{tercero} loses the {-o} before a masculine singular noun.') },
    { kind: 'match', prompt: T('Match the cardinal with the ordinal.'), pairs: [{ a: 'cinco', b: 'quinto' }, { a: 'seis', b: 'sexto' }, { a: 'siete', b: 'séptimo' }, { a: 'ocho', b: 'octavo' }], answer: [0, 1, 2, 3], explanation: T('The ordinal tells the place in line; the cardinal, the amount.') },
  ],
};
