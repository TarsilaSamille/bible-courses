import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Lectura: el Padrenuestro y el Salmo 22'),
  subtitle: T('Pai nosso, que estás nos céus'),
  section: T('Lectura'),
  bibleRef: ['MAT.6.9-13', 'PSA.22.1-2'],
  body: C(`Las dos oraciones hablan a Dios con {tu}. Por eso aparecen {estás}, {teu} «tuyo, tu», {tua} «tuya, tu».

## El comienzo

{Pai nosso} «Padre nuestro»: el posesivo va después del nombre, con tono solemne. Lo común es {nosso Pai}. {que estás nos céus} concuerda con {tu}.

## Tres peticiones en forma de deseo

{santificado seja o teu nome} «santificado sea tu nombre», {Venha o teu Reino} «venga tu reino», {Seja feita a tua vontade} «hágase tu voluntad». {seja} y {venha} son de {ser} y {vir} en subjuntivo, el modo del deseo. El sujeto va al final de cada frase. {feita} es femenino por {vontade}, y {santificado} es masculino por {nome}.

## Tres peticiones directas

{dá-nos} «danos», {Perdoa-nos} «perdónanos», {livra-nos} «líbranos»: orden o petición a {tu}, con {nos} unido al verbo por un guion. En la petición negativa cambia la forma: {não nos induzas} «no nos lleves». Y {nós perdoamos} es un presente común.

## El Salmo 22

{por que me desamparaste?} «¿por qué me abandonaste?»: {-aste} es el {tu} del perfecto. En la pregunta, {por que} son dos palabras, sin acento, en Brasil y en esta Almeida; Portugal escribe {porque}. En la respuesta, {porque} es una sola. Después viene el presente del sufrimiento: {eu clamo}, {tu não me ouves}.`),
  vocab: [
    V('nome', 'nome', 'nombre'),
    V('reino', 'reino', 'reino'),
    V('vontade', 'vontade', 'voluntad'),
    V('pão', 'pão', 'pan'),
    V('hoje', 'hoje', 'hoy'),
    V('perdoar', 'perdoar', 'perdonar'),
    V('dívidas', 'dívida', 'deudas'),
    V('livrar', 'livrar', 'librar'),
    V('mal', 'mal', 'mal'),
    V('desamparaste', 'desamparar', 'desamparaste'),
  ],
  rules: [
    { n: '1', text: T('{seja}, {venha} al comienzo de la frase expresan deseo.') },
    { n: '2', text: T('El participio concuerda con el nombre: {santificado} … {nome}, {feita} … {vontade}.') },
    { n: '3', text: T('Pregunta: {por que}. Respuesta: {porque}.') },
  ],
  notes: [
    { label: T('El final de la oración'), text: T('En {teu é o Reino}, {teu} va primero para destacar: «tuyo es el Reino».') },
  ],
  examples: [
    { text: 'Venha o teu Reino. Seja feita a tua vontade', gloss: T('Venga tu Reino; hágase tu voluntad.') },
    { text: 'O pão nosso de cada dia dá-nos hoje.', gloss: T('Danos hoy nuestro pan de cada día.') },
    { text: 'assim como nós perdoamos aos nossos devedores', gloss: T('Así como nosotros perdonamos a nuestros deudores.') },
    { text: 'Deus meu, Deus meu, por que me desamparaste?', gloss: T('Dios mío, Dios mío, ¿por qué me desamparaste?') },
  ],
  tables: [
    { caption: T('Las formas del Padrenuestro'), head: [T('Forma'), T('Infinitivo'), T('Función')], rows: [['seja', 'ser', T('deseo')], ['venha', 'vir', T('deseo')], ['dá', 'dar', T('petición a {tu}')], ['perdoa', 'perdoar', T('petición a {tu}')], ['não induzas', 'induzir', T('petición negativa')], ['perdoamos', 'perdoar', T('presente, «nosotros»')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {feita} es femenino en {Seja feita a tua vontade}?'), options: [T('porque vontade es femenino'), T('porque quien ora es mujer'), T('porque seja es femenino')], answer: 0, explanation: T('El participio concuerda con el sujeto, {a tua vontade}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con un deseo: «Que ___ o teu Reino!» (vir).'), answer: 'venha', hint: T('Es el subjuntivo del verbo, como en la oración.'), explanation: T('El deseo pide subjuntivo: {vir} hace {venha}.') },
    { kind: 'choose', prompt: T('¿Qué frase es un presente común, sin petición?'), options: [T('nós perdoamos'), T('perdoa-nos'), T('livra-nos do mal')], answer: 0, explanation: T('{nós perdoamos} cuenta lo que hacemos. Las otras dos piden algo a Dios.') },
    { kind: 'match', prompt: T('Une el comienzo con el final de cada petición.'), pairs: [{ a: 'Santificado seja', b: 'o teu nome' }, { a: 'Seja feita', b: 'a tua vontade' }, { a: 'livra-nos', b: 'do mal' }, { a: 'dá-nos hoje', b: 'o pão' }], answer: [0, 1, 2, 3], explanation: T('{santificado} es masculino como {nome}; {feita} es femenino como {vontade}.') },
  ],
};
