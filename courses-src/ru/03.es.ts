import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Consonantes blandas y vocales débiles'),
  subtitle: T('мел, мель, вода, хлеб'),
  section: T('La escritura y los sonidos'),
  bibleRef: ['JHN.6.48', 'PSA.22.4'],
  body: C(`La escritura rusa dice casi todo sobre el sonido, si se conocen tres hábitos.

## Duras y blandas

La mayoría de las consonantes tiene dos versiones. La blanda se dice con el centro de la lengua levantado hacia el paladar, como si la acompañara una i muy breve. Es blanda la consonante que va antes de {е}, {ё}, {и}, {ю}, {я} o {ь}. Eso cambia el sentido: {мел} (mel) «tiza», {мель} (mel’) «banco de arena»; {угол} (ugol) «rincón», {уголь} (ugol’) «carbón».

{Ж}, {ш} y {ц} son duras en cualquier posición. {Ч}, {щ} y {й} son blandas.

## Vocal débil

Cada palabra tiene una sílaba fuerte. Fuera de ella, {о} suena como una a débil: {вода} (voda) se dice «vadá». Y {е} y {я} se acercan a la i: {земля} (zemlya) «tierra» suena «zimliá».

## Consonante final

Al final de la palabra, consonantes sonoras como {б}, {д}, {ж} pierden la voz ({м}, {н}, {л}, {р} no): {хлеб} (khleb) «pan» suena «khlep», {год} (god) «año» suena «got», {муж} (muzh) «marido» suena «mush». La escritura no cambia, y la transcripción sigue la escritura.`),
  vocab: [
    V('земля', 'земля', 'tierra'),
    V('хлеб', 'хлеб', 'pan'),
    V('год', 'год', 'año'),
    V('муж', 'муж', 'marido'),
    V('угол', 'угол', 'rincón, ángulo'),
    V('уголь', 'уголь', 'carbón'),
    V('путь', 'путь', 'camino'),
    V('зло', 'зло', 'mal'),
    V('что', 'что', 'qué; que'),
    V('народ', 'народ', 'pueblo'),
  ],
  rules: [
    { n: '1', text: T('Ante {е}, {ё}, {и}, {ю}, {я}, {ь} la consonante es blanda, menos {ж}, {ш}, {ц}.') },
    { n: '2', text: T('{О} sin fuerza suena como una a débil.') },
    { n: '3', text: T('Al final de la palabra, {б}, {в}, {д}, {ж}, {з} suenan {п}, {ф}, {т}, {ш}, {с}.') },
  ],
  notes: [
    { label: T('Tres lecturas para memorizar'), text: T('{что} se dice «shto». En {его} «de él», la {г} suena v: «yevó». {Бог} termina, por tradición, con el sonido de {х}.') },
  ],
  examples: [
    { text: 'Я есмь хлеб жизни', translit: 'Ya yesm’ khleb zhizni', gloss: T('Yo soy el pan de la vida.') },
    { text: 'не убоюсь зла', translit: 'ne uboyus’ zla', gloss: T('No temeré el mal.') },
    { text: 'Вот хлеб и вода.', translit: 'Vot khleb i voda.', gloss: T('Aquí hay pan y agua.') },
  ],
  tables: [
    { caption: T('Vocales y consonantes'), head: [T('Tras consonante dura'), T('Tras consonante blanda')], rows: [['а', 'я'], ['э', 'е'], ['ы', 'и'], ['о', 'ё'], ['у', 'ю']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué palabra termina en consonante blanda?'), options: [T('путь'), T('народ'), T('хлеб')], answer: 0, explanation: T('La {ь} final muestra que la {т} de {путь} es blanda.') },
  exercises: [
    { kind: 'fill', prompt: T('¿Con qué letra rusa se escribiría el sonido final de {год}? ___'), answer: 'т', hint: T('Al final de la palabra la consonante pierde la voz.'), explanation: T('La {д} final suena {т}: {год} se dice «got».') },
    { kind: 'choose', prompt: T('La sílaba fuerte de {вода} es la última. ¿Cómo suena la {о}?'), options: [T('una a débil'), T('una o larga'), T('u')], answer: 0, explanation: T('Fuera de la sílaba fuerte, {о} pierde su timbre y suena como a.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'мел', b: T('tiza') }, { a: 'мель', b: T('banco de arena') }, { a: 'угол', b: T('rincón') }, { a: 'уголь', b: T('carbón') }], answer: [0, 1, 2, 3], explanation: T('Solo la {ь} distingue cada par en la escritura.') },
  ],
};
