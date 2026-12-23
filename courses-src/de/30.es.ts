import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lo que sería: el Konjunktiv II'),
  subtitle: T('ich wäre, ich hätte, ich würde kommen'),
  section: T('Los verbos'),
  bibleRef: ['JHN.11.21', 'JHN.4.10', '1CO.13.2'],
  body: C(`El {Konjunktiv II} habla de lo que no es real: hipótesis, deseos y peticiones amables.

## Las formas más usadas

Se parte del pasado y se pone diéresis: {ich war} da {ich wäre} «yo sería, yo fuera»; {ich hatte} da {ich hätte} «yo tendría, yo tuviera»; {ich konnte} da {ich könnte} «yo podría, yo pudiera». Para los otros verbos se usa en general {würde} con infinitivo: {ich würde kommen} «yo vendría».

## La condición

{Wenn ich Zeit hätte, würde ich kommen} «si yo tuviera tiempo, vendría». Las dos partes van en esta forma. Sin {wenn}, el verbo pasa delante: {Hätte ich Zeit, würde ich kommen}.

## Lo que no ocurrió

{hätte} o {wäre} más participio: {Wenn du hier gewesen wärst, wäre er nicht gestorben} «si hubieras estado aquí, él no habría muerto».

## Amabilidad

{Ich hätte gern Wasser} «quisiera agua». {Könnten Sie mir helfen?} «¿podría usted ayudarme?»

## Formas literarias

Los textos cuidados usan también {er gäbe} «él daría», {er käme} «él vendría», sin {würde}.`),
  vocab: [
    V('wäre', 'sein', 'sería, fuera'),
    V('hätte', 'haben', 'tendría, tuviera'),
    V('würde', 'werden', 'auxiliar del condicional'),
    V('könnte', 'können', 'podría'),
    V('gäbe', 'geben', 'daría'),
    V('der Diener', 'Diener', 'siervo'),
    V('kämpfen', 'kämpfen', 'luchar'),
    V('krank', 'krank', 'enfermo'),
    V('die Gabe', 'Gabe', 'don, regalo'),
  ],
  rules: [
    { n: '1', text: T('{war} da {wäre}, {hatte} da {hätte}, {konnte} da {könnte}.') },
    { n: '2', text: T('Otros verbos: {würde} + infinitivo al final.') },
    { n: '3', text: T('Condición irreal: las dos partes en {Konjunktiv II}.') },
  ],
  notes: [
    { label: T('Konjunktiv I'), text: T('Hay otra forma, sacada del infinitivo: {er komme}, {er sei}, {er habe}. Cuenta lo que otro dijo y expresa un deseo solemne: {Friede sei mit euch!} «¡paz sea con vosotros!» (Juan 20:26). En 1 Corintios 13:2, {der Liebe} es un genitivo antiguo; hoy se diría {hätte die Liebe nicht}.') },
  ],
  examples: [
    { text: 'HERR, wärest du hier gewesen, mein Bruder wäre nicht gestorben!', gloss: T('¡Señor, si hubieras estado aquí, mi hermano no habría muerto!') },
    { text: 'und er gäbe dir lebendiges Wasser', gloss: T('Y él te daría agua viva.') },
    { text: 'und hätte der Liebe nicht, so wäre ich nichts', gloss: T('Y no tuviera amor, nada sería.') },
    { text: 'Wenn ich krank wäre, würde ich schlafen.', gloss: T('Si estuviera enfermo, dormiría.') },
  ],
  tables: [
    { caption: T('Del pasado al Konjunktiv II'), head: [T('Verbo'), T('Pasado'), 'ich, er', 'du', 'wir, sie'], rows: [['sein', 'war', 'wäre', 'wärst', 'wären'], ['haben', 'hatte', 'hätte', 'hättest', 'hätten'], ['werden', 'wurde', 'würde', 'würdest', 'würden'], ['können', 'konnte', 'könnte', 'könntest', 'könnten']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Si yo tuviera tiempo, vendría» es:'), options: [T('Wenn ich Zeit hätte, würde ich kommen.'), T('Wenn ich Zeit hatte, würde ich kommen.'), T('Wenn ich hätte Zeit, würde ich kommen.')], answer: 0, explanation: T('La diéresis separa el irreal {hätte} del pasado {hatte}, y {wenn} lleva el verbo al final.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {sein}: «Wenn ich ein König ___, würde ich dir helfen» («Si yo fuera rey, te ayudaría»).'), answer: 'wäre', hint: T('Pasado de {sein} con diéresis y {-e}.'), explanation: T('Es una hipótesis: {war} pasa a {wäre}.') },
    { kind: 'choose', prompt: T('¿Cuál es una petición amable?'), options: [T('Ich hätte gern Wasser.'), T('Ich hatte Wasser.'), T('Ich habe Wasser.')], answer: 0, explanation: T('{hätte gern} es el modo común de pedir con amabilidad; los otros solo cuentan un hecho.') },
    { kind: 'match', prompt: T('Une lo real con lo irreal.'), pairs: [{ a: 'ich bin', b: 'ich wäre' }, { a: 'ich habe', b: 'ich hätte' }, { a: 'ich kann', b: 'ich könnte' }, { a: 'ich komme', b: 'ich würde kommen' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros tienen forma propia de uso diario; {kommen} se sirve de {würde}.') },
  ],
};
