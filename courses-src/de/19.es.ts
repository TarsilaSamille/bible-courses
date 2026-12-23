import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbos que aparecen en cada página'),
  subtitle: T('haben, werden, wissen, gehen, tun'),
  section: T('Los verbos'),
  bibleRef: ['REV.21.5', 'JHN.14.5', 'JHN.13.35'],
  body: C(`Ya conoces {sein}. Estos verbos lo acompañan en casi todo texto.

## haben

{ich habe}, {du hast}, {er hat}, {wir haben}, {ihr habt}, {sie haben}. Como en español, se usa «tener» con {Hunger} «hambre», {Durst} «sed» y {Angst} «miedo»: {Ich habe Hunger} «tengo hambre».

## werden

{ich werde}, {du wirst}, {er wird}, {wir werden}, {ihr werdet}, {sie werden}. Solo, es «llegar a ser, volverse»: {Es wird Nacht} «anochece». Más adelante formará el futuro y la pasiva.

## wissen y kennen

{wissen} es saber un hecho: {ich weiß}, {du weißt}, {er weiß}, {wir wissen}. {kennen} es conocer a una persona o un lugar: {Ich kenne Maria}. Es la misma división de «saber» y «conocer».

## tun y machen

Los dos son «hacer». {machen} es más común, sobre todo para producir algo: {Brot machen}. {tun} habla del actuar en general: {Gutes tun} «hacer el bien». Presente: {ich tue}, {du tust}, {er tut}, {wir tun}.

## gehen, kommen, sagen

Son regulares en presente: {er geht}, {er kommt}, {er sagt}.`),
  vocab: [
    V('wissen', 'wissen', 'saber'),
    V('gehen', 'gehen', 'ir'),
    V('sagen', 'sagen', 'decir'),
    V('tun', 'tun', 'hacer, actuar'),
    V('machen', 'machen', 'hacer'),
    V('der Hunger', 'Hunger', 'hambre'),
    V('der Durst', 'Durst', 'sed'),
    V('die Angst', 'Angst', 'miedo'),
    V('siehe', 'sehen', 'he aquí, mira'),
    V('wo', 'wo', 'dónde'),
  ],
  rules: [
    { n: '1', text: T('{haben}: {habe}, {hast}, {hat}, {haben}, {habt}, {haben}.') },
    { n: '2', text: T('{werden}: {werde}, {wirst}, {wird}, {werden}, {werdet}, {werden}.') },
    { n: '3', text: T('Un hecho: {wissen}. Una persona o un lugar: {kennen}.') },
  ],
  notes: [
    { label: T('Un verbo sin -t'), text: T('{ich weiß} y {er weiß} son iguales, sin terminación. Lo mismo pasará con los verbos modales, como {ich kann}, {er kann} «puedo, puede». En Juan 13:35, {so} es una forma antigua de decir «si»; hoy, {wenn}.') },
  ],
  examples: [
    { text: 'Siehe, ich mache alles neu!', gloss: T('¡Mira, yo hago todo nuevo!') },
    { text: 'HERR, wir wissen nicht, wo du hin gehst', gloss: T('Señor, no sabemos adónde vas.') },
    { text: 'so ihr Liebe untereinander habt', gloss: T('Si tenéis amor los unos por los otros.') },
    { text: 'Er hat Hunger und macht Brot.', gloss: T('Él tiene hambre y hace pan.') },
  ],
  tables: [
    { caption: T('Cuatro verbos en presente'), head: [T('Persona'), 'haben', 'werden', 'wissen', 'tun'], rows: [['ich', 'habe', 'werde', 'weiß', 'tue'], ['du', 'hast', 'wirst', 'weißt', 'tust'], ['er, sie, es', 'hat', 'wird', 'weiß', 'tut'], ['wir', 'haben', 'werden', 'wissen', 'tun'], ['ihr', 'habt', 'werdet', 'wisst', 'tut'], ['sie, Sie', 'haben', 'werden', 'wissen', 'tun']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Yo sé» es:'), options: [T('ich wissen'), T('ich weiß'), T('ich weißt')], answer: 1, explanation: T('Con {ich}, {wissen} pasa a {weiß}, sin terminación.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {haben}: «Er ___ Hunger» («Él tiene hambre»).'), answer: 'hat', hint: T('La {b} del infinitivo desaparece.'), explanation: T('{du hast} y {er hat} pierden la {b}.') },
    { kind: 'choose', prompt: T('«Conozco a María» es:'), options: [T('Ich weiß Maria.'), T('Ich kenne Maria.'), T('Ich habe Maria.')], answer: 1, explanation: T('Para personas se usa {kennen}; {wissen} es para hechos.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'gehen', b: T('ir') }, { a: 'kommen', b: T('venir') }, { a: 'sagen', b: T('decir') }, { a: 'werden', b: T('llegar a ser') }], answer: [0, 1, 2, 3], explanation: T('{werden} parece una forma de futuro, pero solo significa «llegar a ser».') },
  ],
};
