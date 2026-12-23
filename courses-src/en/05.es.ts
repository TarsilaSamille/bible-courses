import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('In the beginning was the Word'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Leamos la apertura del Evangelio de Juan en la KJV. Casi todo está en el pasado simple de {be}: {was}.

## Versículo 1

{In the beginning was the Word}: el verbo {was} va antes del sujeto {the Word}. Eso da peso a la frase. El orden común sería {the Word was in the beginning}. {the Word was with God} dice con quién estaba. En {the Word was God}, el sujeto es {the Word}. {God} va sin artículo, porque funciona como nombre propio.

## Versículos 2 y 3

{The same} quiere decir «este mismo», o sea, {he}. {All things were made by him} significa que él hizo todas las cosas: {were made} es «fueron hechas», y {by} muestra por quién. {without him} es «sin él». {was not any thing made} equivale a {nothing was made} «nada fue hecho».

## Versículos 4 y 5

{In him was life}: otra vez el verbo antes del sujeto. {the light of men} es «la luz de los hombres».

En el versículo 5 cambia el tiempo. {shineth} es presente, hoy {shines}: la luz sigue brillando. {comprehended} es pasado, y {not} va después del verbo: hoy se diría {did not comprehend it}. El margen de la KJV sugiere también el sentido de «recibir».`),
  vocab: [
    V('beginning', 'beginning', 'principio, comienzo'),
    V('with', 'with', 'con'),
    V('without', 'without', 'sin'),
    V('thing', 'thing', 'cosa'),
    V('made', 'make', 'hecho'),
    V('shine', 'shine', 'brillar'),
    V('darkness', 'darkness', 'tinieblas, oscuridad'),
    V('comprehend', 'comprehend', 'comprender, abarcar'),
    V('by', 'by', 'por'),
    V('nothing', 'nothing', 'nada'),
  ],
  rules: [
    { n: '1', text: T('La KJV puede poner el verbo antes del sujeto: {In him was life}.') },
    { n: '2', text: T('{were made by him}: {by} presenta a quien hizo la acción.') },
    { n: '3', text: T('{shineth} es presente; {comprehended} es pasado.') },
  ],
  notes: [
    { label: T('La mayúscula'), text: T('{Word} «Verbo, Palabra» va con mayúscula porque aquí nombra a una persona. Para una palabra cualquiera se escribe {word}.') },
  ],
  examples: [
    { text: 'In the beginning was the Word, and the Word was with God, and the Word was God', gloss: T('En el principio era el Verbo, y el Verbo estaba con Dios, y el Verbo era Dios.') },
    { text: 'All things were made by him', gloss: T('Todas las cosas fueron hechas por él.') },
    { text: 'In him was life; and the life was the light of men', gloss: T('En él estaba la vida, y la vida era la luz de los hombres.') },
    { text: 'And the light shineth in darkness; and the darkness comprehended it not', gloss: T('Y la luz brilla en las tinieblas, y las tinieblas no la comprendieron.') },
  ],
  tables: [
    { caption: T('De la KJV al inglés de hoy'), head: ['KJV', T('Hoy')], rows: [['in the beginning was the Word', 'the Word was in the beginning'], ['was not any thing made', 'nothing was made'], ['the light shineth', 'the light shines'], ['comprehended it not', 'did not comprehend it']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {In him was life}, ¿cuál es el sujeto?'), options: [T('him'), T('was'), T('life')], answer: 2, explanation: T('En el orden común sería {life was in him}: {life} es lo que estaba en él.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe la forma de hoy: «the light ___ in darkness» (KJV: {shineth}).'), answer: 'shines', hint: T('Cambia -eth por la terminación actual de {he, she, it}.'), explanation: T('{-eth} marca el presente de tercera persona, hoy {-s}.') },
    { kind: 'choose', prompt: T('{comprehended it not} sería hoy:'), options: [T('does not comprehend it'), T('did not comprehended it'), T('did not comprehend it')], answer: 2, explanation: T('El pasado pasa a {did}, y {comprehend} queda en la forma base.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'the same', b: T('este mismo') }, { a: 'without him', b: T('sin él') }, { a: 'by him', b: T('por él') }, { a: 'with God', b: T('con Dios') }], answer: [0, 1, 2, 3], explanation: T('{with} y {without} son opuestos, y {by} muestra quién lo hizo.') },
  ],
};
