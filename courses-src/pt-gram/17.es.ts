import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Lectura: Salmo 23.1-4, término a término'),
  subtitle: T('nada me faltará'),
  section: T('La oración y sus términos'),
  bibleRef: ['PSA.23.1-4'],
  body: C(`Analiza siempre en el mismo orden: busca el verbo, luego el sujeto, luego los complementos y, por último, los adjuntos.

## Versículo 1

{O SENHOR é o meu pastor} «El SEÑOR es mi pastor». El verbo {é} es copulativo. El sujeto es {o SENHOR}, y {o meu pastor} es predicativo. En {nada me faltará} «nada me faltará», el verbo es {faltará}. ¿Qué no faltará? {nada}: ese es el sujeto. {me}, «a mí», es objeto indirecto.

## Versículo 2

{guia-me mansamente a águas tranquilas} «me guía mansamente a aguas tranquilas»: el sujeto es oculto, él, el SEÑOR. La oración anterior, {Deitar-me faz} «me hace acostar», es una construcción especial con infinitivo y queda fuera de este análisis. {me} es objeto directo. {mansamente} es adjunto adverbial de modo, y {a águas tranquilas}, de lugar.

## Versículo 3

{Refrigera a minha alma} «Refresca mi alma». {a minha alma} es objeto directo de {refrigera}.

## Versículo 4

{não temeria mal algum} «no temería mal alguno». El sujeto oculto es {eu}, y {mal algum} es objeto directo. En {a tua vara e o teu cajado me consolam} «tu vara y tu cayado me consuelan», el sujeto es compuesto, y el verbo va en plural. {me} es objeto directo: quien consuela, consuela a alguien.`),
  vocab: [
    V('análise', 'análise', 'análisis'),
    V('nada', 'nada', 'nada'),
    V('faltará', 'faltar', 'faltará'),
    V('guia', 'guiar', 'guía'),
    V('tranquilas', 'tranquilo', 'tranquilas'),
    V('refrigera', 'refrigerar', 'refresca'),
    V('alma', 'alma', 'alma'),
    V('vale', 'vale', 'valle'),
    V('justiça', 'justiça', 'justicia'),
  ],
  rules: [
    { n: '1', text: T('Orden del análisis: verbo, sujeto, complementos, adjuntos.') },
    { n: '2', text: T('{me} puede ser objeto directo o indirecto: decide el verbo.') },
    { n: '3', text: T('Una palabra negativa como {nada} puede ser el sujeto.') },
  ],
  notes: [
    { label: T('Cómo probar {me}'), text: T('Cambia {me} por la tercera persona. {guia-o} «lo guía»: objeto directo. {nada lhe faltará} «nada le faltará»: objeto indirecto. El portugués distingue {o} de {lhe}, y eso muestra la función.') },
  ],
  examples: [
    { text: 'O SENHOR é o meu pastor; nada me faltará', gloss: T('El SEÑOR es mi pastor; nada me faltará. Predicativo en la primera oración; «nada» es sujeto en la segunda.') },
    { text: 'Refrigera a minha alma', gloss: T('Refresca mi alma. Sujeto oculto, verbo transitivo directo, objeto directo.') },
    { text: 'tu estás comigo', gloss: T('Tú estás conmigo. «Comigo» indica compañía: adjunto adverbial.') },
  ],
  tables: [
    { caption: T('Cuadro del análisis'), head: [T('Oración'), T('Sujeto'), T('Complemento')], rows: [['O SENHOR é o meu pastor', 'o SENHOR', T('o meu pastor, predicativo')], ['nada me faltará', 'nada', T('me, objeto indirecto')], ['guia-me', '(ele)', T('me, objeto directo')], ['não temeria mal algum', '(eu)', T('mal algum, objeto directo')], ['a tua vara e o teu cajado me consolam', 'a tua vara e o teu cajado', T('me, objeto directo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {nada me faltará}, {nada} es:'), options: [T('objeto directo'), T('adjunto adverbial'), T('sujeto')], answer: 2, explanation: T('¿Qué no faltará? {nada}. Con él concuerda el verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Si el salmo hablara de «él», {guia-me} sería «guia-___».'), answer: 'o', hint: T('Es el pronombre de objeto directo masculino.'), explanation: T('{guiar} es transitivo directo y pide {o}, no {lhe}.') },
    { kind: 'choose', prompt: T('¿Cuál es el sujeto de {Refrigera a minha alma}?'), options: [T('a minha alma'), T('oculto: yo'), T('oculto: él, el SEÑOR')], answer: 2, explanation: T('El verbo está en tercera persona y retoma {o SENHOR} del versículo 1. {a minha alma} recibe la acción.') },
    { kind: 'match', prompt: T('Une las palabras del salmo con su función.'), pairs: [{ a: 'o meu pastor', b: T('predicativo del sujeto') }, { a: 'mansamente', b: T('adjunto adverbial de modo') }, { a: 'a tua vara e o teu cajado', b: T('sujeto compuesto') }, { a: 'mal algum', b: T('objeto directo') }], answer: [0, 1, 2, 3], explanation: T('Vuelve al verbo de cada oración y haz la pregunta desde él.') },
  ],
};
