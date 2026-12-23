import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('La concordancia'),
  subtitle: T('as santas obras, eles herdarão'),
  section: T('La flexión y la concordancia'),
  bibleRef: ['MAT.5.5', 'MAT.5.14', 'PSA.23.4'],
  body: C(`Concordar es tomar la misma forma. Hay dos casos: palabras que acompañan al nombre y el verbo que acompaña al sujeto.

## La concordancia nominal

Artículo, adjetivo, pronombre y numeral toman el género y el número del sustantivo: {as santas obras} «las santas obras», {os meus dois filhos} «mis dos hijos». Cuando un adjetivo se refiere a dos nombres de géneros distintos, el plural es masculino: {o pai e a mãe estão cansados} «el padre y la madre están cansados».

## La concordancia verbal

El verbo toma la persona y el número del sujeto: {eu creio} «yo creo», {tu crês} «tú crees», {eles creem} «ellos creen». Lo que vale es el núcleo: en {a voz dos profetas ecoa} «la voz de los profetas resuena», el núcleo es {voz}, singular.

## Sujeto compuesto

Antes del verbo pide plural: {o céu e a terra passarão} «el cielo y la tierra pasarán». Después del verbo acepta el plural o la concordancia con el núcleo más cercano: {passarão o céu e a terra} o {passará o céu e a terra}.

## El colectivo

{povo} «pueblo» y {multidão} «multitud» indican muchos, pero son singulares: {o povo creu} «el pueblo creyó».`),
  vocab: [
    V('concordância', 'concordância', 'concordancia'),
    V('gênero', 'gênero', 'género'),
    V('número', 'número', 'número'),
    V('povo', 'povo', 'pueblo'),
    V('multidão', 'multidão', 'multitud'),
    V('santas', 'santo', 'santas'),
    V('vara', 'vara', 'vara'),
    V('cajado', 'cajado', 'cayado'),
    V('consolam', 'consolar', 'consuelan'),
  ],
  rules: [
    { n: '1', text: T('Lo que acompaña al nombre toma su género y su número.') },
    { n: '2', text: T('El verbo concuerda con el núcleo del sujeto.') },
    { n: '3', text: T('Sujeto compuesto antes del verbo: verbo en plural.') },
  ],
  notes: [
    { label: T('Personas distintas'), text: T('Si el sujeto compuesto incluye {eu}, el verbo va en la forma de «nosotros»: {tu e eu cremos} «tú y yo creemos», {meu pai e eu cremos} «mi padre y yo creemos».') },
  ],
  examples: [
    { text: 'a tua vara e o teu cajado me consolam', gloss: T('Tu vara y tu cayado me consuelan. Sujeto compuesto, verbo en plural. Cada posesivo concuerda con su nombre.') },
    { text: 'eles herdarão a terra', gloss: T('Ellos heredarán la tierra. «Eles» es tercera persona del plural, y «herdarão» también.') },
    { text: 'Vós sois a luz do mundo', gloss: T('Vosotros sois la luz del mundo. «Sois» concuerda con «vós», no con «a luz».') },
  ],
  tables: [
    { caption: T('{crer} con cada sujeto'), head: [T('Sujeto'), T('Presente'), T('Pasado')], rows: [['eu', 'creio', 'cri'], ['tu', 'crês', 'creste'], ['ele, o povo', 'crê', 'creu'], ['nós', 'cremos', 'cremos'], ['vós', 'credes', 'crestes'], ['eles', 'creem', 'creram']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «O povo ___ na promessa» («El pueblo creyó en la promesa»).'), options: [T('creram'), T('creste'), T('creu')], answer: 2, explanation: T('{povo} indica muchas personas, pero es un nombre en singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {santo} en la forma correcta: «as ___ obras» («las santas obras»).'), answer: 'santas', hint: T('El nombre {obras} es femenino plural.'), explanation: T('El adjetivo toma el género y el número de {obras}.') },
    { kind: 'choose', prompt: T('Completa: «O pai e a mãe estão ___» («El padre y la madre están cansados»).'), options: [T('cansadas'), T('cansada'), T('cansados')], answer: 2, explanation: T('Con un nombre masculino y uno femenino, el adjetivo queda en masculino plural.') },
    { kind: 'match', prompt: T('Une el sujeto con el verbo.'), pairs: [{ a: 'eu', b: 'creio' }, { a: 'tu', b: 'crês' }, { a: 'o povo', b: 'crê' }, { a: 'os discípulos', b: 'creem' }], answer: [0, 1, 2, 3], explanation: T('Cada forma lleva la persona y el número de su sujeto.') },
  ],
};
