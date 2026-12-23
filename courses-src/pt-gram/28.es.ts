import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Lectura: el Padrenuestro y los términos accesorios'),
  subtitle: T('O pão nosso de cada dia dá-nos hoje'),
  section: T('La oración y sus términos'),
  bibleRef: ['MAT.6.9-13', 'LUK.1.32'],
  body: C(`Mateo 6.9-13 muestra bien los adjuntos, el vocativo y el orden libre de la frase.

## El vocativo

{Pai nosso, que estás nos céus} «Padre nuestro, que estás en los cielos» llama a Dios. No es sujeto ni objeto: queda fuera de la estructura de la oración.

## Sujetos después del verbo

En {venha o teu Reino} «venga tu Reino», ¿qué debe venir? {o teu Reino} es el sujeto. En {santificado seja o teu nome} «santificado sea tu nombre» y {seja feita a tua vontade} «hágase tu voluntad», la voz es pasiva, y el sujeto también va después.

## El objeto delante

{O pão nosso de cada dia dá-nos hoje} «Danos hoy nuestro pan de cada día» empieza por el objeto directo. El sujeto es oculto, {tu}. {nos} es objeto indirecto. {hoje} es adjunto adverbial de tiempo.

## Los adjuntos adnominales

Dentro del objeto, el núcleo es {pão}. {o}, {nosso} y {de cada dia} giran en torno a él: son adjuntos adnominales.

## La aposición

El Padrenuestro no tiene aposición. Lucas 1.32 sí: {o trono de Davi, seu pai} «el trono de David, su padre». {seu pai} explica quién es David.`),
  vocab: [
    V('pai', 'pai', 'padre'),
    V('céus', 'céu', 'cielos'),
    V('santificado', 'santificar', 'santificado'),
    V('venha', 'vir', 'venga'),
    V('reino', 'reino', 'reino'),
    V('vontade', 'vontade', 'voluntad'),
    V('dívida', 'dívida', 'deuda'),
    V('trono', 'trono', 'trono'),
    V('nome', 'nome', 'nombre'),
  ],
  rules: [
    { n: '1', text: T('Adjunto adnominal: acompaña a un sustantivo. Adjunto adverbial: da la circunstancia del verbo.') },
    { n: '2', text: T('La aposición explica un nombre y en general va entre comas.') },
    { n: '3', text: T('El vocativo llama y no pertenece al sujeto ni al predicado.') },
  ],
  notes: [
    { label: T('{nos} y {nós} en el texto'), text: T('En {perdoa-nos as nossas dívidas, assim como nós perdoamos} «perdónanos nuestras deudas, así como nosotros perdonamos», {nos} completa el verbo y {nós}, con acento, es el sujeto. {perdoamos} está en presente de indicativo.') },
  ],
  examples: [
    { text: 'Pai nosso, que estás nos céus', gloss: T('Padre nuestro, que estás en los cielos. Vocativo; «nosso» es adjunto adnominal de «Pai».') },
    { text: 'O pão nosso de cada dia dá-nos hoje', gloss: T('Danos hoy nuestro pan de cada día. Objeto directo antes del verbo; «hoje» es adjunto adverbial.') },
    { text: 'lhe dará o trono de Davi, seu pai', gloss: T('Le dará el trono de David, su padre. «Seu pai» es aposición de «Davi».') },
  ],
  tables: [
    { caption: T('Mateo 6, término a término'), head: [T('Palabras'), T('Función')], rows: [['Pai nosso', T('vocativo')], ['o teu Reino', T('sujeto de «venha»')], ['a tua vontade', T('sujeto de «seja feita»')], ['o pão nosso de cada dia', T('objeto directo de «dá»')], ['hoje', T('adjunto adverbial de tiempo')], ['na terra', T('adjunto adverbial de lugar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {venha o teu Reino}, {o teu Reino} es:'), options: [T('vocativo'), T('sujeto'), T('objeto directo')], answer: 1, explanation: T('Es el Reino lo que debe venir. El sujeto está después del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('El sujeto oculto de {livra-nos do mal} «líbranos del mal» es el pronombre ___.'), answer: 'tu', hint: T('Quien ora se dirige a una sola persona, en segunda del singular.'), explanation: T('{livra} es el imperativo de {tu}. Con {vós} sería {livrai}.') },
    { kind: 'choose', prompt: T('En {o pão nosso}, {nosso} es:'), options: [T('aposición'), T('adjunto adnominal'), T('objeto indirecto')], answer: 1, explanation: T('El posesivo acompaña al sustantivo {pão}, dentro del mismo término.') },
    { kind: 'match', prompt: T('Une las palabras con su función.'), pairs: [{ a: 'hoje (dá-nos hoje)', b: T('adjunto adverbial') }, { a: 'de cada dia (pão de cada dia)', b: T('adjunto adnominal') }, { a: 'seu pai (Davi, seu pai)', b: T('aposición') }, { a: 'Pai nosso (Pai nosso, livra-nos)', b: T('vocativo') }], answer: [0, 1, 2, 3], explanation: T('{hoje} se une al verbo; {de cada dia} y {seu pai} se unen a nombres; {Pai nosso} llama.') },
  ],
};
