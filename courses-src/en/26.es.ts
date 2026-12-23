import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Verbos que se separan'),
  subtitle: T('turn off the light, turn it off'),
  section: T('El verbo'),
  bibleRef: ['JHN.11.39', 'JHN.2.19', 'JHN.10.18'],
  body: C(`Algunos pares de verbo + partícula dejan que el objeto entre en medio. Otros no.

## Los separables

Si el objeto es un nombre, hay dos órdenes: {turn off the light} o {turn the light off} «apagar la luz».

Si el objeto es un pronombre, va en medio: {turn it off} «apágala». El orden {turn off it} es incorrecto.

Así son {put on}, {take off}, {pick up}, {take away} «llevarse», {give back} «devolver», {throw away} «tirar», {write down} «anotar».

## Los que no se separan

En {look for}, {look after} y {get into}, la segunda palabra es preposición y el objeto va después de ella, aunque sea pronombre: {look after them} «cuídalos», {look for it}.

## Sin objeto

{get up}, {go on} y {sit down} no tienen objeto: {he sat down} «él se sentó».

## Tres palabras

{look forward to} «esperar con ilusión», {put up with} «soportar», {get along with} «llevarse bien con». El objeto va al final: {we put up with it}. En {look forward to}, el verbo siguiente va en {-ing}: {I look forward to seeing you}.`),
  vocab: [
    V('turn off', 'turn off', 'apagar'),
    V('turn on', 'turn on', 'encender'),
    V('take away', 'take away', 'llevarse, quitar'),
    V('pick up', 'pick up', 'recoger'),
    V('give back', 'give back', 'devolver'),
    V('throw away', 'throw away', 'tirar'),
    V('write down', 'write down', 'anotar'),
    V('raise up', 'raise up', 'levantar'),
    V('look forward to', 'look forward to', 'esperar con ilusión'),
    V('stone', 'stone', 'piedra'),
  ],
  rules: [
    { n: '1', text: T('Nombre: antes o después de la partícula. Pronombre: en medio.') },
    { n: '2', text: T('{look for} y {look after} no se separan: {look after them}.') },
    { n: '3', text: T('Tres palabras: el objeto va al final.') },
  ],
  notes: [
    { label: T('También en la KJV'), text: T('En Juan 2:19 leemos {I will raise it up}: el pronombre {it} está en medio, como hoy. En Juan 11:39, {Take ye away the stone}, el nombre va después de la partícula, y {ye} es el sujeto de la orden.') },
  ],
  examples: [
    { text: 'Take ye away the stone', gloss: T('Quitad la piedra.') },
    { text: 'Destroy this temple, and in three days I will raise it up', gloss: T('Destruid este templo, y en tres días lo levantaré.') },
    { text: 'but I lay it down of myself', gloss: T('Sino que yo la doy por mí mismo.') },
    { text: 'Your coat is on the floor; pick it up.', gloss: T('Tu abrigo está en el suelo; recógelo.') },
  ],
  tables: [
    { caption: T('Dónde va el objeto'), head: [T('Tipo'), T('Con nombre'), T('Con pronombre')], rows: [[T('separable'), 'turn off the light, turn the light off', 'turn it off'], [T('no separable'), 'look after the children', 'look after them'], [T('tres palabras'), 'put up with the noise', 'put up with it']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Apágala» (la luz) es:'), options: [T('Turn off it.'), T('Turn off the it.'), T('Turn it off.')], answer: 2, explanation: T('El pronombre queda entre el verbo y la partícula.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Take your coat ___» («Quítate el abrigo»; contrario de {put on}).'), answer: 'off', hint: T('La partícula que indica retirar.'), explanation: T('{take off} es separable, y el nombre {coat} puede ir en medio.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('She looks them after.'), T('She looks after to them.'), T('She looks after them.')], answer: 2, explanation: T('En {look after} el objeto va después de la preposición.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'give back', b: T('devolver') }, { a: 'write down', b: T('anotar') }, { a: 'throw away', b: T('tirar') }, { a: 'put up with', b: T('soportar') }], answer: [0, 1, 2, 3], explanation: T('El sentido viene del conjunto, no de cada palabra.') },
  ],
};
