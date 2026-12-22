import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Cambiar el orden para destacar'),
  subtitle: T('Akulah jalan; menangislah Yesus; -nya, pun'),
  section: T('La frase'),
  bibleRef: ['JHN.8.12', 'JHN.11.35', 'GEN.1.3'],
  body: C(`Sujeto, verbo, objeto es el orden neutro. Pero el indonesio pone delante lo que quiere destacar.

## El predicado delante

En la narración el verbo puede ir antes del sujeto, con {-lah}: {menangislah Yesus} «Jesús lloró», {berfirmanlah Allah} «dijo Dios». Es estilo de contar historias.

## -lah en el pronombre

{Akulah} es «soy yo quien»: {Akulah terang dunia} no es solo «soy luz», sino «yo soy la luz del mundo», con peso en «yo». Las imágenes de Juan, como «yo soy el pan, la luz, la puerta, el camino», usan esta forma.

## El tema delante

Se puede anunciar el tema y luego hablar de él con {-nya}: {orang itu, namanya Yohanes} «aquel hombre, su nombre es Juan».

## También

{juga} «también» va después de la palabra: {saya juga} «yo también». {pun} es parecido, en estilo escrito: {Ia pun bangun} «entonces él se levantó».`),
  vocab: [
    V('menangislah', 'tangis', 'lloró (con énfasis)'),
    V('berfirmanlah', 'firman', 'dijo (Dios)'),
    V('Akulah', 'aku', 'soy yo quien'),
    V('dunia', 'dunia', 'mundo'),
    V('juga', 'juga', 'también'),
    V('pun', 'pun', 'también; entonces'),
    V('bangun', 'bangun', 'levantarse, despertar'),
    V('orang itu', 'orang', 'aquella persona'),
  ],
  rules: [
    { n: '1', text: T('Orden neutro: sujeto, verbo, objeto.') },
    { n: '2', text: T('Lo que va primero con {-lah} es lo que se destaca.') },
    { n: '3', text: T('{juga} y {pun} siguen a la palabra a la que se refieren.') },
  ],
  notes: [
    { label: T('Ingin'), text: T('No todo final es sufijo. {ingin} «desear» es una palabra entera, y {dan}, {makan}, {jalan} no llevan {-an}.') },
  ],
  examples: [
    { text: 'Akulah terang dunia', gloss: T('Yo soy la luz del mundo.') },
    { text: 'Maka menangislah Yesus.', gloss: T('Y Jesús lloró.') },
    { text: 'Berfirmanlah Allah: “Jadilah terang.”', gloss: T('Dijo Dios: «Sea la luz».') },
  ],
  tables: [
    { caption: T('Neutro y con énfasis'), head: [T('Neutro'), T('Con énfasis')], rows: [['Yesus menangis', 'menangislah Yesus'], ['Allah berfirman', 'berfirmanlah Allah'], ['Aku adalah terang', 'Akulah terang']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Akulah terang dunia}, el énfasis está en:'), options: [T('«luz»'), T('«yo»'), T('«mundo»')], answer: 1, explanation: T('{-lah} se une a la palabra destacada, aquí {Aku}.') },
  exercises: [
    { kind: 'fill', prompt: T('Destaca el verbo: «Maka ___ Yesus» («y Jesús lloró», de menangis).'), answer: 'menangislah', hint: T('Une -lah al verbo.'), explanation: T('El verbo pasa delante y recibe {-lah}. Es Juan 11:35.') },
    { kind: 'choose', prompt: T('«Yo también» es:'), options: [T('juga saya itu'), T('saya juga'), T('saya dan')], answer: 1, explanation: T('{juga} va después de la palabra que acompaña.') },
    { kind: 'match', prompt: T('Une la frase neutra con la destacada.'), pairs: [{ a: 'Yesus menangis', b: 'menangislah Yesus' }, { a: 'Allah berfirman', b: 'berfirmanlah Allah' }, { a: 'hari datang', b: 'datanglah hari' }], answer: [0, 1, 2], explanation: T('En las tres el verbo pasó delante con {-lah}.') },
  ],
};
