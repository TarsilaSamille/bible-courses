import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('El Präteritum, el pasado de la narración'),
  subtitle: T('er kam, er sagte, es ward Licht'),
  section: T('Los verbos'),
  bibleRef: ['LUK.15.20', 'JHN.1.14', 'GEN.1.3'],
  body: C(`En las historias escritas, el pasado común es el {Präteritum}, de una sola palabra. Es el tiempo de casi toda narración bíblica.

## Las terminaciones

Los débiles añaden {-te}: {ich sagte}, {du sagtest}, {er sagte}, {wir sagten}, {ihr sagtet}, {sie sagten}. Los fuertes usan la segunda forma: {ich kam}, {du kamst}, {er kam}, {wir kamen}, {ihr kamt}, {sie kamen}. En los dos grupos, {ich} y {er} son iguales.

## También en el habla

Algunos verbos prefieren este pasado incluso en la conversación: {ich war} «yo era, yo estaba», {ich hatte} «yo tenía», {ich konnte} «yo podía», {ich musste} «yo tenía que».

## Un pasado para dos nuestros

{Er kam} puede ser «él vino» o «él venía». El contexto decide.

## ward

La Biblia de 1912 usa {ward} en singular donde hoy se dice {wurde}, pasado de {werden}: {es ward Licht} «hubo luz, se hizo la luz».

## als y wenn

Para un momento o período único en el pasado, «cuando» es {als}: {Als er kam, schlief ich} «cuando él vino, yo dormía». Para lo que se repetía, {wenn}.`),
  vocab: [
    V('war', 'sein', 'era, estaba'),
    V('hatte', 'haben', 'tenía'),
    V('wurde', 'werden', 'llegó a ser'),
    V('ward', 'werden', 'llegó a ser (forma antigua)'),
    V('konnte', 'können', 'podía, pudo'),
    V('als', 'als', 'cuando (una vez, en el pasado)'),
    V('wenn', 'wenn', 'cuando; si'),
    V('das Fleisch', 'Fleisch', 'carne'),
    V('küssen', 'küssen', 'besar'),
    V('sich aufmachen', 'aufmachen', 'ponerse en camino'),
  ],
  rules: [
    { n: '1', text: T('Débil: raíz + {-te}: {er sagte}. Fuerte: vocal nueva, sin terminación: {er kam}.') },
    { n: '2', text: T('{ich} y {er} tienen la misma forma en el pasado.') },
    { n: '3', text: T('{als} para una vez en el pasado; {wenn} para lo que se repite.') },
  ],
  notes: [
    { label: T('da en lugar de als'), text: T('En la Biblia de 1912, «cuando» aparece muchas veces como {da}: {da Jesus kam} «cuando vino Jesús» (Juan 20:24). Al comienzo de una oración principal, {da} es «entonces».') },
  ],
  examples: [
    { text: 'Und er machte sich auf und kam zu seinem Vater.', gloss: T('Y se puso en camino y vino a su padre.') },
    { text: 'Und das Wort ward Fleisch und wohnte unter uns', gloss: T('Y la Palabra se hizo carne y habitó entre nosotros.') },
    { text: 'Und Gott sprach: Es werde Licht! und es ward Licht.', gloss: T('Y Dios dijo: ¡Haya luz! Y hubo luz.') },
    { text: 'Als ich jung war, wohnte ich hier.', gloss: T('Cuando era joven, vivía aquí.') },
  ],
  tables: [
    { caption: T('El Präteritum'), head: [T('Persona'), 'sagen', 'kommen', 'sein', 'haben', 'werden'], rows: [['ich', 'sagte', 'kam', 'war', 'hatte', 'wurde'], ['du', 'sagtest', 'kamst', 'warst', 'hattest', 'wurdest'], ['er, sie, es', 'sagte', 'kam', 'war', 'hatte', 'wurde'], ['wir', 'sagten', 'kamen', 'waren', 'hatten', 'wurden'], ['ihr', 'sagtet', 'kamt', 'wart', 'hattet', 'wurdet'], ['sie, Sie', 'sagten', 'kamen', 'waren', 'hatten', 'wurden']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el pasado correcto de {kommen}?'), options: [T('er kamt'), T('er kam'), T('er kommte')], answer: 1, explanation: T('Verbo fuerte: con {er} no hay terminación en el pasado.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {sagen} en Präteritum: «Er ___ nichts» («Él no dijo nada»).'), answer: 'sagte', hint: T('Verbo débil.'), explanation: T('A los débiles se añade {-te}, y la vocal queda.') },
    { kind: 'choose', prompt: T('¿Qué forma de hoy corresponde a {ward} en {es ward Licht}?'), options: [T('war'), T('wurde'), T('wird')], answer: 1, explanation: T('{ward} es pasado de {werden}. {war} se le parece, pero viene de {sein}.') },
    { kind: 'match', prompt: T('Une el presente con el pasado.'), pairs: [{ a: 'er ist', b: 'er war' }, { a: 'er hat', b: 'er hatte' }, { a: 'er wird', b: 'er wurde' }, { a: 'er kann', b: 'er konnte' }], answer: [0, 1, 2, 3], explanation: T('Son cuatro verbos muy frecuentes, usados en este pasado también en la conversación.') },
  ],
};
