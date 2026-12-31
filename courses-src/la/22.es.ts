import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Comparativo y superlativo'),
  subtitle: T('fortis, fortior, fortissimus'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['JHN.14.28', '1CO.13.13', '1CO.15.9'],
  body: C(`El latín suele marcar la comparación en el propio adjetivo, sin palabra aparte para «más».

## El comparativo

A la base se añade {-ior} para masculino y femenino, y {-ius} para el neutro: {fortis}, {fortior} «más fuerte», {fortius}. Sigue la tercera declinación: {fortiorem}, {fortiores}. Pero el ablativo es en {-e} y el neutro plural en {-a}: {fortiore}, {fortiora}.

## Que

Hay dos modos. Con {quam}, el segundo término queda en el mismo caso que el primero: {Petrus fortior est quam Paulus}. Sin {quam}, va en ablativo: {Petrus fortior est Paulo}. La Vulgata usa a veces {super} con acusativo.

## El superlativo

{-issimus} es «el más» o «muy»: {fortissimus} «el más fuerte, fortísimo». Los adjetivos en {-er} hacen {-errimus}: {pulcher}, {pulcherrimus} «bellísimo». Algunos en {-ilis} hacen {-illimus}: {facilis}, {facillimus} «facilísimo».

## Los irregulares

Son los más usados: {bonus}, {melior}, {optimus}; {malus}, {pejor}, {pessimus}; {magnus}, {major}, {maximus}; {parvus}, {minor}, {minimus}.

## El mejor de todos

El grupo comparado va en genitivo: {minimus Apostolorum} «el menor de los apóstoles».`),
  vocab: [
    V('quam', 'quam', 'que (en comparación)'),
    V('fortior', 'fortis', 'más fuerte'),
    V('melior', 'bonus', 'mejor'),
    V('major', 'magnus', 'mayor'),
    V('minor', 'parvus', 'menor'),
    V('pejor', 'malus', 'peor'),
    V('parvus', 'parvus', 'pequeño'),
    V('pulcher', 'pulcher', 'bello'),
    V('facilis', 'facilis', 'fácil'),
    V('misericordia', 'misericordia', 'misericordia (f.)'),
  ],
  rules: [
    { n: '1', text: T('Comparativo: {-ior} para masculino y femenino, {-ius} para neutro.') },
    { n: '2', text: T('«Que»: {quam}, o el ablativo solo.') },
    { n: '3', text: T('Superlativo: {-issimus}, {-errimus}, {-illimus}.') },
  ],
  notes: [
    { label: T('Comparativo por superlativo'), text: T('En 1 Corintios 13:13 la Vulgata usa {major} con genitivo para tres cosas: {major autem horum est caritas}. El sentido es «la mayor de ellas».') },
  ],
  examples: [
    { text: 'quia Pater major me est', gloss: T('Porque el Padre es mayor que yo.') },
    { text: 'Quoniam melior est misericordia tua super vitas', gloss: T('Porque tu misericordia es mejor que las vidas.') },
    { text: 'Ego enim sum minimus Apostolorum', gloss: T('Pues yo soy el menor de los apóstoles.') },
  ],
  tables: [
    { caption: T('Los grados del adjetivo'), head: [T('Adjetivo'), T('Comparativo'), T('Superlativo'), T('Sentido')], rows: [['fortis', 'fortior, fortius', 'fortissimus', T('fuerte')], ['altus', 'altior, altius', 'altissimus', T('alto')], ['pulcher', 'pulchrior, pulchrius', 'pulcherrimus', T('bello')], ['facilis', 'facilior, facilius', 'facillimus', T('fácil')], ['bonus', 'melior, melius', 'optimus', T('bueno')], ['malus', 'pejor, pejus', 'pessimus', T('malo')], ['magnus', 'major, majus', 'maximus', T('grande')], ['parvus', 'minor, minus', 'minimus', T('pequeño')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Pater major me est}, ¿por qué {me}?'), options: [T('es objeto directo'), T('es ablativo, «que yo»'), T('es sujeto de {est}')], answer: 1, explanation: T('Sin {quam}, el segundo término de la comparación va en ablativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Petrus ___ est quam servus» («Pedro es más fuerte que el siervo»; usa {fortis}).'), answer: 'fortior', hint: T('Comparativo masculino, nominativo.'), explanation: T('A la base {fort-} se añade el final del comparativo masculino y femenino.') },
    { kind: 'choose', prompt: T('«Una palabra más fuerte» ({verbum}, neutro) es:'), options: [T('verbum fortior'), T('verbum fortius'), T('verbum fortissimum')], answer: 1, explanation: T('El comparativo neutro termina en {-ius}. {fortissimum} es superlativo.') },
    { kind: 'match', prompt: T('Une el adjetivo con su comparativo.'), pairs: [{ a: 'bonus', b: 'melior' }, { a: 'malus', b: 'pejor' }, { a: 'magnus', b: 'major' }, { a: 'parvus', b: 'minor' }], answer: [0, 1, 2, 3], explanation: T('Estos cuatro cambian de base, como «bueno» y «mejor».') },
  ],
};
