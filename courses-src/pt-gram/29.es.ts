import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Oraciones sustantivas y adjetivas'),
  subtitle: T('tu sabes que te amo'),
  section: T('El sentido y las oraciones subordinadas'),
  bibleRef: ['JHN.21.15', 'MRK.4.38', 'PHP.4.7'],
  body: C(`En la subordinación, una oración es término de otra. La que recibe ese término se llama principal; la que sirve de término, subordinada.

## La oración sustantiva

Hace el papel de un sustantivo. Prueba: cámbiala por {isto} «esto». {tu sabes que te amo} «tú sabes que te amo» pasa a {tu sabes isto}: es el objeto directo, y por eso la oración es objetiva directa. {é bom que ores} «es bueno que ores» pasa a {isto é bom}: la oración es subjetiva. La abre una conjunción: {que} «que» para lo cierto, {se} «si» para la duda, {não sei se ele vem} «no sé si viene».

## La oración adjetiva

Hace el papel de un adjetivo y se une a un nombre por un pronombre relativo: {o homem que crê} «el hombre que cree». Prueba: el relativo {que} se cambia por {o qual}, {a qual} «el cual, la cual».

## Con coma o sin ella

La restrictiva limita el nombre y va sin comas: {os homens que creem viverão} «los hombres que creen vivirán», solo esos. La explicativa añade algo sobre el todo y va entre comas: {Deus, que é bom, perdoa} «Dios, que es bueno, perdona».`),
  vocab: [
    V('subordinada', 'subordinada', 'subordinada'),
    V('principal', 'principal', 'principal'),
    V('relativo', 'relativo', 'relativo'),
    V('sabes', 'saber', 'sabes'),
    V('pereçamos', 'perecer', 'perezcamos'),
    V('excede', 'exceder', 'excede'),
    V('entendimento', 'entendimento', 'entendimiento'),
    V('isto', 'isto', 'esto'),
  ],
  rules: [
    { n: '1', text: T('Se cambia por {isto}: sustantiva. {que} cambiado por {o qual}: adjetiva.') },
    { n: '2', text: T('La sustantiva recibe el nombre de la función que cumple.') },
    { n: '3', text: T('Sin comas, restringe; entre comas, explica.') },
  ],
  notes: [
    { label: T('La función del relativo'), text: T('El pronombre relativo también tiene función en su oración. En {o homem que veio} «el hombre que vino», {que} es el sujeto de {veio}. En {o homem que vi} «el hombre que vi», {que} es el objeto directo de {vi}.') },
  ],
  examples: [
    { text: 'tu sabes que te amo', gloss: T('Tú sabes que te amo. «Que te amo» es objetiva directa: tú sabes esto.') },
    { text: 'não te importa que pereçamos?', gloss: T('¿No te importa que perezcamos? «Que pereçamos» es subjetiva: ¿esto no te importa?') },
    { text: 'a paz de Deus, que excede todo o entendimento', gloss: T('La paz de Dios, que excede todo entendimiento. Adjetiva explicativa, con coma: «que» retoma «a paz de Deus».') },
  ],
  tables: [
    { caption: T('Las oraciones sustantivas'), head: [T('Tipo'), T('Ejemplo'), T('Función')], rows: [[T('subjetiva'), 'É bom que ores.', T('sujeto')], [T('objetiva directa'), 'Sei que ele vive.', T('objeto directo')], [T('objetiva indirecta'), 'Preciso de que me ajudes.', T('objeto indirecto')], [T('completiva nominal'), 'Tenho certeza de que ele vive.', T('complemento nominal')], [T('predicativa'), 'A verdade é que ele vive.', T('predicativo')], [T('apositiva'), 'Digo uma coisa: que ele vive.', T('aposición')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {tu sabes que te amo}, {que te amo} es:'), options: [T('subjetiva'), T('adjetiva'), T('objetiva directa')], answer: 2, explanation: T('Se cambia por {isto}: {tu sabes isto}. El sujeto es {tu}.') },
  exercises: [
    { kind: 'fill', prompt: T('La duda es entre sí y no: «Não sei ___ ele vem» («No sé si viene»).'), answer: 'se', hint: T('Conjunción de dos letras que abre una sustantiva.'), explanation: T('Para lo cierto se usa {que}; para la duda, {se}.') },
    { kind: 'choose', prompt: T('En {a paz de Deus, que excede todo o entendimento}, la oración adjetiva es:'), options: [T('restrictiva'), T('subjetiva'), T('explicativa')], answer: 2, explanation: T('La coma muestra que dice algo sobre toda la paz de Dios, sin separar un tipo de paz.') },
    { kind: 'match', prompt: T('¿Qué tipo de oración abre {que}?'), pairs: [{ a: 'É bom que ores.', b: T('subjetiva') }, { a: 'Espero que venhas.', b: T('objetiva directa') }, { a: 'A verdade é que ele vive.', b: T('predicativa') }, { a: 'Vi o homem que crê.', b: T('adjetiva') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras se cambian por {isto}; en la última, {que} retoma {o homem}.') },
  ],
};
