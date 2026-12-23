import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('La ortografía'),
  subtitle: T('das Himmelreich, groß, dass'),
  section: T('Primeros pasos'),
  bibleRef: ['JHN.20.28', 'MAT.5.3', 'JHN.3.16'],
  body: C(`Tres hábitos de la escritura alemana saltan a la vista: las mayúsculas, las palabras largas y la letra {ß}.

## Todo sustantivo con mayúscula

El nombre de persona, cosa o idea lleva mayúscula en cualquier lugar de la frase: {das Haus} «la casa», {der Glaube} «la fe». Eso ayuda a leer: la mayúscula muestra dónde están los nombres. {ich} «yo» va en minúscula en medio de la frase.

## Palabras que se juntan

El alemán une palabras sin espacio: {Himmel} «cielo» + {Reich} «reino» da {Himmelreich} «reino de los cielos». Lee desde el final: la última parte dice qué es la cosa.

## ß o ss

Tras vocal larga o doble se usa {ß}: {groß} «grande», {heiß} «caliente». Tras vocal corta se usa {ss}: {der Fluss} «el río», {dass} «que».

## La grafía de la Biblia de Lutero

Los versículos de este curso vienen de la edición de 1912, con grafía antigua. Allí se lee {daß}, {muß}, {laßt}; hoy se escribe {dass}, {muss}, {lasst}. El sonido es el mismo.

## La coma

La coma separa la oración que depende de otra: {Ich weiß, dass er kommt} «sé que él viene». En español ahí no hay coma.`),
  vocab: [
    V('das Haus', 'Haus', 'casa'),
    V('der Glaube', 'Glaube', 'fe'),
    V('der Himmel', 'Himmel', 'cielo'),
    V('das Himmelreich', 'Himmelreich', 'reino de los cielos'),
    V('der Weinstock', 'Weinstock', 'vid'),
    V('das Abendmahl', 'Abendmahl', 'cena, Santa Cena'),
    V('der Handschuh', 'Handschuh', 'guante'),
    V('der Fluss', 'Fluss', 'río'),
    V('groß', 'groß', 'grande'),
    V('dass', 'dass', 'que'),
  ],
  rules: [
    { n: '1', text: T('El sustantivo lleva mayúscula en cualquier lugar de la frase.') },
    { n: '2', text: T('{ß} tras vocal larga o doble; {ss} tras vocal corta.') },
    { n: '3', text: T('Donde la Biblia de 1912 trae {daß}, hoy se escribe {dass}.') },
  ],
  notes: [
    { label: T('HERR en mayúsculas'), text: T('{Herr} es «señor». En la Biblia de Lutero, {HERR} todo en mayúsculas marca «el Señor», y en el Antiguo Testamento corresponde al nombre de Dios. Sin teclado alemán se escribe {ae}, {oe}, {ue} y {ss} en lugar de {ä}, {ö}, {ü} y {ß}.') },
  ],
  examples: [
    { text: 'Mein HERR und mein Gott!', gloss: T('¡Mi Señor y mi Dios!') },
    { text: 'daß er seinen eingeborenen Sohn gab', gloss: T('Que él dio a su Hijo unigénito.') },
    { text: 'Ich weiß, dass das Haus groß ist.', gloss: T('Sé que la casa es grande.') },
  ],
  tables: [
    { caption: T('Grafía de 1912 y grafía actual'), head: [T('Biblia de 1912'), T('Hoy'), T('Sentido')], rows: [['daß', 'dass', T('que')], ['muß', 'muss', T('debe')], ['laßt', 'lasst', T('dejad')], ['groß', 'groß', T('grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase está bien escrita?'), options: [T('Das licht ist im haus.'), T('Das Licht Ist im Haus.'), T('Das Licht ist im Haus.')], answer: 2, explanation: T('{Licht} y {Haus} son sustantivos y llevan mayúscula; {ist} es verbo y no la lleva.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la grafía de hoy: «Ich weiß, ___ er kommt» («sé que él viene»).'), answer: 'dass', hint: T('En la Biblia de 1912 es {daß}.'), explanation: T('La vocal es corta, así que hoy se escribe con {ss}.') },
    { kind: 'choose', prompt: T('¿Cuál de estas grafías sigue siendo correcta hoy?'), options: [T('muß'), T('Fluß'), T('groß')], answer: 2, explanation: T('En {groß} la vocal es larga y la {ß} se queda. Las otras tienen vocal corta: {muss}, {Fluss}.') },
    { kind: 'match', prompt: T('Une la palabra compuesta con su sentido.'), pairs: [{ a: 'Himmelreich', b: T('reino de los cielos') }, { a: 'Weinstock', b: T('vid') }, { a: 'Abendmahl', b: T('cena') }, { a: 'Handschuh', b: T('guante') }], answer: [0, 1, 2, 3], explanation: T('{Handschuh} es «zapato de la mano»: {Hand} «mano» + {Schuh} «zapato». La última parte es la base.') },
  ],
};
