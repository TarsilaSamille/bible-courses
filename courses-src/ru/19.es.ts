import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbos de movimiento'),
  subtitle: T('идти — ходить, нести — носить'),
  section: T('El verbo: presente y aspecto'),
  bibleRef: ['MAT.11.28', 'JHN.5.8', 'PSA.22.2'],
  body: C(`El ruso distingue ir a pie de ir en vehículo o montado. Y distingue también una sola ida de un ir y venir.

## Una dirección o muchas

{идти} es ir a pie en una dirección, en este momento: {я иду домой} «estoy yendo a casa». {ходить} es andar, ir y volver, ir con frecuencia: {я хожу в храм каждый день} «voy al templo todos los días». Los dos son imperfectivos.

El mismo contraste aparece en {ехать} y {ездить} «ir en vehículo», {нести} y {носить} «llevar en la mano», {вести} y {водить} «conducir».

## Con prefijo

Un prefijo dice hacia dónde: {при-} llegada, {у-} partida, {в-} o {во-} entrada, {вы-} salida. Con él, la familia de {идти} se vuelve perfectiva y la de {ходить} da el par imperfectivo: {прийти}, {приходить} «llegar, venir».

## El pasado

{идти} hace {шёл}, {шла}, {шло}, {шли}. Con prefijo: {он пришёл} «él vino», {она ушла} «ella se fue», {они вошли} «ellos entraron».`),
  vocab: [
    V('ходить', 'ходить', 'andar; ir y volver'),
    V('ехать', 'ехать', 'ir (en vehículo, montado)'),
    V('нести', 'нести', 'llevar en la mano'),
    V('вести', 'вести', 'conducir (en una dirección)'),
    V('водить', 'водить', 'conducir (habitualmente)'),
    V('прийти', 'прийти', 'venir, llegar'),
    V('войти', 'войти', 'entrar'),
    V('выйти', 'выйти', 'salir'),
    V('домой', 'домой', 'a casa'),
    V('постель', 'постель', 'lecho, cama'),
  ],
  rules: [
    { n: '1', text: T('{идти}: a pie, en una dirección. {ходить}: andar, ir y volver, ir con regularidad.') },
    { n: '2', text: T('Prefijo + {идти}: perfectivo, con dirección: {прийти}, {уйти}, {войти}, {выйти}.') },
    { n: '3', text: T('Pasado de {идти}: {шёл}, {шла}, {шло}, {шли}.') },
  ],
  notes: [
    { label: T('Entrar en'), text: T('{войти} pide {в} con acusativo, porque es movimiento: {войти в дом} «entrar en la casa». La preposición repite la idea del prefijo.') },
  ],
  examples: [
    { text: 'Придите ко Мне все', translit: 'Pridite ko Mne vse', gloss: T('Venid a mí todos.') },
    { text: 'встань, возьми постель твою и ходи', translit: 'vstan’, voz’mi postel’ tvoyu i khodi', gloss: T('Levántate, toma tu lecho y anda.') },
    { text: 'водит меня к водам тихим', translit: 'vodit menya k vodam tikhim', gloss: T('Me conduce a aguas tranquilas.') },
  ],
  tables: [
    { caption: T('Una dirección y muchas'), head: [T('Una dirección'), T('Muchas, hábito'), T('Sentido')], rows: [['идти', 'ходить', T('ir a pie')], ['ехать', 'ездить', T('ir en vehículo')], ['нести', 'носить', T('llevar en la mano')], ['вести', 'водить', T('conducir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Voy al templo todos los días (y vuelvo)»:'), options: [T('Я шёл в храм каждый день.'), T('Я хожу в храм каждый день.'), T('Я иду домой.')], answer: 1, explanation: T('El hábito de ir y volver pide {ходить}. {шёл} es pasado, y {домой} es «a casa».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {идти} en presente: «Они сейчас ___ домой» («Ellos están yendo a casa ahora»).'), answer: 'идут', hint: T('El final es el de {живут}.'), explanation: T('{идти} es de la primera conjugación: {они идут}.') },
    { kind: 'choose', prompt: T('¿Qué dice el prefijo en {он вышел}?'), options: [T('llegada'), T('salida'), T('entrada')], answer: 1, explanation: T('{вы-} es el movimiento de dentro hacia fuera; {при-} es llegada y {во-} entrada.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'идти', b: T('ir a pie') }, { a: 'ехать', b: T('ir en vehículo') }, { a: 'нести', b: T('llevar en la mano') }, { a: 'вести', b: T('conducir a alguien') }], answer: [0, 1, 2, 3], explanation: T('El ruso elige el verbo según la manera de moverse o de llevar.') },
  ],
};
