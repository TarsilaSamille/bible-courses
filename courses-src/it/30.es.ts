import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('La frase entera'),
  subtitle: T('è arrivata Maria; bisogna pregare; lo vedo, Pietro'),
  section: T('Lecturas y repaso'),
  bibleRef: ['LUK.15.20', 'LUK.2.11'],
  body: C(`Ahora las piezas juntas, con lo que el italiano hace a su manera.

## El sujeto puede ir después

Con una novedad, el verbo abre: {è arrivata Maria} «llegó María», {è nato per voi un Salvatore}. El verbo concuerda igual con el sujeto.

## El objeto delante

Cuando se pone el objeto antes, un pronombre lo repite: {il pane lo compro io} «el pan lo compro yo».

## Hacer falta y gustar

{bisogna} + infinitivo es «hay que»: {bisogna pregare}. {piacere} funciona como «gustar»: {mi piace il libro} «me gusta el libro», {mi piacciono i libri} «me gustan los libros». A quien le gusta es {mi}.

## Hacer hacer

{fare} + infinitivo: {ti faccio leggere} «te hago leer», {mi fa riposare} «él me hace descansar».

## Destacar

{È … che}: {è Dio che salva} «es Dios quien salva».`),
  vocab: [
    V('bisogna', 'bisogna', 'hay que'),
    V('piacere', 'piacere', 'gustar'),
    V('comprare', 'comprare', 'comprar'),
    V('riposare', 'riposare', 'descansar'),
    V('salvatore', 'salvatore', 'salvador'),
    V('compassione', 'compassione', 'compasión'),
    V('correre', 'correre', 'correr'),
    V('baciare', 'baciare', 'besar'),
  ],
  rules: [
    { n: '1', text: T('El sujeto nuevo puede ir después del verbo.') },
    { n: '2', text: T('El objeto delante pide pronombre: {il pane lo compro}.') },
    { n: '3', text: T('{piacere} concuerda con lo que gusta.') },
  ],
  notes: [
    { label: T('El passato remoto en la lectura'), text: T('En la narración verás {disse}, {vide} «vio», {ebbe} «tuvo», {corse} «corrió», {andò} «fue». Basta reconocerlos; al hablar, usa el {passato prossimo}.') },
  ],
  examples: [
    { text: 'suo padre lo vide e ne ebbe compassione', gloss: T('Su padre lo vio y tuvo compasión de él.') },
    { text: 'è nato per voi un Salvatore', gloss: T('Os ha nacido un Salvador.') },
    { text: 'Mi piacciono i Salmi.', gloss: T('Me gustan los Salmos.') },
  ],
  tables: [
    { caption: T('Passato remoto para reconocer'), head: [T('Forma'), T('Infinitivo'), T('Sentido')], rows: [['vide', 'vedere', T('vio')], ['ebbe', 'avere', T('tuvo')], ['corse', 'correre', T('corrió')], ['venne', 'venire', T('vino')], ['fu', 'essere', T('fue')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Me gustan los libros» es:'), options: [T('Mi piacciono i libri'), T('Mi piace i libri'), T('Io piaccio i libri')], answer: 0, explanation: T('El sujeto es {i libri}, y el verbo va en plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Il pane ___ compro io».'), answer: 'lo', hint: T('Repite {il pane}.'), explanation: T('El objeto delante se retoma con un pronombre del mismo género.') },
    { kind: 'choose', prompt: T('En {ne ebbe compassione}, {ne} es:'), options: [T('de él'), T('no'), T('ni')], answer: 0, explanation: T('{avere compassione di} pide {di}, y {ne} sustituye a {di lui}.') },
    { kind: 'match', prompt: T('Une el passato remoto con el passato prossimo.'), pairs: [{ a: 'disse', b: 'ha detto' }, { a: 'vide', b: 'ha visto' }, { a: 'venne', b: 'è venuto' }, { a: 'corse', b: 'è corso' }], answer: [0, 1, 2, 3], explanation: T('El hecho es el mismo; cambia el tono, de narración a conversación.') },
  ],
};
