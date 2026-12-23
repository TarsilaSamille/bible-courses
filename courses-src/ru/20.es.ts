import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('El futuro y la partícula бы'),
  subtitle: T('буду читать, прочитаю, прочитал бы'),
  section: T('El verbo: tiempo, modo y negación'),
  bibleRef: ['PSA.22.1', 'JHN.14.3', 'JHN.11.21'],
  body: C(`El futuro tiene dos formas, una para cada aspecto. La hipótesis se hace con una sola partícula.

## Futuro imperfectivo

Es {быть} en futuro más el infinitivo: {я буду читать} «voy a leer, estaré leyendo». Las formas son {буду}, {будешь}, {будет}, {будем}, {будете}, {будут}. Solo, {буду} es «seré, estaré».

## Futuro perfectivo

El perfectivo usa los finales del presente: {я прочитаю} «leeré hasta el final», {он скажет} «él dirá». No se combina con {буду}.

## La partícula {бы}

{бы} con el pasado dice lo que ocurriría: {он сказал бы} «él diría», {я хотел бы} «me gustaría». El verbo tiene la forma del pasado, pero la frase habla de una hipótesis, que puede ser pasada, presente o futura.

## Si

{если} con presente o futuro es condición posible: {если он придёт, я скажу} «si viene, lo diré». {если бы} con pasado es condición imaginada: {если бы он пришёл, я сказал бы} «si viniera, lo diría», o «si hubiera venido, lo habría dicho». El contexto decide.`),
  vocab: [
    V('бы', 'бы', 'partícula de la hipótesis'),
    V('буду', 'быть', 'seré, estaré'),
    V('нуждаться', 'нуждаться', 'tener necesidad'),
    V('умереть', 'умереть', 'morir'),
    V('ожить', 'ожить', 'volver a la vida'),
    V('опять', 'опять', 'de nuevo'),
    V('здесь', 'здесь', 'aquí'),
    V('место', 'место', 'lugar'),
    V('приготовить', 'приготовить', 'preparar'),
    V('если бы', 'если бы', 'si (hipótesis imaginada)'),
  ],
  rules: [
    { n: '1', text: T('Imperfectivo: {буду} + infinitivo. Perfectivo: finales del presente.') },
    { n: '2', text: T('{бы} + pasado: «haría, habría hecho».') },
    { n: '3', text: T('Condición posible: {если}. Condición imaginada: {если бы}.') },
  ],
  notes: [
    { label: T('Futuro tras {если}'), text: T('Al hablar de lo que vendrá, el ruso pone futuro también tras {если} y {когда}: {когда он придёт} es «cuando venga», literalmente «cuando vendrá».') },
  ],
  examples: [
    { text: 'я ни в чем не буду нуждаться', translit: 'ya ni v chem ne budu nuzhdat’sya', gloss: T('De nada tendré necesidad.') },
    { text: 'приду опять и возьму вас к Себе', translit: 'pridu opyat’ i voz’mu vas k Sebe', gloss: T('Vendré otra vez y os tomaré conmigo.') },
    { text: 'если бы Ты был здесь, не умер бы брат мой', translit: 'yesli bɨ Tɨ bɨl zdes’, ne umer bɨ brat moy', gloss: T('Si hubieras estado aquí, mi hermano no habría muerto.') },
  ],
  tables: [
    { caption: T('Los dos futuros'), head: [T('Persona'), 'читать', 'прочитать', 'прийти'], rows: [['я', 'буду читать', 'прочитаю', 'приду'], ['ты', 'будешь читать', 'прочитаешь', 'придёшь'], ['он, она', 'будет читать', 'прочитает', 'придёт'], ['мы', 'будем читать', 'прочитаем', 'придём'], ['вы', 'будете читать', 'прочитаете', 'придёте'], ['они', 'будут читать', 'прочитают', 'придут']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Diré» (una vez, acto completo) es:'), options: [T('я буду сказать'), T('я сказал'), T('я скажу')], answer: 2, explanation: T('{сказать} es perfectivo: el futuro usa los finales del presente, sin {буду}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {быть} en futuro: «мы ___ читать» («vamos a leer»).'), answer: 'будем', hint: T('Mismo final que {читаем}.'), explanation: T('«Nosotros» termina en {-ем}: {будем}.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {он сказал бы}?'), options: [T('él dijo'), T('él dirá'), T('él diría')], answer: 2, explanation: T('{бы} saca la frase de los hechos y la lleva a la hipótesis.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'я читал', b: T('yo leía') }, { a: 'я читаю', b: T('yo leo') }, { a: 'я прочитаю', b: T('leeré hasta el final') }, { a: 'я прочитал бы', b: T('yo leería hasta el final') }], answer: [0, 1, 2, 3], explanation: T('El pasado tiene {-л}; el perfectivo con finales de presente es futuro; {бы} marca la hipótesis.') },
  ],
};
