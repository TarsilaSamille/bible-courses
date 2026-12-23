import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('El orden de la frase'),
  subtitle: T('Heute hat er ein Buch gelesen'),
  section: T('El orden de la frase'),
  bibleRef: ['PSA.121.2', '1JN.4.16', 'MAT.5.14'],
  body: C(`La frase alemana parece difícil hasta que se nota dónde está el verbo conjugado. Son tres posiciones.

## En segundo: la frase común

Antes de él cabe un solo bloque: el sujeto, el tiempo, el lugar o el objeto. {Er liest heute}, {Heute liest er}. La pregunta con {wer}, {was}, {wo} es igual: {Wo wohnst du?}

## En primero: pregunta y orden

{Glaubst du das?} «¿crees esto?», {Komm!}

## Al final: la oración dependiente

{Ich weiß, dass er heute kommt}.

## El marco

Cuando hay dos partes de verbo, la conjugada queda en segundo y la otra cierra la frase: {Er hat gestern ein Buch gelesen}, {Er will heute kommen}, {Er steht früh auf}. Lo demás cabe dentro.

## La oración relativa

«Que, quien» se traduce por {der}, {die}, {das}, con el género del nombre anterior, tras una coma y con el verbo al final: {der Mann, der hier wohnt} «el hombre que vive aquí». El caso depende del papel en la nueva oración: {der Mann, den ich kenne} «el hombre que conozco».`),
  vocab: [
    V('früh', 'früh', 'temprano'),
    V('kaufen', 'kaufen', 'comprar'),
    V('fast', 'fast', 'casi'),
    V('aber', 'aber', 'pero'),
    V('oder', 'oder', 'o'),
    V('welcher', 'welcher', 'cuál, que'),
    V('die Hilfe', 'Hilfe', 'ayuda, socorro'),
    V('die Bibel', 'Bibel', 'Biblia'),
  ],
  rules: [
    { n: '1', text: T('Verbo conjugado: segundo en la frase común, primero en la pregunta de sí o no, último en la dependiente.') },
    { n: '2', text: T('Participio, infinitivo y partícula cierran la oración principal.') },
    { n: '3', text: T('Relativo: género del nombre anterior, caso según el papel en su oración.') },
  ],
  notes: [
    { label: T('El orden antiguo'), text: T('La Biblia de 1912 a veces deja algo después del verbo final: {Wir haben seinen Stern gesehen im Morgenland}. Hoy se diría {Wir haben seinen Stern im Morgenland gesehen}. También usa {welcher} y {welches} como relativos.') },
  ],
  examples: [
    { text: 'Meine Hilfe kommt von dem HERRN, der Himmel und Erde gemacht hat.', gloss: T('Mi socorro viene del Señor, que hizo el cielo y la tierra.') },
    { text: 'und wer in der Liebe bleibt, der bleibt in Gott', gloss: T('Y quien permanece en el amor permanece en Dios.') },
    { text: 'die Stadt, die auf einem Berge liegt', gloss: T('La ciudad que está sobre un monte.') },
    { text: 'Gestern hat meine Schwester ein Buch gekauft.', gloss: T('Ayer mi hermana compró un libro.') },
  ],
  tables: [
    { caption: T('El pronombre relativo'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeto'), 'der', 'die', 'das', 'die'], [T('objeto directo'), 'den', 'die', 'das', 'die'], [T('dativo'), 'dem', 'der', 'dem', 'denen'], [T('genitivo'), 'dessen', 'deren', 'dessen', 'deren']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase tiene hoy el orden correcto?'), options: [T('Gestern er hat ein Buch gelesen.'), T('Gestern hat er ein Buch gelesen.'), T('Gestern hat er gelesen ein Buch.')], answer: 1, explanation: T('{hat} queda en segundo lugar, y el participio cierra la frase.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el relativo: «der Mann, ___ ich kenne» («el hombre que conozco»).'), answer: 'den', hint: T('Tiene la forma del artículo; el hombre es objeto de {kenne}.'), explanation: T('Masculino por {Mann}, acusativo porque {ich} es el sujeto.') },
    { kind: 'choose', prompt: T('«El hombre que vive aquí» es:'), options: [T('der Mann, der wohnt hier'), T('der Mann, der hier wohnt'), T('der Mann, den hier wohnt')], answer: 1, explanation: T('El relativo es sujeto, por eso {der}, y el verbo va al final.') },
    { kind: 'match', prompt: T('Une el tipo de frase con la posición del verbo conjugado.'), pairs: [{ a: 'Heute kommt er.', b: T('segundo lugar') }, { a: 'Kommt er heute?', b: T('primer lugar') }, { a: '…, dass er heute kommt', b: T('último lugar') }], answer: [0, 1, 2], explanation: T('El mismo verbo {kommt} ocupa tres lugares, según el tipo de oración.') },
  ],
};
