import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Preposiciones'),
  subtitle: T('di, ke, dari, pada, kepada, untuk, dengan'),
  section: T('La frase'),
  bibleRef: ['PSA.23.2', 'MAT.28.19', 'JHN.14.6'],
  body: C(`Tres preposiciones se ocupan del lugar: {di} «en», {ke} «a», {dari} «de, desde». {di rumah} «en casa», {ke rumah} «a casa», {dari rumah} «de casa».

## Con personas y con tiempo

Para personas, {ke} pasa a {kepada}: {kepada Allah} «a Dios». Para tiempo e ideas se usa {pada}: {pada hari ini} «en este día».

## Para, con, por

{untuk} «para (finalidad)», {bagi} «para, en favor de», {dengan} «con», {tanpa} «sin», {oleh} «por», {tentang} «sobre (tema)».

## Dentro, encima, entre

Se une {di}, {ke} o {dari} a una palabra de posición: {di dalam} «dentro de», {di atas} «encima de», {di bawah} «debajo de», {di antara} «entre», {di depan} «delante de». {ke dalam} es «hacia dentro», {dari atas} es «desde arriba».

Todas se escriben separadas del nombre.`),
  vocab: [
    V('ke', 'ke', 'a (lugar)'),
    V('dari', 'dari', 'de, desde'),
    V('kepada', 'kepada', 'a (persona)'),
    V('untuk', 'untuk', 'para (finalidad)'),
    V('bagi', 'bagi', 'para, en favor de'),
    V('tanpa', 'tanpa', 'sin'),
    V('tentang', 'tentang', 'sobre (tema)'),
    V('dalam', 'dalam', 'dentro, en'),
    V('atas', 'atas', 'arriba'),
    V('antara', 'antara', 'entre'),
    V('bawah', 'bawah', 'abajo'),
  ],
  rules: [
    { n: '1', text: T('Lugar: {di} quieto, {ke} yendo, {dari} viniendo.') },
    { n: '2', text: T('Persona: {kepada}, no {ke}.') },
    { n: '3', text: T('La preposición va separada; el prefijo {di-} va unido.') },
  ],
  notes: [
    { label: T('Daripada'), text: T('{daripada} junta {dari} y {pada} y hoy sirve para comparar: «que». Para origen, usa {dari}.') },
  ],
  examples: [
    { text: 'Ia membimbing aku ke air yang tenang', gloss: T('Me conduce a aguas tranquilas.') },
    { text: 'baptislah mereka dalam nama Bapa dan Anak dan Roh Kudus', gloss: T('Bautizadlos en el nombre del Padre, del Hijo y del Espíritu Santo.') },
    { text: 'Buku itu di atas meja.', gloss: T('El libro está encima de la mesa.') },
  ],
  tables: [
    { caption: T('Lugar en tres direcciones'), head: [T('Posición'), T('Dónde'), T('Adónde'), T('De dónde')], rows: [[T('casa'), 'di rumah', 'ke rumah', 'dari rumah'], [T('dentro'), 'di dalam', 'ke dalam', 'dari dalam'], [T('arriba'), 'di atas', 'ke atas', 'dari atas']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Orar a Dios» es:'), options: [T('berdoa ke Allah'), T('berdoa kepada Allah'), T('berdoa di Allah')], answer: 1, explanation: T('Dios es persona, y con personas {ke} pasa a {kepada}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Yesus pergi ___ Yerusalem» («Jesús fue a Jerusalén»).'), answer: 'ke', hint: T('Lugar, con movimiento.'), explanation: T('{ke} marca el destino cuando es un lugar.') },
    { kind: 'choose', prompt: T('¿Cuál está bien escrito?'), options: [T('dirumah'), T('di rumah'), T('di-rumah')], answer: 1, explanation: T('El {di} de lugar va separado. Solo el prefijo de la pasiva se une.') },
    { kind: 'match', prompt: T('Une la preposición con su sentido.'), pairs: [{ a: 'tanpa', b: T('sin') }, { a: 'tentang', b: T('sobre (tema)') }, { a: 'di antara', b: T('entre') }, { a: 'di bawah', b: T('debajo de') }], answer: [0, 1, 2, 3], explanation: T('Las dos últimas son {di} más una palabra de posición.') },
  ],
};
