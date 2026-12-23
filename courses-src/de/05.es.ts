import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Cuándo no se usa artículo'),
  subtitle: T('Gott ist Liebe; ich trinke Wasser'),
  section: T('Los artículos'),
  bibleRef: ['1JN.4.8', 'MRK.1.16', '1CO.13.13'],
  body: C(`Muchas veces el nombre alemán aparece solo, sin {der} ni {ein}.

## Profesión, origen, fe

Tras {sein} «ser», la profesión va sin artículo: {Er ist Lehrer} «él es profesor». Lo mismo vale para el origen y la fe: {Sie ist Deutsche} «ella es alemana», {Ich bin Christ} «soy cristiano». Con un adjetivo, el artículo vuelve: {Er ist ein guter Lehrer} «él es un buen profesor».

## Cantidad no medida

{Ich trinke Wasser} «bebo agua», {Wir essen Brot} «comemos pan».

## Ideas en general

{Gott ist Liebe} «Dios es amor». También en series: {Glaube, Hoffnung, Liebe} «fe, esperanza, amor».

## Idiomas, ciudades y países

{Ich lerne Deutsch} «aprendo alemán». {Berlin}, {Deutschland} «Alemania» y {Brasilien} «Brasil» van sin artículo. Unos pocos países lo llevan: {die Schweiz} «Suiza», {die Türkei} «Turquía».

## Con días y estaciones hay artículo

Se esconde en la preposición: {am Sonntag} «el domingo», {im Sommer} «en verano».`),
  vocab: [
    V('der Lehrer', 'Lehrer', 'profesor'),
    V('der Fischer', 'Fischer', 'pescador'),
    V('der Christ', 'Christ', 'cristiano'),
    V('das Wasser', 'Wasser', 'agua'),
    V('die Hoffnung', 'Hoffnung', 'esperanza'),
    V('der Sonntag', 'Sonntag', 'domingo'),
    V('der Sommer', 'Sommer', 'verano'),
    V('trinken', 'trinken', 'beber'),
    V('essen', 'essen', 'comer'),
    V('lernen', 'lernen', 'aprender'),
  ],
  rules: [
    { n: '1', text: T('Profesión tras {sein}: sin artículo. Con adjetivo: {ein guter Lehrer}.') },
    { n: '2', text: T('Sustancia en cantidad no medida: sin artículo.') },
    { n: '3', text: T('La mayoría de los países va sin artículo; {die Schweiz} y {die Türkei} lo llevan.') },
  ],
  notes: [
    { label: T('Con o sin artículo'), text: T('En el mismo capítulo, la Biblia de Lutero trae {Gott ist Liebe} (1 Juan 4:8) y {Gott ist die Liebe} (4:16). Con nombres de ideas, muchas veces las dos formas son posibles.') },
  ],
  examples: [
    { text: 'denn Gott ist Liebe', gloss: T('Porque Dios es amor.') },
    { text: 'denn sie waren Fischer', gloss: T('Porque eran pescadores.') },
    { text: 'Nun aber bleibt Glaube, Hoffnung, Liebe', gloss: T('Pero ahora permanecen fe, esperanza, amor.') },
    { text: 'Ich trinke Wasser und lerne Deutsch.', gloss: T('Bebo agua y aprendo alemán.') },
  ],
  tables: [
    { caption: T('Sin artículo o con artículo'), head: [T('Sin artículo'), T('Con artículo')], rows: [['Er ist Lehrer.', 'Er ist ein guter Lehrer.'], ['Ich trinke Wasser.', 'Das Wasser ist gut.'], ['Deutschland', 'die Schweiz'], ['Ich lerne Deutsch.', 'am Sonntag, im Sommer']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él es pescador» es:'), options: [T('Er ist einen Fischer.'), T('Er ist den Fischer.'), T('Er ist Fischer.')], answer: 2, explanation: T('La profesión tras {sein} no necesita artículo, y tras {sein} no hay objeto directo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Er ist ___ guter Lehrer» («Él es un buen profesor»).'), answer: 'ein', hint: T('Hay un adjetivo antes de la profesión.'), explanation: T('Con adjetivo, el artículo vuelve; en masculino tras {sein}, es {ein}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos países lleva artículo en la frase común?'), options: [T('Deutschland'), T('Brasilien'), T('Schweiz')], answer: 2, explanation: T('Se dice {die Schweiz}. Los otros dos van sin artículo.') },
    { kind: 'match', prompt: T('¿Por qué no hay artículo? Une la frase con el motivo.'), pairs: [{ a: 'Er ist Fischer.', b: T('profesión') }, { a: 'Ich trinke Wasser.', b: T('cantidad no medida') }, { a: 'Ich lerne Deutsch.', b: T('idioma') }, { a: 'Gott ist Liebe.', b: T('idea general') }], answer: [0, 1, 2, 3], explanation: T('Son cuatro usos muy comunes del nombre sin artículo.') },
  ],
};
