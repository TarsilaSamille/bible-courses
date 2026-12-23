import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('In principio erat Verbum'),
  section: T('Lecturas de la Vulgata'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Estos cinco versículos usan frases cortas y pocas palabras. Lee cada uno en voz alta antes de ver la explicación.

## Versículo 1

{In principio}: {in} con ablativo, «en el principio». {erat Verbum}: {Verbum} es el sujeto, y {erat} es el imperfecto de {sum}. {apud Deum}: {apud} «junto a» pide acusativo. En {Deus erat Verbum}, los dos nombres están en nominativo. El sujeto sigue siendo {Verbum}, de quien se habla desde el comienzo: «la Palabra era Dios».

## Versículos 2 y 3

{Hoc} «este» es neutro y retoma {Verbum}.

{Omnia} «todas las cosas» es neutro plural. Por eso {facta sunt} «fueron hechas» también está en neutro plural. {per ipsum} es «por medio de él», con acusativo. {sine ipso} es «sin él», con ablativo.

## Versículos 4 y 5

{lux hominum} es «la luz de los hombres»: {hominum} es genitivo plural. {lucet} «brilla» está en presente, en medio de verbos en pasado: la luz sigue brillando. {tenebræ} «las tinieblas» suele ir en plural, y el verbo lo acompaña: {comprehenderunt} «comprendieron». {eam} «la» se refiere a {lux}, que es femenino.`),
  vocab: [
    V('principium', 'principium', 'principio (n.)'),
    V('apud', 'apud', 'junto a (+ acusativo)'),
    V('omnia', 'omnis', 'todas las cosas'),
    V('ipse', 'ipse', 'él mismo'),
    V('facta', 'facio', 'hechas'),
    V('hominum', 'homo', 'de los hombres'),
    V('luceo', 'luceo', 'brillar (inf. lucere)'),
    V('tenebræ', 'tenebræ', 'tinieblas (f. pl.)'),
    V('comprehendo', 'comprehendo', 'comprender, agarrar (inf. comprehendere)'),
    V('et', 'et', 'y'),
  ],
  rules: [
    { n: '1', text: T('{apud} pide acusativo: {apud Deum}.') },
    { n: '2', text: T('El verbo y el participio siguen el neutro plural: {omnia facta sunt}.') },
    { n: '3', text: T('El pronombre tiene el género de la palabra que sustituye: {lux}, femenino, {eam}.') },
  ],
  notes: [
    { label: T('Comprender o vencer'), text: T('{comprehendere} es primero «agarrar» y después «entender». Por eso las traducciones de Juan 1:5 se dividen entre «no la comprendieron» y «no la vencieron».') },
  ],
  examples: [
    { text: 'In principio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum.', gloss: T('En el principio era la Palabra, y la Palabra estaba junto a Dios, y la Palabra era Dios.') },
    { text: 'Omnia per ipsum facta sunt', gloss: T('Todas las cosas fueron hechas por medio de él.') },
    { text: 'et vita erat lux hominum', gloss: T('Y la vida era la luz de los hombres.') },
    { text: 'et lux in tenebris lucet, et tenebræ eam non comprehenderunt', gloss: T('Y la luz brilla en las tinieblas, y las tinieblas no la comprendieron.') },
  ],
  tables: [
    { caption: T('Preposición y caso en el texto'), head: [T('Texto'), T('Caso'), T('Sentido')], rows: [['in principio', T('ablativo'), T('en el principio')], ['apud Deum', T('acusativo'), T('junto a Dios')], ['per ipsum', T('acusativo'), T('por medio de él')], ['sine ipso', T('ablativo'), T('sin él')], ['in tenebris', T('ablativo'), T('en las tinieblas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué el texto dice {facta sunt}, con {-a}?'), options: [T('concuerda con el femenino {vita}'), T('concuerda con el neutro plural {omnia}'), T('concuerda con {ipsum}')], answer: 1, explanation: T('{Omnia} es el sujeto, y el final {-a} aquí es neutro plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el versículo: «In ___ erat Verbum» (de {principium}).'), answer: 'principio', hint: T('Tiempo «en que», ablativo singular.'), explanation: T('{in} de lugar o tiempo pide ablativo, y en la segunda declinación termina en {-o}.') },
    { kind: 'choose', prompt: T('¿A qué se refiere {eam} en el versículo 5?'), options: [T('a las tinieblas'), T('a la luz'), T('al principio')], answer: 1, explanation: T('{eam} es femenino singular, como {lux}. {tenebræ} es el sujeto y está en plural.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'erat', b: T('era') }, { a: 'lucet', b: T('brilla') }, { a: 'facta sunt', b: T('fueron hechas') }, { a: 'comprehenderunt', b: T('comprendieron') }], answer: [0, 1, 2, 3], explanation: T('{lucet} es el único de estos verbos en presente.') },
  ],
};
