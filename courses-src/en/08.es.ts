import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('El perfecto'),
  subtitle: T('I have seen, he had seen'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.9', 'ROM.3.23', '2TI.4.7'],
  body: C(`El perfecto une un hecho pasado con otro momento. Se forma con {have} + participio.

## El perfecto presente

{I have seen the Lord} «he visto al Señor»: el hecho es pasado, pero importa ahora. No se dice cuándo. Con {he}, {she} e {it} se usa {has}: {he has come} «él ha venido».

Si hay un momento terminado, como {yesterday} «ayer», se usa el pasado simple: {I saw him yesterday}.

{I have seen} se parece a «he visto», pero en muchas regiones el español prefiere «vi» también donde el inglés pide el perfecto.

## Algo que continúa

Con {for} «durante» o {since} «desde», el perfecto dice que algo todavía dura: {I have lived here for ten years} «vivo aquí desde hace diez años». El español usa el presente; el inglés, no.

## El perfecto pasado

{had} + participio habla de lo que ocurrió antes de otro hecho pasado: {when he came, they had gone} «cuando él llegó, ellos ya se habían ido».

## been y gone

{he has gone to Rome}: fue y está allí. {he has been to Rome}: fue y volvió.`),
  vocab: [
    V('seen', 'see', 'visto'),
    V('gone', 'go', 'ido'),
    V('been', 'be', 'sido, estado'),
    V('kept', 'keep', 'guardado'),
    V('fought', 'fight', 'combatido'),
    V('since', 'since', 'desde'),
    V('for', 'for', 'durante, desde hace'),
    V('yesterday', 'yesterday', 'ayer'),
    V('sin', 'sin', 'pecar'),
    V('faith', 'faith', 'fe'),
  ],
  rules: [
    { n: '1', text: T('Perfecto: {have} o {has} + participio.') },
    { n: '2', text: T('Un momento terminado ({yesterday}) pide pasado simple.') },
    { n: '3', text: T('{for} + duración, {since} + punto de partida.') },
  ],
  notes: [
    { label: T('is risen, is come'), text: T('En la KJV, los verbos de movimiento o cambio pueden usar {be} en el perfecto: {The Lord is risen}. Hoy se dice {has risen}. El sentido es «ha resucitado».') },
  ],
  examples: [
    { text: 'he that hath seen me hath seen the Father', gloss: T('El que me ha visto a mí, ha visto al Padre.') },
    { text: 'For all have sinned', gloss: T('Porque todos han pecado.') },
    { text: 'I have finished my course, I have kept the faith', gloss: T('He terminado mi carrera, he guardado la fe.') },
    { text: 'She had prayed before they came.', gloss: T('Ella había orado antes de que llegaran.') },
  ],
  tables: [
    { caption: T('Pasado, perfecto y perfecto pasado'), head: [T('Tiempo'), T('Forma'), T('Cuándo')], rows: [[T('pasado simple'), 'I saw', T('momento terminado')], [T('perfecto presente'), 'I have seen', T('pasado que importa ahora')], [T('perfecto pasado'), 'I had seen', T('antes de otro pasado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('I have seen him yesterday.'), T('I have saw him yesterday.'), T('I saw him yesterday.')], answer: 2, explanation: T('{yesterday} es un momento terminado y pide el pasado simple.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {see}: «I have ___ the light» («He visto la luz»).'), answer: 'seen', hint: T('Después de {have} va el participio.'), explanation: T('{saw} es el pasado simple; el participio que acompaña a {have} es {seen}.') },
    { kind: 'choose', prompt: T('{He has gone to Rome} significa que él:'), options: [T('fue y ya volvió'), T('irá un día'), T('fue y está allí')], answer: 2, explanation: T('{gone} dice que la persona partió; para quien volvió se usa {been}.') },
    { kind: 'match', prompt: T('Une el comienzo con el final.'), pairs: [{ a: 'He has lived here', b: 'since last year' }, { a: 'He moved here', b: 'in 2010' }, { a: 'He had lived there', b: 'before he moved here' }], answer: [0, 1, 2], explanation: T('{since} acompaña lo que todavía dura, {in 2010} es un momento terminado, y {had} habla de lo que vino antes.') },
  ],
};
