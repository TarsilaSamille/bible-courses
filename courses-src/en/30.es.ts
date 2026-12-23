import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('El orden de la oración'),
  subtitle: T('God so loved the world; give us bread; there was light'),
  section: T('La oración'),
  bibleRef: ['JHN.3.16', 'GEN.1.3', 'JHN.14.27'],
  body: C(`El inglés marca quién hace qué por el orden, no por terminaciones.

## Sujeto, verbo, objeto

{The father saw the son} y {the son saw the father} tienen las mismas palabras y sentidos opuestos. Por eso el orden es firme.

## El resto de la frase

Lugar y tiempo van al final, en general en ese orden: {he taught the people there every day}. El adjetivo va antes del nombre y no tiene plural: {the good shepherds} «los buenos pastores».

## Dos objetos

Con {give}, {tell}, {show} y {send} hay dos órdenes: {give him bread} o {give bread to him} «darle pan».

## Sujeto obligatorio

Sin otro sujeto, entra {it}: {it is late} «es tarde», {it rained} «llovió». «Hay» es {there is} o {there are}, según el nombre que sigue: {there is a lad here}, {there are two men}. En pasado, {there was} y {there were}.

## Inversión

En el inglés de hoy, el auxiliar pasa al frente en preguntas y después de un negativo que abre la frase: {Never have I seen this} «nunca he visto esto». La KJV invierte más: {then spake Jesus}, {In him was life}. Busca el verbo y pregunta quién actúa.`),
  vocab: [
    V('world', 'world', 'mundo'),
    V('father', 'father', 'padre'),
    V('son', 'son', 'hijo'),
    V('show', 'show', 'mostrar'),
    V('send', 'send', 'enviar'),
    V('lad', 'lad', 'muchacho'),
    V('good', 'good', 'bueno'),
    V('peace', 'peace', 'paz'),
    V('there', 'there', 'allí; en {there is}, «hay»'),
    V('leave', 'leave', 'dejar'),
  ],
  rules: [
    { n: '1', text: T('Sujeto + verbo + objeto + lugar + tiempo.') },
    { n: '2', text: T('Adjetivo antes del nombre, sin plural: {good men}.') },
    { n: '3', text: T('«Hay»: {there is} + singular, {there are} + plural.') },
  ],
  notes: [
    { label: T('have no es «hay»'), text: T('{have} pide un dueño: {the house has two doors} «la casa tiene dos puertas». Para decir que algo existe se usa {there}: {there are two doors} «hay dos puertas».') },
  ],
  examples: [
    { text: 'For God so loved the world, that he gave his only begotten Son', gloss: T('Porque de tal manera amó Dios al mundo, que dio a su Hijo unigénito.') },
    { text: 'And God said, Let there be light: and there was light', gloss: T('Y dijo Dios: haya luz. Y hubo luz.') },
    { text: 'Peace I leave with you, my peace I give unto you', gloss: T('La paz os dejo, mi paz os doy.') },
    { text: 'She sent them a letter yesterday.', gloss: T('Ella les envió una carta ayer.') },
  ],
  tables: [
    { caption: T('La frase en orden'), head: [T('Sujeto'), T('Verbo'), T('Objeto'), T('Lugar'), T('Tiempo')], rows: [['he', 'taught', 'the people', 'there', 'every day'], ['they', 'took', 'the bread', 'home', 'yesterday'], ['we', 'will read', 'the Psalm', 'in church', 'on Sunday']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase está en el orden correcto?'), options: [T('She read the letter at home yesterday.'), T('She read at home yesterday the letter.'), T('Read she the letter yesterday at home.')], answer: 0, explanation: T('El objeto queda junto al verbo; lugar y tiempo van al final.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «There ___ two men at the door» («Hay dos hombres a la puerta», ahora).'), answer: 'are', hint: T('{be} en presente; mira el número del nombre.'), explanation: T('El verbo concuerda con {two men}, que es plural.') },
    { kind: 'choose', prompt: T('En {Peace I leave with you}, el sujeto es:'), options: [T('I'), T('peace'), T('you')], answer: 0, explanation: T('{Peace} es el objeto, puesto al frente para destacarlo. En el orden común: {I leave peace with you}.') },
    { kind: 'match', prompt: T('Une dos frases con el mismo sentido.'), pairs: [{ a: 'Give him bread.', b: 'Give bread to him.' }, { a: 'Tell us the truth.', b: 'Tell the truth to us.' }, { a: 'Send me a letter.', b: 'Send a letter to me.' }], answer: [0, 1, 2], explanation: T('La persona puede ir justo después del verbo, sin {to}, o al final, con {to}.') },
  ],
};
