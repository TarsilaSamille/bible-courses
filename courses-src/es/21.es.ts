import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Por y para'),
  subtitle: T('por nosotros, para todo el pueblo'),
  section: T('Las preposiciones'),
  bibleRef: ['ROM.5.8', 'LUK.2.10', 'JHN.14.6'],
  body: C(`Una idea ayuda a separarlas: {por} mira hacia atrás, a la causa o al camino; {para} mira hacia delante, a la meta.

## para

Finalidad: {vive para servir}. Destinatario: {el pan es para ti}. Plazo: {para mañana}. Opinión: {para mí, es verdad}.

## por

Causa: {por amor}. Medio y paso: {por el camino}. En favor de alguien: {orar por los enfermos}. Quien actúa en la pasiva: {hecho por él}. Cambio y precio: {ojo por ojo}.

## El tiempo

Las partes del día van con {por}: {por la mañana}, {por la noche}. En América se oye también «en la mañana».

## Sin contracción

Con el artículo se escriben dos palabras: {por el}, {por la}. En el habla rápida «para» se acorta, pero no en la escritura.

## Dos preguntas

{¿por qué?} pregunta la causa. {¿para qué?} pregunta la finalidad.`),
  vocab: [
    V('por', 'por', 'indica causa, medio o cambio'),
    V('para', 'para', 'indica finalidad o destino'),
    V('ojo', 'ojo', 'órgano de la vista'),
    V('pecador', 'pecador', 'el que peca'),
    V('causa', 'causa', 'motivo, razón'),
    V('precio', 'precio', 'valor en dinero'),
    V('ayudar', 'ayudar', 'prestar auxilio'),
    V('noticia', 'noticia', 'información sobre algo reciente'),
    V('salvador', 'salvador', 'el que salva'),
    V('pagar', 'pagar', 'dar el dinero que se debe'),
  ],
  rules: [
    { n: '1', text: T('{para}: meta, destinatario, plazo, opinión.') },
    { n: '2', text: T('{por}: causa, medio, paso, cambio, en favor de.') },
    { n: '3', text: T('{por qué} pregunta la causa; {para qué}, la finalidad.') },
  ],
  notes: [
    { label: T('Cuatro formas parecidas'), text: T('{¿por qué?} pregunta. {porque} responde. {el porqué} es un nombre y significa «el motivo». {por que} aparece poco, con el sentido de «por el cual».') },
  ],
  examples: [
    { text: 'Cristo murió por nosotros', gloss: T('Cristo dio la vida en nuestro favor.') },
    { text: 'nuevas de gran gozo, que será para todo el pueblo', gloss: T('una noticia que alegrará a la gente entera') },
    { text: 'nadie viene al Padre, sino por mí', gloss: T('Solo a través de mí se llega al Padre.') },
  ],
  tables: [
    { caption: T('por o para'), head: [T('Idea'), T('Palabra'), T('Ejemplo')], rows: [[T('causa'), 'por', 'por amor'], [T('paso'), 'por', 'por la puerta'], [T('en favor de'), 'por', 'orar por el pueblo'], [T('finalidad'), 'para', 'vive para servir'], [T('destinatario'), 'para', 'un libro para ti'], [T('plazo'), 'para', 'para mañana']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Este libro es para ti} muestra:'), options: [T('quién recibe el libro'), T('quién escribió el libro'), T('el precio del libro')], answer: 0, explanation: T('{para} señala al destinatario. El autor sería {escrito por ti}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {por} o {para}: «Come ___ vivir» (finalidad).'), answer: 'para', hint: T('Vivir es la meta.'), explanation: T('La meta de una acción se dice con {para} + infinitivo.') },
    { kind: 'choose', prompt: T('Completa: {El libro fue escrito ___ Pablo}. Pablo es el autor.'), options: [T('por'), T('para'), T('al')], answer: 0, explanation: T('En la pasiva, quien actúa va con {por}. {para Pablo} sería el destinatario.') },
    { kind: 'match', prompt: T('Une la expresión con la idea.'), pairs: [{ a: 'por amor', b: T('causa') }, { a: 'por la noche', b: T('parte del día') }, { a: 'para mañana', b: T('plazo') }, { a: 'para mí, es verdad', b: T('opinión') }], answer: [0, 1, 2, 3], explanation: T('{por} da el motivo y el momento del día; {para} da el límite y el punto de vista.') },
  ],
};
