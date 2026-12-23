import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Adverbio, preposición, conjunción e interjección'),
  subtitle: T('mansamente, com, porque, ah!'),
  section: T('Las palabras y sus clases'),
  bibleRef: ['PSA.23.2', 'JHN.1.1', 'MAT.26.41'],
  body: C(`Estas cuatro clases son invariables: no tienen masculino, femenino ni plural.

## El adverbio

Modifica un verbo, un adjetivo u otro adverbio. Indica tiempo, {hoje} «hoy»; lugar, {ali} «allí»; modo, {mansamente} «mansamente»; negación, {não} «no»; intensidad, {muito} «muy». Por ser invariable, se dice {elas estão muito cansadas} «ellas están muy cansadas».

## La preposición

Une dos palabras y hace que la segunda dependa de la primera: {luz do mundo} «luz del mundo», {creio em Deus} «creo en Dios». Las más usadas son {a} «a», {com} «con», {de} «de», {em} «en», {para} «para», {por} «por», {sem} «sin» y {sobre} «sobre». Varias se juntan con el artículo: {de} + {o} da {do}, {em} + {a} da {na}, {por} + {o} da {pelo}.

## La conjunción

Une oraciones o palabras de la misma función: {vigiai e orai} «velad y orad». Puede sumar, {e} «y»; oponer, {mas} «pero»; explicar, {porque} «porque»; poner condición, {se} «si».

## La interjección

Expresa emoción en una sola palabra: {ah!}, {ai!} «¡ay!», {oh!}.

## Las locuciones

Dos o más palabras pueden valer por una: {de manhã} «por la mañana» vale por adverbio, {diante de} «delante de» por preposición, {para que} «para que» por conjunción.`),
  vocab: [
    V('advérbio', 'advérbio', 'adverbio'),
    V('preposição', 'preposição', 'preposición'),
    V('conjunção', 'conjunção', 'conjunción'),
    V('interjeição', 'interjeição', 'interjección'),
    V('mansamente', 'mansamente', 'mansamente'),
    V('vigiai', 'vigiar', 'velad'),
    V('tentação', 'tentação', 'tentación'),
    V('princípio', 'princípio', 'principio'),
    V('hoje', 'hoje', 'hoy'),
  ],
  rules: [
    { n: '1', text: T('El adverbio no concuerda: {muito cansadas}, {muito cansado}.') },
    { n: '2', text: T('La preposición hace que una palabra dependa de otra.') },
    { n: '3', text: T('La conjunción une oraciones o términos de la misma función.') },
  ],
  notes: [
    { label: T('Cuándo varía {muito}'), text: T('Ante sustantivo, {muito} no es adverbio, sino pronombre indefinido, y concuerda: {muita paz} «mucha paz», {muitas moradas} «muchas moradas». Junto a adjetivo o verbo queda {muito}.') },
  ],
  examples: [
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('Me guía mansamente a aguas tranquilas. El adverbio «mansamente» dice de qué modo guía; «a» es preposición.') },
    { text: 'No princípio, era o Verbo', gloss: T('En el principio era el Verbo. «No» es la preposición «em» unida al artículo «o».') },
    { text: 'Vigiai e orai, para que não entreis em tentação', gloss: T('Velad y orad, para que no entréis en tentación. «E» suma dos órdenes; «para que» indica la finalidad.') },
  ],
  tables: [
    { caption: T('Preposición con artículo'), head: [T('Preposición'), '+ o', '+ a', '+ os', '+ as'], rows: [['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['por', 'pelo', 'pela', 'pelos', 'pelas'], ['a', 'ao', 'à', 'aos', 'às']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Elas estão ___ cansadas» («Ellas están muy cansadas»).'), options: [T('muitas'), T('muita'), T('muito')], answer: 2, explanation: T('Junto al adjetivo {cansadas}, la palabra es adverbio y no varía.') },
  exercises: [
    { kind: 'fill', prompt: T('Junta {por} + {o}: «andou ___ vale» («anduvo por el valle»).'), answer: 'pelo', hint: T('Empieza como {pela}.'), explanation: T('{por} se une al artículo definido: {pelo}, {pela}, {pelos}, {pelas}.') },
    { kind: 'choose', prompt: T('En {vigiai e orai}, {e} es:'), options: [T('preposición'), T('adverbio'), T('conjunción')], answer: 2, explanation: T('Une dos oraciones sin que una dependa de la otra.') },
    { kind: 'match', prompt: T('Une la palabra con su clase.'), pairs: [{ a: 'ali', b: T('adverbio') }, { a: 'sem', b: T('preposición') }, { a: 'mas', b: T('conjunción') }, { a: 'ah!', b: T('interjección') }], answer: [0, 1, 2, 3], explanation: T('{ali} indica lugar, {sem} une dos nombres, {mas} opone y {ah!} expresa emoción.') },
  ],
};
