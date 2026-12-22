import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('La palabra yang'),
  subtitle: T('orang yang percaya, yang baru, yang kedua'),
  section: T('La frase'),
  bibleRef: ['JHN.3.16', 'MAT.5.3'],
  body: C(`{yang} une un nombre con la frase que lo describe, como nuestro «que»: {orang yang percaya} «la persona que cree».

## Una forma para todo

{yang} no cambia para gente, cosa, singular o plural, y vale por «que», «quien» y «el cual».

## Con adjetivo

Un solo adjetivo prescinde de {yang}: {rumah besar}. Con {yang} la cualidad se destaca y separa una cosa de las otras: {rumah yang besar} «la casa que es grande». Con dos cualidades es casi obligatorio: {suara yang besar dan nyaring}.

## Sin nombre delante

Solo, {yang} es «el que, lo que»: {yang baru} «el nuevo», {yang kedua} «el segundo», {yang percaya} «quien cree».

## Lo que no se puede

La frase tras {yang} trata al nombre como sujeto. Por eso «el libro que leí» usa la pasiva: {buku yang saya baca}, y no la forma con {meN-}.`),
  vocab: [
    V('yang', 'yang', 'que, el que'),
    V('percaya', 'percaya', 'creer'),
    V('setiap', 'setiap', 'todo, cada'),
    V('baru', 'baru', 'nuevo'),
    V('nyaring', 'nyaring', 'fuerte, sonoro'),
    V('miskin', 'miskin', 'pobre'),
    V('berbahagialah', 'bahagia', 'dichosos, bienaventurados'),
    V('kekal', 'kekal', 'eterno'),
  ],
  rules: [
    { n: '1', text: T('Nombre + {yang} + frase que describe.') },
    { n: '2', text: T('{yang} sin nombre delante = «el que», «lo que».') },
    { n: '3', text: T('Si el nombre es el objeto de la frase, usa la pasiva tras {yang}.') },
  ],
  notes: [
    { label: T('El ordinal'), text: T('«El segundo» es {yang kedua}, con {ke-}. {dua} sin {ke-} es solo «dos».') },
  ],
  examples: [
    { text: 'supaya setiap orang yang percaya kepada-Nya tidak binasa', gloss: T('para que todo el que cree en él no se pierda') },
    { text: 'Berbahagialah orang yang membawa damai', gloss: T('Dichosos los que trabajan por la paz.') },
    { text: 'Buku yang saya baca itu baik.', gloss: T('El libro que leí es bueno.') },
  ],
  tables: [
    { caption: T('yang en uso'), head: [T('Indonesio'), T('Sentido')], rows: [['orang yang miskin', T('la persona que es pobre')], ['yang percaya', T('quien cree')], ['hidup yang kekal', T('la vida eterna')], ['buku yang saya baca', T('el libro que leí')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «el libro que leí»?'), options: [T('buku yang saya membaca'), T('yang buku saya baca'), T('buku yang saya baca')], answer: 2, explanation: T('El libro es lo leído, así que la raíz va sin {meN-}: {saya baca}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «hidup ___ kekal» («la vida eterna»).'), answer: 'yang', hint: T('Une el nombre con la cualidad.'), explanation: T('{yang} destaca la cualidad: la vida que es eterna.') },
    { kind: 'choose', prompt: T('«El segundo» es:'), options: [T('yang dua'), T('dua yang'), T('yang kedua')], answer: 2, explanation: T('El ordinal necesita {ke-}: {kedua}, {ketiga}.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'yang baru', b: T('el nuevo') }, { a: 'yang percaya', b: T('quien cree') }, { a: 'setiap orang', b: T('cada persona') }], answer: [0, 1, 2], explanation: T('En las dos primeras, {yang} hace el papel del nombre que falta.') },
  ],
};
