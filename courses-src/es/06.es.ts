import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('El plural de los nombres'),
  subtitle: T('libros, verdades, luces, corazones'),
  section: T('El nombre'),
  bibleRef: ['ROM.8.38', 'JHN.1.5'],
  body: C(`El plural del español termina en {-s}. Lo que cambia es si entra una {e} antes.

## Tras vocal: -s

{libro}, {libros}; {casa}, {casas}; {hombre}, {hombres}.

## Tras consonante: -es

{verdad}, {verdades}; {flor}, {flores}; {rey}, {reyes}. El final {-ción} hace {-ciones}: {oración}, {oraciones}. Del mismo modo, {animal} hace {animales}.

## La z pasa a c

{luz}, {luces}; {voz}, {voces}; {vez}, {veces}. El sonido no cambia, solo la letra.

## Los que no cambian

Los que terminan en {-s} sin fuerza en la última sílaba quedan iguales: {el lunes}, {los lunes}; {la crisis}, {las crisis}. El artículo muestra el número.

## La tilde sigue la regla

La sílaba fuerte es la misma, y la tilde desaparece o aparece: {corazón}, {corazones}; {joven}, {jóvenes}.

## Hombres y mujeres juntos

El masculino plural sirve para el grupo mixto: {los hijos} puede incluir a las hijas, y {los padres} suele ser el padre y la madre.`),
  vocab: [
    V('flor', 'flor', 'parte de la planta con pétalos'),
    V('voz', 'voz', 'sonido que sale de la boca al hablar'),
    V('vez', 'vez', 'ocasión'),
    V('lunes', 'lunes', 'día que sigue al domingo'),
    V('animal', 'animal', 'ser vivo que siente y se mueve'),
    V('padres', 'padre', 'el padre y la madre'),
    V('tinieblas', 'tiniebla', 'falta de luz'),
    V('muerte', 'muerte', 'fin de la vida'),
    V('crisis', 'crisis', 'momento difícil'),
    V('hermano', 'hermano', 'hijo de los mismos padres'),
  ],
  rules: [
    { n: '1', text: T('Vocal + {-s}; consonante + {-es}.') },
    { n: '2', text: T('{-z} hace {-ces}: {luz}, {luces}.') },
    { n: '3', text: T('{corazón} pierde la tilde en {corazones}; {joven} la gana en {jóvenes}.') },
  ],
  notes: [
    { label: T('La palabra padre'), text: T('{el padre} es el hombre que tiene hijos; también se llama así al sacerdote. {los padres} suele ser el padre y la madre juntos.') },
  ],
  examples: [
    { text: 'que ni la muerte, ni la vida, ni ángeles', gloss: T('que ni morir, ni vivir, ni los seres celestiales') },
    { text: 'y las tinieblas no prevalecieron contra ella', gloss: T('Y la oscuridad no pudo con ella.') },
    { text: 'Los corazones de los jóvenes cantan.', gloss: T('La gente de poca edad está alegre por dentro.') },
  ],
  tables: [
    { caption: T('Cómo se hace el plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('vocal'), 'casa', 'casas'], [T('consonante'), 'flor', 'flores'], ['-z', 'voz', 'voces'], ['-ción', 'oración', 'oraciones'], [T('-s sin fuerza'), 'el lunes', 'los lunes']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {voz}?'), options: [T('voces'), T('vozes'), T('vozs')], answer: 0, explanation: T('Ante {e}, la {z} se escribe {c}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon en plural: «el corazón, los ___».'), answer: 'corazones', hint: T('Consonante al final, y cuidado con la tilde.'), explanation: T('Se añade {-es}. La fuerza cae en la penúltima, y la palabra en {-s} ya no necesita tilde.') },
    { kind: 'choose', prompt: T('¿Qué nombre queda igual en plural?'), options: [T('lunes'), T('rey'), T('flor')], answer: 0, explanation: T('{lunes} termina en {-s} sin fuerza en la última sílaba: {los lunes}. {rey} hace {reyes}.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'la luz', b: 'las luces' }, { a: 'la ley', b: 'las leyes' }, { a: 'la oración', b: 'las oraciones' }, { a: 'el hermano', b: 'los hermanos' }], answer: [0, 1, 2, 3], explanation: T('La vocal pide {-s}, la consonante pide {-es}, y la {z} pasa a {c}.') },
  ],
};
