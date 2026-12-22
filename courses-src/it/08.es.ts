import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Lectura: el Padrenuestro y el Salmo 23'),
  subtitle: T('Padre nostro che sei nei cieli'),
  section: T('Los tiempos del verbo'),
  bibleRef: ['MAT.6.9-13', 'PSA.23.1-4'],
  body: C(`Dos textos que mucha gente sabe de memoria. Léelos en voz alta.

## Tres peticiones con congiuntivo

{sia santificato}, {venga il tuo regno}, {sia fatta la tua volontà}: «sea», «venga», «sea hecha». Es el {congiuntivo} usado solo, para pedir. {fatta} concuerda con {volontà}, femenino.

## Tres peticiones directas

{dacci} es {da’} «da» + {ci} «nos»: el sonido se dobla en la escritura. {rimettici} es {rimetti} + {ci} «perdónanos». {liberaci} es {libera} + {ci} «líbranos». En la orden afirmativa, el pronombre va al final y se une.

## El Salmo

{nulla mi manca} «nada me falta»: {manca} concuerda con {nulla}, y {mi} es «a mí». {mi guida} «me guía», {mi conduce} «me conduce». Tras {con} el pronombre es otro: {con me} «conmigo». Tras preposición se usan {me}, {te}, {lui}, {lei}, {noi}, {voi}, {loro}.`),
  vocab: [
    V('padre', 'padre', 'padre'),
    V('cielo', 'cielo', 'cielo'),
    V('regno', 'regno', 'reino'),
    V('volontà', 'volontà', 'voluntad'),
    V('nome', 'nome', 'nombre'),
    V('rimettere', 'rimettere', 'perdonar (deudas)'),
    V('debito', 'debito', 'deuda'),
    V('liberare', 'liberare', 'librar'),
    V('pastore', 'pastore', 'pastor'),
    V('mancare', 'mancare', 'faltar'),
  ],
  rules: [
    { n: '1', text: T('{Congiuntivo} solo = deseo: {venga}, {sia}.') },
    { n: '2', text: T('En la orden afirmativa con «tú», el pronombre se une al final: {liberaci}.') },
    { n: '3', text: T('Tras preposición: {me}, {te}, {lui}, {lei}.') },
  ],
  notes: [
    { label: T('Padre nostro'), text: T('El posesivo suele ir antes: {il nostro padre}. Aquí va después, sin artículo, porque se llama a alguien.') },
  ],
  examples: [
    { text: 'venga il tuo regno', gloss: T('Venga tu reino.') },
    { text: 'Dacci oggi il nostro pane quotidiano', gloss: T('Danos hoy nuestro pan de cada día.') },
    { text: 'Il Signore è il mio pastore: nulla mi manca.', gloss: T('El Señor es mi pastor: nada me falta.') },
  ],
  tables: [
    { caption: T('Orden más pronombre'), head: [T('Unida'), T('Partes'), T('Sentido')], rows: [['dacci', 'da’ + ci', T('danos')], ['liberaci', 'libera + ci', T('líbranos')], ['rimettici', 'rimetti + ci', T('perdónanos')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{venga il tuo regno} expresa:'), options: [T('un hecho presente'), T('un pasado'), T('un deseo')], answer: 2, explanation: T('{venga} es {congiuntivo}; el hecho presente sería {viene}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «tu sei con ___» («tú estás conmigo»).'), answer: 'me', hint: T('Pronombre tras preposición.'), explanation: T('Antes del verbo es {mi}; tras preposición es {me}.') },
    { kind: 'choose', prompt: T('¿Qué es {ci} en {liberaci}?'), options: [T('«me»'), T('«le»'), T('«nos»')], answer: 2, explanation: T('Se une al final porque el verbo es una orden.') },
    { kind: 'match', prompt: T('Une el italiano con su sentido.'), pairs: [{ a: 'regno', b: T('reino') }, { a: 'volontà', b: T('voluntad') }, { a: 'cieli', b: T('cielos') }, { a: 'debiti', b: T('deudas') }], answer: [0, 1, 2, 3], explanation: T('{volontà} no cambia en plural, como todo nombre con acento al final.') },
  ],
};
