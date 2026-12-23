import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Los pronombres relativos'),
  subtitle: T('el que cree, lo que dice, donde están'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.8.12', 'GEN.22.2', 'MAT.18.20', 'JHN.1.6'],
  body: C(`El relativo une dos oraciones y retoma un nombre ya dicho: {el hombre que habla}.

## que

Es el más común, para personas y cosas: {la luz que alumbra}.

## el que, lo que

{el que}, {la que}, {los que}, {las que} equivalen a «aquel que», «aquella que» y sus plurales: {el que cree}. {lo que} se refiere a una idea entera: {lo que dices}.

## quien

Solo para personas: {quien}, {quienes}. Aparece tras preposición o tras coma: {Isaac, a quien amas}. Solo, equivale a «el que»: {quien busca, halla}. Justo detrás del nombre se usa {que}: {el hombre que vino}.

## Con preposición

El artículo entra en medio: {la casa en la que vivo}, {el camino por el que vino}. {el cual}, {la cual} es más formal, y concuerda con el nombre.

## donde y cuyo

{donde} vale para el lugar. {cuyo} indica posesión y concuerda con la cosa poseída, no con el dueño: {el rey cuya casa cayó}. En el habla se evita a menudo con «que su», pero la forma cuidada es {cuyo}.`),
  vocab: [
    V('que', 'que', 'une una oración con un nombre'),
    V('quien', 'quien', 'la persona que'),
    V('lo que', 'lo que', 'aquello que'),
    V('donde', 'donde', 'en el lugar en que'),
    V('cuyo', 'cuyo', 'del cual, de quien'),
    V('el cual', 'cual', 'que, en estilo formal'),
    V('tres', 'tres', 'dos más uno'),
    V('caer', 'caer', 'ir hacia abajo por su peso'),
    V('enviar', 'enviar', 'hacer que alguien o algo vaya'),
    V('medio', 'medio', 'centro; mitad'),
  ],
  rules: [
    { n: '1', text: T('{que} sirve para personas y cosas.') },
    { n: '2', text: T('Preposición + {el que}, {la que} o, con personas, {quien}.') },
    { n: '3', text: T('{cuyo} concuerda con lo que sigue: {cuya casa}.') },
  ],
  notes: [
    { label: T('La tilde separa'), text: T('Sin tilde, {que}, {quien}, {donde} unen oraciones. Con tilde, {qué}, {quién}, {dónde} preguntan.') },
  ],
  examples: [
    { text: 'el que me sigue, no andará en tinieblas', gloss: T('Quien va tras de mí tendrá claridad.') },
    { text: 'Isaac, a quien amas', gloss: T('Isaac, tan querido para ti') },
    { text: 'Porque donde están dos o tres congregados en mi nombre', gloss: T('Pues si unos pocos se reúnen por mí') },
  ],
  tables: [
    { caption: T('Los relativos'), head: [T('Relativo'), T('Para'), T('Ejemplo')], rows: [['que', T('personas y cosas'), 'el libro que leo'], ['quien', T('personas'), 'el amigo con quien hablo'], ['lo que', T('ideas'), 'lo que dices'], ['donde', T('lugar'), 'la casa donde vivo'], ['cuyo', T('posesión'), 'el hombre cuyo hijo vino']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: {La mujer ___ canta es mi hermana}.'), options: [T('quien'), T('que'), T('cuya')], answer: 1, explanation: T('Sin preposición ni coma se usa {que}, también para personas.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «el rey ___ hija canta» (la hija es del rey).'), answer: 'cuya', hint: T('Concuerda con {hija}.'), explanation: T('El relativo de posesión concuerda con lo poseído: {hija} es femenino singular.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('la casa la que vivo en'), T('la casa en la que vivo'), T('la casa en quien vivo')], answer: 1, explanation: T('La preposición va delante del relativo, y {quien} es solo para personas.') },
    { kind: 'match', prompt: T('Une el nombre con su continuación.'), pairs: [{ a: 'el amigo', b: 'con quien hablo' }, { a: 'la ciudad', b: 'donde vivo' }, { a: 'los libros', b: 'que leo' }], answer: [0, 1, 2], explanation: T('{quien} pide una persona, {donde} un lugar, y los libros se leen.') },
  ],
};
