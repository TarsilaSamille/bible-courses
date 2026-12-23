import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('ein, eine y kein'),
  subtitle: T('ein Mensch, eine Tür, kein Brot'),
  section: T('Los artículos'),
  bibleRef: ['LUK.15.11', 'LUK.1.37', 'MRK.4.40'],
  body: C(`«Un» y «una» son {ein} y {eine}. El masculino y el neutro usan {ein}: {ein Mann} «un hombre», {ein Kind} «un niño». El femenino usa {eine}: {eine Frau} «una mujer».

## En el objeto directo

Otra vez solo cambia el masculino: {Ich sehe einen Mann} «veo a un hombre». Pero {Ich sehe eine Frau}, {Ich sehe ein Kind}.

## No existe «unos»

{ein} no tiene plural. «Tengo hijos» es {Ich habe Kinder}, sin artículo.

## kein, la negación del nombre

Para negar un nombre con {ein} o sin artículo se usa {kein} «ningún»: {Das ist kein Brot} «esto no es pan», {Ich habe keinen Bruder} «no tengo hermano». {kein} lleva las mismas terminaciones que {ein} y también tiene plural: {keine Kinder}.

## nicht, para el resto

{nicht} «no» niega el verbo, el adjetivo o el nombre con artículo definido: {Er kommt nicht} «él no viene», {Das ist nicht der Vater} «este no es el padre».`),
  vocab: [
    V('ein', 'ein', 'un'),
    V('kein', 'kein', 'ningún'),
    V('nicht', 'nicht', 'no'),
    V('der Mann', 'Mann', 'hombre'),
    V('die Frau', 'Frau', 'mujer'),
    V('der Mensch', 'Mensch', 'ser humano'),
    V('der Bruder', 'Bruder', 'hermano'),
    V('das Brot', 'Brot', 'pan'),
    V('das Ding', 'Ding', 'cosa'),
    V('haben', 'haben', 'tener'),
  ],
  rules: [
    { n: '1', text: T('{ein} en masculino y neutro, {eine} en femenino.') },
    { n: '2', text: T('Objeto directo masculino: {einen}, {keinen}.') },
    { n: '3', text: T('{kein} niega el nombre con {ein} o sin artículo; {nicht} niega el resto.') },
  ],
  notes: [
    { label: T('Uno o ninguno'), text: T('{kein} es {ein} con una {k} delante. Si sabes la terminación de uno, sabes la del otro: {einen Weg}, {keinen Weg}.') },
  ],
  examples: [
    { text: 'Ein Mensch hatte zwei Söhne.', gloss: T('Un hombre tenía dos hijos.') },
    { text: 'Denn bei Gott ist kein Ding unmöglich.', gloss: T('Porque para Dios nada es imposible.') },
    { text: 'Ich habe eine Mutter und einen Bruder.', gloss: T('Tengo madre y un hermano.') },
    { text: 'Er hat kein Brot.', gloss: T('Él no tiene pan.') },
  ],
  tables: [
    { caption: T('ein y kein'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeto'), 'ein, kein', 'eine, keine', 'ein, kein', 'keine'], [T('objeto directo'), 'einen, keinen', 'eine, keine', 'ein, kein', 'keine'], [T('a quién (dativo)'), 'einem, keinem', 'einer, keiner', 'einem, keinem', 'keinen'], [T('de quién (genitivo)'), 'eines, keines', 'einer, keiner', 'eines, keines', 'keiner']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Esto no es pan» es:'), options: [T('Das ist keine Brot.'), T('Das ist kein Brot.'), T('Das ist keinen Brot.')], answer: 1, explanation: T('{Brot} es neutro, y el neutro usa {kein} sin terminación.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «un»: «Ich habe ___ Bruder» («Tengo un hermano»).'), answer: 'einen', hint: T('{Bruder} es masculino y objeto directo.'), explanation: T('En el objeto directo masculino, {ein} gana {-en}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «él no viene»?'), options: [T('Er kommt kein.'), T('Er kommt nicht.'), T('Er kein kommt.')], answer: 1, explanation: T('Aquí se niega el verbo, y para eso sirve {nicht}.') },
    { kind: 'match', prompt: T('Une el alemán con su sentido.'), pairs: [{ a: 'ein Kind', b: T('un niño') }, { a: 'kein Kind', b: T('ningún niño') }, { a: 'das Kind', b: T('el niño') }, { a: 'Kinder', b: T('niños') }], answer: [0, 1, 2, 3], explanation: T('El artículo definido señala a alguien conocido, {ein} presenta a alguien nuevo, {kein} niega.') },
  ],
};
