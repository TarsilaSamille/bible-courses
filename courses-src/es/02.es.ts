import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('La sílaba fuerte y la tilde'),
  subtitle: T('camino, verdad, corazón, lámpara'),
  section: T('Sonidos y acentos'),
  bibleRef: ['PSA.119.105', 'JHN.14.6'],
  body: C(`Toda palabra tiene una sílaba más fuerte. Dos reglas dicen cuál es, y el acento escrito marca las palabras que se apartan de ellas.

## Regla 1

La palabra terminada en vocal, {n} o {s} lleva la fuerza en la penúltima sílaba: {camino}, {joven}, {lunes}. Se llama llana o grave.

## Regla 2

La palabra terminada en otra consonante lleva la fuerza en la última: {verdad}, {amor}, {cantar}. Se llama aguda.

## Si se aparta, lleva tilde

{corazón} termina en {n}, pero la fuerza está en la última. {árbol} termina en {l}, pero la fuerza está en la penúltima. Si la fuerza cae en la antepenúltima, la palabra es esdrújula y hay acento en todos los casos: {lámpara}, {espíritu}.

## Un solo acento

El español usa un único signo para la fuerza, la {tilde}, que sube hacia la derecha.

## Vocales separadas

Una {i} o una {u} fuerte al lado de {a}, {e}, {o} lleva acento: {día}, {María}. El acento muestra que son dos sílabas.

## Palabras gemelas

A veces el acento solo distingue el sentido: {tú} es la persona y {tu} indica posesión; {él} es la persona y {el} es el artículo; {sí} afirma y {si} pone una condición.`),
  vocab: [
    V('camino', 'camino', 'vía, senda'),
    V('verdad', 'verdad', 'lo que es cierto'),
    V('árbol', 'árbol', 'planta alta con tronco'),
    V('lámpara', 'lámpara', 'objeto que da luz'),
    V('espíritu', 'espíritu', 'ser sin cuerpo; aliento interior'),
    V('día', 'día', 'tiempo entre dos noches; veinticuatro horas'),
    V('amor', 'amor', 'cariño profundo'),
    V('joven', 'joven', 'de poca edad'),
    V('ángel', 'ángel', 'mensajero de Dios'),
    V('cantar', 'cantar', 'hacer música con la voz'),
  ],
  rules: [
    { n: '1', text: T('Final en vocal, {n} o {s}: fuerza en la penúltima. Otra consonante: fuerza en la última.') },
    { n: '2', text: T('La palabra que se aparta de la regla lleva tilde: {corazón}, {árbol}.') },
    { n: '3', text: T('Fuerza en la antepenúltima: hay tilde, como en {lámpara}.') },
  ],
  notes: [
    { label: T('Signos de apertura'), text: T('Las preguntas y las exclamaciones llevan un signo también al principio: {¿Crees esto?}. No es un acento, solo avisa de la entonación.') },
  ],
  examples: [
    { text: 'Lámpara es a mis pies tu palabra', gloss: T('Lo que dices alumbra mis pasos.') },
    { text: 'Yo soy el camino, y la verdad, y la vida', gloss: T('Por mí se llega, y en mí están lo cierto y la vida.') },
    { text: 'María es joven.', gloss: T('María tiene pocos años.') },
  ],
  tables: [
    { caption: T('Dónde está la fuerza'), head: [T('Sílaba fuerte'), T('Sin tilde'), T('Con tilde')], rows: [[T('última'), 'verdad, cantar', 'corazón'], [T('penúltima'), 'camino, joven', 'árbol, ángel'], [T('antepenúltima'), T('no hay'), 'lámpara, espíritu']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué palabra lleva la fuerza en la última sílaba?'), options: [T('camino'), T('ángel'), T('verdad')], answer: 2, explanation: T('{verdad} termina en {d} y no lleva tilde, así que la fuerza queda al final.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «___ eres mi Dios» (pronombre, segunda persona del singular).'), answer: 'tú', hint: T('Es la persona con quien se habla, no la posesión.'), explanation: T('Con tilde, {tú} es el pronombre. Sin tilde, {tu} indica posesión: {tu palabra}.') },
    { kind: 'choose', prompt: T('¿Por qué lleva tilde {árbol}?'), options: [T('Termina en vocal'), T('La fuerza está en la última'), T('Termina en {l} y la fuerza está en la penúltima')], answer: 2, explanation: T('Al terminar en {l}, la regla pediría la fuerza en la última. La tilde avisa que está antes.') },
    { kind: 'match', prompt: T('Une la palabra con el motivo de la tilde.'), pairs: [{ a: 'corazón', b: T('fuerza en la última, termina en n') }, { a: 'ángel', b: T('fuerza en la penúltima, termina en l') }, { a: 'lámpara', b: T('fuerza en la antepenúltima') }, { a: 'día', b: T('dos vocales que se separan') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras se apartan de la regla o llevan la fuerza lejos del final. {día} separa {i} de {a}.') },
  ],
};
