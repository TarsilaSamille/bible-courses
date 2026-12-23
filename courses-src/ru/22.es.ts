import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('La negación'),
  subtitle: T('не, нет, ни… ни, никто не'),
  section: T('El verbo: tiempo, modo y negación'),
  bibleRef: ['JHN.1.18', '1CO.13.2', 'ROM.8.38'],
  body: C(`El ruso niega con {не}, {нет} y {ни}. Cada uno tiene su lugar.

## {не}

{не} va justo antes de lo que niega: {я не знаю} «no sé», {не он сказал это} «no fue él quien dijo esto». Al cambiar {не} de lugar, cambia lo que se niega.

## {нет}

{нет} es la respuesta «no». Es también «no hay», con genitivo: {нет хлеба} «no hay pan».

## Nadie, nada, nunca

{никто} «nadie», {ничто} «nada», {никогда} «nunca» y {нигде} «en ninguna parte» piden también {не} junto al verbo: {никто не знает} «nadie sabe», {я никогда не читаю} «nunca leo». En español el «no» desaparece cuando «nadie» va delante; en ruso se queda.

{ни… ни} es «ni… ni»: {ни отец, ни мать не знают} «ni el padre ni la madre saben».

## El objeto negado

Tras un verbo negado, el objeto directo pasa a menudo del acusativo al genitivo: {любви не имею} «no tengo amor». El acusativo también es posible en el ruso de hoy.`),
  vocab: [
    V('не', 'не', 'no'),
    V('ни', 'ни', 'ni'),
    V('никогда', 'никогда', 'nunca'),
    V('нигде', 'нигде', 'en ninguna parte'),
    V('смерть', 'смерть', 'muerte'),
    V('ангел', 'ангел', 'ángel'),
    V('а', 'а', 'y, pero (contraste)'),
    V('но', 'но', 'pero'),
    V('уверен', 'уверен', 'seguro'),
  ],
  rules: [
    { n: '1', text: T('{не} va antes de la palabra negada.') },
    { n: '2', text: T('{никто}, {ничто}, {никогда} + {не} + verbo.') },
    { n: '3', text: T('{нет} «no hay» pide genitivo.') },
  ],
  notes: [
    { label: T('La preposición en medio'), text: T('{никто} y {ничто} se abren para recibir la preposición: {ни с кем} «con nadie», {ни в чём} «en nada».') },
  ],
  examples: [
    { text: 'Бога не видел никто никогда', translit: 'Boga ne videl nikto nikogda', gloss: T('A Dios nadie lo ha visto jamás.') },
    { text: 'а не имею любви, - то я ничто', translit: 'a ne imeyu lyubvi, - to ya nichto', gloss: T('Y si no tengo amor, nada soy.') },
    { text: 'ни смерть, ни жизнь, ни Ангелы', translit: 'ni smert’, ni zhizn’, ni Angelɨ', gloss: T('Ni muerte, ni vida, ni ángeles.') },
  ],
  tables: [
    { caption: T('Preguntas y negaciones'), head: [T('Pregunta'), T('Negación'), T('Sentido')], rows: [['кто', 'никто', T('nadie')], ['что', 'ничто', T('nada')], ['когда', 'никогда', T('nunca')], ['где', 'нигде', T('en ninguna parte')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nunca leo» es:'), options: [T('Я никогда читаю.'), T('Я никогда не читаю.'), T('Я ни читаю.')], answer: 1, explanation: T('{никогда} no elimina el {не} antes del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Никто ___ знает» («Nadie sabe»).'), answer: 'не', hint: T('Falta la segunda negación.'), explanation: T('Con {никто}, el verbo lleva también {не}.') },
    { kind: 'choose', prompt: T('En {не он сказал это}, ¿qué se niega?'), options: [T('que se dijo algo'), T('que haya sido él'), T('que él exista')], answer: 1, explanation: T('{не} está antes de {он}: alguien lo dijo, pero no él.') },
    { kind: 'match', prompt: T('Une la pregunta con su negación.'), pairs: [{ a: 'кто', b: 'никто' }, { a: 'что', b: 'ничто' }, { a: 'когда', b: 'никогда' }, { a: 'где', b: 'нигде' }], answer: [0, 1, 2, 3], explanation: T('El prefijo {ни-} convierte la palabra interrogativa en negación.') },
  ],
};
