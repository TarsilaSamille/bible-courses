import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Partículas y conteo'),
  subtitle: T('enim, autem, -que, nonne; semel, bis, ter'),
  section: T('Adverbios y partículas'),
  bibleRef: ['PSA.21.20', 'MAT.26.22', 'MAT.26.34', 'GEN.1.3'],
  body: C(`Las partículas son palabras cortas que unen frases o dan el tono de la pregunta. Muchas no abren la frase.

## En el segundo lugar

{enim} «pues», {autem} «pero, ahora bien», {vero} «sin embargo» y {quoque} «también» van después de la primera palabra o grupo: {Tu autem} «pero tú». En español suelen pasar al comienzo.

## Al comienzo

{sed} «pero», {nam} «pues» y {et} «y» suelen abrir la frase. {ergo} e {igitur} «por tanto» varían de lugar.

## Unida al final

{-que} es «y», pegado a la segunda palabra: {cælum terraque} «el cielo y la tierra». Así, {dixitque} es «y dijo».

## En parejas

{et … et} «tanto … como», {neque … neque} «ni … ni».

## Preguntas

{-ne} pregunta sin sugerir la respuesta: {Venitne?} «¿vino?». {nonne} espera «sí», y {num} o {numquid} espera en general «no».

## Cuántas veces

{semel} «una vez», {bis} «dos veces», {ter} «tres veces», {quater} «cuatro veces». Son adverbios y no se declinan.`),
  vocab: [
    V('enim', 'enim', 'pues, porque'),
    V('autem', 'autem', 'pero, ahora bien'),
    V('vero', 'vero', 'sin embargo; en verdad'),
    V('quoque', 'quoque', 'también'),
    V('sed', 'sed', 'pero, sino'),
    V('nam', 'nam', 'pues'),
    V('ergo', 'ergo', 'por tanto, entonces'),
    V('neque', 'neque', 'ni, y no'),
    V('nonne', 'nonne', '¿no es verdad que…?'),
    V('numquid', 'numquid', '¿acaso…?'),
    V('ter', 'ter', 'tres veces'),
    V('nego', 'nego', 'negar (inf. negare)'),
  ],
  rules: [
    { n: '1', text: T('{enim}, {autem}, {vero} y {quoque} no abren la frase.') },
    { n: '2', text: T('{-que} une la palabra a la que va pegado con la anterior.') },
    { n: '3', text: T('{nonne} espera «sí»; {num} y {numquid} esperan en general «no».') },
  ],
  notes: [
    { label: T('Setenta veces siete'), text: T('En Mateo 18:21-22 Pedro pregunta {usque septies?} «¿hasta siete veces?». Jesús responde {usque septuagies septies}. {septies} sigue el modelo de {-ies} de los números mayores, como {decies} «diez veces».') },
  ],
  examples: [
    { text: 'Tu autem, Domine, ne elongaveris auxilium tuum a me', gloss: T('Pero tú, Señor, no alejes de mí tu auxilio.') },
    { text: 'Numquid ego sum Domine?', gloss: T('¿Acaso soy yo, Señor?') },
    { text: 'antequam gallus cantet, ter me negabis', gloss: T('Antes de que el gallo cante, me negarás tres veces.') },
    { text: 'Dixitque Deus: Fiat lux.', gloss: T('Y dijo Dios: haya luz.') },
  ],
  tables: [
    { caption: T('El lugar de las partículas'), head: [T('Partícula'), T('Sentido'), T('Lugar')], rows: [['sed', T('pero'), T('comienzo')], ['autem', T('pero, ahora bien'), T('segundo')], ['nam', T('pues'), T('comienzo')], ['enim', T('pues'), T('segundo')], ['quoque', T('también'), T('tras la palabra destacada')], ['-que', T('y'), T('unida al final')]] },
  ],
  exercise: { kind: 'choose', prompt: T('La pregunta {Nonne Petrus venit?} espera la respuesta:'), options: [T('sí'), T('no'), T('ninguna de las dos')], answer: 0, explanation: T('{nonne} contiene {non}, como «¿no vino Pedro?», y espera un «sí».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Petrus ___ negavit» («Pedro negó tres veces»).'), answer: 'ter', hint: T('Adverbio de número, no {tres}.'), explanation: T('{tres} cuenta cosas; {ter} cuenta cuántas veces.') },
    { kind: 'choose', prompt: T('¿Qué frase pone la partícula en su lugar?'), options: [T('Deus enim bonus est.'), T('Enim Deus bonus est.'), T('Deus bonus est enim.')], answer: 0, explanation: T('{enim} va en segundo lugar, tras la primera palabra.') },
    { kind: 'match', prompt: T('Une la partícula con su sentido.'), pairs: [{ a: 'enim', b: T('pues') }, { a: 'ergo', b: T('por tanto') }, { a: 'quoque', b: T('también') }, { a: 'neque', b: T('ni') }], answer: [0, 1, 2, 3], explanation: T('{enim} explica, {ergo} concluye, {quoque} añade y {neque} niega de nuevo.') },
  ],
};
