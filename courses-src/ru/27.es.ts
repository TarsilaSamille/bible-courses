import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('El orden de las palabras'),
  subtitle: T('Книга на столе. На столе книга.'),
  section: T('La frase y la traducción'),
  bibleRef: ['GEN.1.1', 'JHN.1.1', 'JHN.1.18'],
  body: C(`Como el caso ya muestra quién hace qué, el orden queda libre para otra tarea: separar lo conocido de lo nuevo.

## Lo nuevo va al final

En una frase neutra se empieza por lo que ya se sabe y se termina con la noticia. {Брат читает книгу} responde a «¿qué lee el hermano?». {Книгу читает брат} responde a «¿quién lee el libro?». El sentido básico es el mismo; cambia lo que se destaca.

## El orden hace el papel del artículo

{Книга на столе} «El libro está en la mesa»: se habla de un libro conocido. {На столе книга} «En la mesa hay un libro»: el libro es la novedad.

## Cuando algo aparece

Para presentar un hecho nuevo, el verbo suele ir antes del sujeto: {Пришёл отец} «Llegó el padre».

## Fuera del lugar habitual

Poner el objeto al comienzo puede darle relieve: {Бога не видел никто никогда}. {Бога} abre la frase como tema, y el peso cae en {никто никогда} «nadie, nunca». Para hallar el sujeto, busca el nominativo, y no la primera palabra.`),
  vocab: [
    V('стол', 'стол', 'mesa'),
    V('начало', 'начало', 'principio, comienzo'),
    V('сотворить', 'сотворить', 'crear'),
    V('вечер', 'вечер', 'tarde, anochecer'),
    V('утро', 'утро', 'mañana'),
    V('вопрос', 'вопрос', 'pregunta'),
    V('ответ', 'ответ', 'respuesta'),
    V('тьма', 'тьма', 'tinieblas'),
    V('порядок', 'порядок', 'orden'),
    V('потом', 'потом', 'después'),
  ],
  rules: [
    { n: '1', text: T('Lo conocido primero, la novedad al final.') },
    { n: '2', text: T('El sujeto es el nominativo, esté donde esté.') },
    { n: '3', text: T('Hecho nuevo que surge: verbo antes del sujeto.') },
  ],
  notes: [
    { label: T('La voz también decide'), text: T('En el habla, una palabra dicha con más fuerza puede ser la novedad en cualquier lugar. La regla del final vale para la frase dicha en tono neutro.') },
  ],
  examples: [
    { text: 'В начале сотворил Бог небо и землю.', translit: 'V nachale sotvoril Bog nebo i zemlyu.', gloss: T('En el principio Dios creó el cielo y la tierra.') },
    { text: 'В начале было Слово', translit: 'V nachale bɨlo Slovo', gloss: T('En el principio era la Palabra.') },
    { text: 'Бога не видел никто никогда', translit: 'Boga ne videl nikto nikogda', gloss: T('A Dios nadie lo ha visto jamás.') },
  ],
  tables: [
    { caption: T('La misma acción, tres preguntas'), head: [T('Pregunta'), T('Respuesta')], rows: [[T('¿Qué lee el hermano?'), 'Брат читает книгу.'], [T('¿Quién lee el libro?'), 'Книгу читает брат.'], [T('¿Qué hace el hermano con el libro?'), 'Брат книгу читает.']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Сестру любит брат}: ¿quién ama?'), options: [T('el hermano'), T('la hermana'), T('los dos, el uno al otro')], answer: 0, explanation: T('{брат} está en nominativo, y {сестру} en acusativo, aunque vaya primero.') },
  exercises: [
    { kind: 'fill', prompt: T('Responde a «¿quién lee la carta?» con la palabra rusa para «hermana»: «Письмо читает ___».'), answer: 'сестра', hint: T('Quien lee es el sujeto. ¿En qué caso va?'), explanation: T('El sujeto queda en nominativo, también al final de la frase.') },
    { kind: 'choose', prompt: T('«En la mesa hay un libro» (novedad: el libro) es:'), options: [T('На столе книга.'), T('Книга на столе.'), T('Книга на стол.')], answer: 0, explanation: T('Lo nuevo queda al final. {Книга на столе} habla de un libro ya conocido.') },
    { kind: 'match', prompt: T('Une la frase con la pregunta a la que responde.'), pairs: [{ a: 'Отец пришёл вчера.', b: T('¿Cuándo vino el padre?') }, { a: 'Вчера пришёл отец.', b: T('¿Quién vino ayer?') }, { a: 'Отец читает письмо.', b: T('¿Qué lee el padre?') }, { a: 'Письмо читает отец.', b: T('¿Quién lee la carta?') }], answer: [0, 1, 2, 3], explanation: T('Mira la última palabra: ella trae la respuesta.') },
  ],
};
