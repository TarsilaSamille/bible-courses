import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Órdenes, peticiones y prohibiciones'),
  subtitle: T('datanglah, tolong, jangan, janganlah'),
  section: T('El verbo'),
  bibleRef: ['LUK.2.10', 'MAT.11.28', 'MAT.7.7', 'ROM.12.2'],
  body: C(`Para mandar basta el verbo. Los verbos con {meN-} pierden el prefijo cuando tienen objeto: {membaca} pasa a {baca buku ini!} «¡lee este libro!». Los verbos con {ber-} quedan enteros: {berdoalah!} «¡ora!».

## Pedir con cortesía

{tolong} «por favor» pide ayuda: {tolong buka pintu} «abre la puerta, por favor». {silakan} invita: {silakan duduk} «siéntese, por favor». {mari} llama a hacer algo juntos: {mari kita berdoa} «oremos».

## Prohibir

{jangan} antes del verbo es «no hagas»: {jangan takut} «no temas». En tono solemne {-lah} se une a {jangan}, no al verbo: {janganlah gelisah}.

## tidak o jangan

{tidak} informa: {dia tidak takut} «él no tiene miedo». {jangan} manda: {jangan takut!} «¡no temas!».

## Debe

{hendaklah} es «que se haga, debe», común en las cartas del Nuevo Testamento.`),
  vocab: [
    V('jangan', 'jangan', 'no (prohibición)'),
    V('takut', 'takut', 'tener miedo'),
    V('tolong', 'tolong', 'por favor (ayuda)'),
    V('silakan', 'silakan', 'por favor (invitación)'),
    V('mari', 'mari', 'vamos'),
    V('buka', 'buka', 'abrir'),
    V('hendaklah', 'hendak', 'debe, que se haga'),
    V('mintalah', 'minta', '¡pedid!'),
    V('carilah', 'cari', '¡buscad!'),
  ],
  rules: [
    { n: '1', text: T('Orden: verbo simple, con o sin {-lah}.') },
    { n: '2', text: T('Prohibición: {jangan} + verbo; solemne, {janganlah} + verbo.') },
    { n: '3', text: T('{tolong} pide ayuda; {silakan} ofrece o invita.') },
  ],
  notes: [
    { label: T('Marilah'), text: T('{marilah} es el {mari} de la Biblia: «venid». Con {kita} detrás, es «hagamos».') },
  ],
  examples: [
    { text: 'Jangan takut', gloss: T('No temáis.') },
    { text: 'Marilah kepada-Ku', gloss: T('Venid a mí.') },
    { text: 'Janganlah kamu menjadi serupa dengan dunia ini', gloss: T('No os conforméis a este mundo.') },
    { text: 'Tolong buka pintu.', gloss: T('Abre la puerta, por favor.') },
  ],
  tables: [
    { caption: T('Mandar, pedir, prohibir'), head: [T('Función'), T('Palabra'), T('Ejemplo')], rows: [[T('orden'), '-lah', 'datanglah!'], [T('petición'), 'tolong', 'tolong baca ini'], [T('invitación'), 'silakan', 'silakan masuk'], [T('prohibición'), 'jangan', 'jangan pergi!']] },
  ],
  exercise: { kind: 'choose', prompt: T('«¡No tengas miedo!» es:'), options: [T('Tidak takut!'), T('Bukan takut!'), T('Jangan takut!')], answer: 2, explanation: T('Es una prohibición, y eso pide {jangan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Hazlo solemne: «___ gelisah» («no os turbéis»).'), answer: 'Janganlah', hint: T('La palabra que prohíbe, con la partícula solemne.'), explanation: T('{-lah} se une a la palabra que prohíbe, no al verbo.') },
    { kind: 'choose', prompt: T('Ofreces una silla. Dices:'), options: [T('Tolong duduk'), T('Jangan duduk'), T('Silakan duduk')], answer: 2, explanation: T('{silakan} invita. {tolong} parecería pedir un favor.') },
    { kind: 'match', prompt: T('Une la orden con su sentido.'), pairs: [{ a: 'Mintalah!', b: T('¡Pedid!') }, { a: 'Carilah!', b: T('¡Buscad!') }, { a: 'Pergilah!', b: T('¡Id!') }, { a: 'Datanglah!', b: T('¡Venid!') }], answer: [0, 1, 2, 3], explanation: T('Las dos primeras están en Mateo 7:7.') },
  ],
};
