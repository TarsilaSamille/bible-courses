import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('El sustantivo por dentro'),
  subtitle: T('der Mensch, den Menschen; der Weinstock'),
  section: T('Los sustantivos'),
  bibleRef: ['PSA.23.1', 'MAT.4.4', 'GEN.1.27'],
  body: C(`Todo sustantivo alemán tiene un género, un número (singular o plural) y un caso. Lo que más lo muestra es el artículo; el nombre en sí cambia poco.

## Compuestos

En un compuesto manda la última parte. {der Wein} «el vino» + {der Stock} «la cepa» da {der Weinstock} «la vid». {der Tag} «el día» + {die Zeit} «el tiempo» da {die Tageszeit} «la hora del día», femenino por {Zeit}. A veces entra una letra de enlace: {Geburt} «nacimiento» + {s} + {Tag} da {der Geburtstag} «el cumpleaños».

## Diminutivos

{-chen} y {-lein} significan «pequeño» y hacen neutro el nombre: {das Brötchen} «el panecillo». Por eso {das Mädchen} «la niña» es neutro.

## Los masculinos con -n

Algunos masculinos ganan {-n} o {-en} en todas las formas, menos en el sujeto singular: {der Mensch} «el ser humano», pero {Gott liebt den Menschen} «Dios ama al ser humano». Así también {der Hirte} «el pastor», {den Hirten}; {der Name} «el nombre», {den Namen}; {der Herr} «el señor», {den Herrn}. Casi todos designan personas o animales.`),
  vocab: [
    V('der Wein', 'Wein', 'vino'),
    V('der Tag', 'Tag', 'día'),
    V('die Tageszeit', 'Tageszeit', 'hora del día'),
    V('der Geburtstag', 'Geburtstag', 'cumpleaños'),
    V('das Mädchen', 'Mädchen', 'niña'),
    V('der Hirte', 'Hirte', 'pastor'),
    V('der Name', 'Name', 'nombre'),
    V('der Herr', 'Herr', 'señor'),
    V('lieben', 'lieben', 'amar'),
    V('schaffen', 'schaffen', 'crear'),
  ],
  rules: [
    { n: '1', text: T('El compuesto lleva el género de la última parte.') },
    { n: '2', text: T('El nombre en {-chen} o {-lein} es neutro.') },
    { n: '3', text: T('{der Mensch}, {der Hirte}, {der Herr}, {der Name}: con {-n} o {-en} fuera del sujeto singular.') },
  ],
  notes: [
    { label: T('Herr en singular y plural'), text: T('En singular, {Herr} gana solo {-n}: {den Herrn}. El plural es {die Herren} «los señores». Una {e} marca la diferencia.') },
  ],
  examples: [
    { text: 'Der HERR ist mein Hirte', gloss: T('El Señor es mi pastor.') },
    { text: 'Der Mensch lebt nicht vom Brot allein', gloss: T('El ser humano no vive solo de pan.') },
    { text: 'Und Gott schuf den Menschen', gloss: T('Y Dios creó al ser humano.') },
  ],
  tables: [
    { caption: T('Masculinos con -n'), head: [T('Papel'), T('ser humano'), T('pastor'), T('señor')], rows: [[T('sujeto'), 'der Mensch', 'der Hirte', 'der Herr'], [T('objeto directo'), 'den Menschen', 'den Hirten', 'den Herrn'], [T('a quién (dativo)'), 'dem Menschen', 'dem Hirten', 'dem Herrn'], [T('de quién (genitivo)'), 'des Menschen', 'des Hirten', 'des Herrn'], ['plural', 'die Menschen', 'die Hirten', 'die Herren']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué artículo lleva {Tageszeit}, de {der Tag} + {die Zeit}?'), options: [T('die'), T('der'), T('das')], answer: 0, explanation: T('La última parte es {Zeit}, femenina, y ella decide.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {Mensch}: «Gott liebt den ___» («Dios ama al ser humano»).'), answer: 'Menschen', hint: T('Es objeto directo, y este masculino gana una terminación.'), explanation: T('{der Mensch} gana {-en} en todas las formas, menos en el sujeto singular.') },
    { kind: 'choose', prompt: T('¿Por qué {Mädchen} es neutro?'), options: [T('Porque termina en {-chen}'), T('Porque es un compuesto'), T('Porque está en plural')], answer: 0, explanation: T('El género sigue la terminación, y no el sexo de la persona.') },
    { kind: 'match', prompt: T('Une la palabra con sus partes.'), pairs: [{ a: 'der Weinstock', b: 'der Wein + der Stock' }, { a: 'die Tageszeit', b: 'der Tag + die Zeit' }, { a: 'das Himmelreich', b: 'der Himmel + das Reich' }, { a: 'der Geburtstag', b: 'die Geburt + der Tag' }], answer: [0, 1, 2, 3], explanation: T('El artículo del compuesto es el de la segunda parte.') },
  ],
};
