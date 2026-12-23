import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('La voz pasiva'),
  subtitle: T('fue hecho, está escrito, se os dará'),
  section: T('Los verbos'),
  bibleRef: ['JHN.1.10', 'MAT.7.7', 'ROM.8.36'],
  body: C(`En la pasiva, el sujeto no actúa: recibe la acción. El español tiene tres maneras de decirlo.

## ser + participio

{El mundo fue hecho por él}. El participio concuerda con el sujeto: {las cosas fueron hechas}. Quien actúa va con {por} y se llama complemento agente.

## se + verbo

Es la forma más común en el uso diario, cuando no se dice quién actúa: {se abre la puerta}. El verbo concuerda con la cosa: {se venden casas}, en plural. Se llama pasiva refleja.

## estar + participio

Muestra el resultado, no la acción: {está escrito}. Compara {la puerta fue abierta}, es decir, alguien la abrió, con {la puerta está abierta}, es decir, así se encuentra.

## Cuando no se nombra a nadie

También se usa la tercera persona del plural: {llaman a la puerta}. Y {se} con el verbo en singular puede valer para la gente en general: {aquí se vive bien}.`),
  vocab: [
    V('abrir', 'abrir', 'separar lo que está cerrado'),
    V('cerrar', 'cerrar', 'lo contrario de abrir'),
    V('por', 'por', 'indica quién hace la acción o la causa'),
    V('cosa', 'cosa', 'objeto, asunto'),
    V('vender', 'vender', 'dar algo a cambio de dinero'),
    V('hallar', 'hallar', 'encontrar'),
    V('santificar', 'santificar', 'tratar como santo'),
    V('aquí', 'aquí', 'en este lugar'),
    V('nombre', 'nombre', 'palabra con que se llama a alguien'),
    V('llamado', 'llamar', 'nombrado; invitado'),
  ],
  rules: [
    { n: '1', text: T('{ser} + participio que concuerda + {por}.') },
    { n: '2', text: T('Con {se}, el verbo concuerda con la cosa: {se venden casas}.') },
    { n: '3', text: T('{estar} + participio: el resultado.') },
  ],
  notes: [
    { label: T('Dios sin ser nombrado'), text: T('En {se os dará}, de Mateo 7:7, no se dice quién da. El contexto, en el versículo 11, muestra que es el Padre.') },
  ],
  examples: [
    { text: 'el mundo por él fue hecho', gloss: T('Él hizo cuanto existe.') },
    { text: 'Pedid, y se os dará', gloss: T('Soliciten y recibirán.') },
    { text: 'Como está escrito', gloss: T('según dice el texto') },
  ],
  tables: [
    { caption: T('Tres maneras'), head: [T('Forma'), T('Ejemplo'), T('Qué muestra')], rows: [[T('ser + participio'), 'La carta fue escrita por Pablo', T('la acción y quién actúa')], [T('se + verbo'), 'Se escribió una carta', T('la acción, sin quien actúa')], [T('estar + participio'), 'La carta está escrita', T('el resultado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Las cosas fueron hecho por él'), T('Las cosas fue hechas por él'), T('Las cosas fueron hechas por él')], answer: 2, explanation: T('El verbo va en plural, y el participio concuerda: {cosas}, {hechas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Se ___ casas» ({vender}, presente).'), answer: 'venden', hint: T('El verbo mira a {casas}.'), explanation: T('Con {se}, la cosa vendida es el sujeto: {casas} es plural, y el verbo también.') },
    { kind: 'choose', prompt: T('{La puerta está cerrada} dice:'), options: [T('quién cerró la puerta'), T('que alguien va a cerrar la puerta'), T('en qué estado se encuentra la puerta')], answer: 2, explanation: T('{estar} + participio muestra el resultado. Para la acción se diría {fue cerrada}.') },
    { kind: 'match', prompt: T('Une el sujeto con el resto de la frase.'), pairs: [{ a: 'El libro', b: 'fue escrito' }, { a: 'La carta', b: 'fue escrita' }, { a: 'Los libros', b: 'fueron escritos' }, { a: 'Las cartas', b: 'fueron escritas' }], answer: [0, 1, 2, 3], explanation: T('Con {ser}, el participio sigue el género y el número del sujeto.') },
  ],
};
