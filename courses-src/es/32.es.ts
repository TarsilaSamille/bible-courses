import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('La oración principal'),
  subtitle: T('Dijo Dios; no vino, sino que; me gusta'),
  section: T('Los números y la oración'),
  bibleRef: ['JHN.3.3', 'MRK.10.45', '1JN.4.8'],
  body: C(`La oración simple tiene un verbo conjugado y, muchas veces, un sujeto, que es de quien se habla.

## El orden

Lo más común es sujeto, verbo, complemento: {Dios ama al mundo}. Pero el sujeto puede ir detrás del verbo, sobre todo con {venir}, {llegar} y al introducir lo que alguien dice en un relato: {Vino una mujer}, {Dijo Dios}. El verbo concuerda con él del mismo modo.

## Sin sujeto a la vista

El final del verbo basta: {creo}. {hay} y los verbos del tiempo atmosférico no tienen sujeto: {hay luz}, {llueve}.

## Preguntar

Las palabras pueden ser las mismas: {¿Viene Pedro?}, {¿Pedro viene?}. El signo {¿} avisa que es pregunta.

## pero y sino

{pero} añade un contraste: {es pobre, pero alegre}. {sino} corrige lo que se negó: {no es pobre, sino rico}. Ante verbo conjugado, {sino que}: {no duerme, sino que ora}. No se confunde con «si no», que pone una condición.

## Gustar

En {me gusta el pan}, el sujeto es {el pan}: es lo que agrada. Por eso el verbo concuerda con la cosa: {me gustan los libros}.`),
  vocab: [
    V('pero', 'pero', 'palabra que opone dos ideas'),
    V('sino', 'sino', 'palabra que corrige lo negado'),
    V('gustar', 'gustar', 'resultar agradable'),
    V('rico', 'rico', 'que tiene mucho dinero'),
    V('solo', 'solo', 'sin compañía; únicamente'),
    V('también', 'también', 'igualmente'),
    V('llover', 'llover', 'caer agua de las nubes'),
    V('nacer', 'nacer', 'venir al mundo'),
    V('rescate', 'rescate', 'precio que se paga por liberar a alguien'),
    V('o', 'o', 'palabra que da a elegir'),
  ],
  rules: [
    { n: '1', text: T('El verbo concuerda con el sujeto, vaya delante o detrás.') },
    { n: '2', text: T('{no} … {sino}: corrige. {pero}: contrasta.') },
    { n: '3', text: T('{me gusta} + singular; {me gustan} + plural.') },
  ],
  notes: [
    { label: T('y y o cambian'), text: T('Ante el sonido «i», {y} pasa a {e}: {padre e hijo}. Ante el sonido «o», {o} pasa a {u}: {siete u ocho}.') },
  ],
  examples: [
    { text: 'Respondió Jesús y le dijo', gloss: T('Jesús le contestó así.') },
    { text: 'no vino para ser servido, sino para servir', gloss: T('Su propósito fue ayudar, no recibir ayuda.') },
    { text: 'porque Dios es amor', gloss: T('Pues amar es lo propio de Dios.') },
  ],
  tables: [
    { caption: T('pero o sino'), head: [T('Forma'), T('Qué hace'), T('Ejemplo')], rows: [['pero', T('suma un contraste'), 'Es joven, pero fuerte'], ['sino', T('cambia una idea por otra'), 'No es joven, sino viejo'], ['sino que', T('lo mismo, con verbo'), 'No canta, sino que llora']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: {No es lunes, ___ martes}.'), options: [T('pero'), T('y'), T('sino')], answer: 2, explanation: T('Se niega un día y se pone el correcto en su lugar: es la función de {sino}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {gustar}, presente: «Me ___ los libros».'), answer: 'gustan', hint: T('El sujeto va detrás.'), explanation: T('Lo que agrada es el sujeto, y {los libros} es plural.') },
    { kind: 'choose', prompt: T('En {Vino una mujer de Samaria}, ¿cuál es el sujeto?'), options: [T('no hay sujeto'), T('Samaria'), T('una mujer de Samaria')], answer: 2, explanation: T('El sujeto es quien vino, aunque aparezca detrás del verbo.') },
    { kind: 'match', prompt: T('Une el verbo con su sujeto.'), pairs: [{ a: 'Vino', b: 'una mujer' }, { a: 'Vinieron', b: 'dos mujeres' }, { a: 'Vine', b: 'yo' }, { a: 'Vinimos', b: 'nosotros' }], answer: [0, 1, 2, 3], explanation: T('El verbo concuerda con el sujeto también cuando va delante.') },
  ],
};
