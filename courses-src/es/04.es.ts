import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('El artículo indefinido'),
  subtitle: T('un pastor, una mujer, unos pescadores'),
  section: T('El artículo'),
  bibleRef: ['JHN.4.7', 'JHN.3.1', 'MRK.4.36'],
  body: C(`El artículo indefinido presenta algo por primera vez. Las formas son {un}, {una}, {unos}, {unas}.

## un y uno

Ante un nombre masculino se escribe {un}: {un hombre}. {uno}, con {-o}, va solo o sirve para contar: {uno de los doce}.

## El femenino

{una mujer}, {una casa}. Ante {a} fuerte, lo más usado es {un}: {un alma}. El nombre sigue siendo femenino.

## El plural

{unos} y {unas} equivalen a «algunos» y «algunas»: {unos pastores}. Ante un número indican una cantidad aproximada: {unos veinte hombres} son más o menos veinte.

## Cuando desaparece

Ante {otro}, {medio}, {cien} y {mil} no se pone {un}: {otro día}, {medio pan}. Tampoco se pone con la profesión sola: {Pedro es pescador}. Con un adjetivo que valora, vuelve: {es un buen pastor}.`),
  vocab: [
    V('pastor', 'pastor', 'el que cuida el rebaño'),
    V('mujer', 'mujer', 'persona adulta de sexo femenino'),
    V('pescador', 'pescador', 'el que pesca'),
    V('barca', 'barca', 'embarcación pequeña'),
    V('otro', 'otro', 'distinto, diferente'),
    V('medio', 'medio', 'la mitad de algo'),
    V('uno', 'uno', 'el primer número'),
    V('doce', 'doce', 'diez más dos'),
    V('veinte', 'veinte', 'dos veces diez'),
    V('cien', 'cien', 'diez veces diez'),
  ],
  rules: [
    { n: '1', text: T('{un} ante el nombre; {uno} solo.') },
    { n: '2', text: T('Sin {un} ante {otro}, {medio}, {cien}, {mil}.') },
    { n: '3', text: T('{unos} + número significa «más o menos».') },
  ],
  notes: [
    { label: T('Un error frecuente'), text: T('Por influencia de otras lenguas se oye a veces el artículo indefinido antes de {otro}. Lo correcto es {otro hombre}, sin él.') },
  ],
  examples: [
    { text: 'Vino una mujer de Samaria a sacar agua', gloss: T('Una samaritana llegó por agua.') },
    { text: 'Había un hombre de los fariseos', gloss: T('Existía cierto fariseo.') },
    { text: 'y había también con él otras barcas', gloss: T('Y lo acompañaban más embarcaciones.') },
  ],
  tables: [
    { caption: T('El artículo indefinido'), head: [T('Género'), 'Singular', 'Plural'], rows: [[T('masculino'), 'un pastor', 'unos pastores'], [T('femenino'), 'una mujer', 'unas mujeres']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma es correcta?'), options: [T('un otro día'), T('otro día'), T('uno otro día')], answer: 1, explanation: T('{otro} no admite {un} delante.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el artículo indefinido: «Vino ___ mujer».'), answer: 'una', hint: T('Femenino singular.'), explanation: T('{mujer} es femenino singular, por eso {una}.') },
    { kind: 'choose', prompt: T('{unos veinte hombres} quiere decir:'), options: [T('exactamente veinte hombres'), T('más o menos veinte hombres'), T('veinte veces un hombre')], answer: 1, explanation: T('Ante un número, {unos} indica cantidad aproximada.') },
    { kind: 'match', prompt: T('Une el artículo con el nombre.'), pairs: [{ a: 'un', b: 'pastor' }, { a: 'una', b: 'barca' }, { a: 'unos', b: 'pescadores' }, { a: 'unas', b: 'mujeres' }], answer: [0, 1, 2, 3], explanation: T('El artículo sigue el género y el número del nombre.') },
  ],
};
