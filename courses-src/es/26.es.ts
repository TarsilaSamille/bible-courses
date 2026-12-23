import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Los demostrativos'),
  subtitle: T('este hombre, esa mujer, aquel día'),
  section: T('Los pronombres'),
  bibleRef: ['MAT.3.17', 'JHN.1.9', 'LUK.10.28', 'MRK.4.35'],
  body: C(`El demostrativo señala algo y dice a qué distancia está. Son tres distancias.

## Las tres distancias

{este} es lo que está cerca de quien habla, {aquí}. {ese} es lo que está cerca de quien escucha o un poco apartado, {ahí}. {aquel} es lo que está lejos de los dos, {allí}.

## Las formas

{este}, {esta}, {estos}, {estas}; {ese}, {esa}, {esos}, {esas}; {aquel}, {aquella}, {aquellos}, {aquellas}. {este} y {ese} terminan en {-e}, pero el plural hace {-os}.

## El neutro

{esto}, {eso}, {aquello} señalan una idea o una cosa sin nombrarla. No acompañan a un nombre: se dice {este libro}.

## En el tiempo

{este día} es hoy o ahora; {aquel día} es lejano, y por eso aparece tanto en los relatos.

## Palabras separadas

Tras una preposición no se unen: {en este}, {de aquel}. Ante {a} fuerte se mantiene el femenino: se dice «esta agua», aunque el artículo sea «el».`),
  vocab: [
    V('este', 'este', 'lo que está cerca de mí'),
    V('ese', 'ese', 'lo que está cerca de ti'),
    V('aquel', 'aquel', 'lo que está lejos de ambos'),
    V('esto', 'esto', 'esta cosa o idea'),
    V('eso', 'eso', 'esa cosa o idea'),
    V('ahí', 'ahí', 'en ese lugar'),
    V('allí', 'allí', 'en aquel lugar'),
    V('amado', 'amado', 'muy querido'),
    V('alumbrar', 'alumbrar', 'dar luz'),
    V('lado', 'lado', 'parte derecha o izquierda; orilla'),
  ],
  rules: [
    { n: '1', text: T('{este}: cerca de mí. {ese}: cerca de ti. {aquel}: lejos de los dos.') },
    { n: '2', text: T('Plural masculino: {estos}, {esos}, {aquellos}.') },
    { n: '3', text: T('{esto}, {eso}, {aquello} no acompañan a un nombre.') },
  ],
  notes: [
    { label: T('La tilde antigua'), text: T('En Biblias impresas verás {éste} y {ésta} cuando la palabra va sola. La ortografía actual recomienda escribirla sin tilde.') },
  ],
  examples: [
    { text: 'Este es mi Hijo amado', gloss: T('Aquí tienen al Hijo que tanto quiero.') },
    { text: 'Aquella luz verdadera, que alumbra a todo hombre', gloss: T('la claridad auténtica que llega a cada persona') },
    { text: 'haz esto, y vivirás', gloss: T('Si obras así, tendrás vida.') },
  ],
  tables: [
    { caption: T('Los demostrativos'), head: [T('Distancia'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [['aquí', 'este, estos', 'esta, estas', 'esto'], ['ahí', 'ese, esos', 'esa, esas', 'eso'], ['allí', 'aquel, aquellos', 'aquella, aquellas', 'aquello']] },
  ],
  exercise: { kind: 'choose', prompt: T('El libro está en la mano de quien habla. Esa persona dice:'), options: [T('aquel libro'), T('esto libro'), T('este libro')], answer: 2, explanation: T('Cerca de quien habla, {este}. {esto} es neutro y no acompaña a un nombre.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon en plural: «este hombre, ___ hombres».'), answer: 'estos', hint: T('La {-e} del singular no se mantiene.'), explanation: T('El plural de {este} es {estos}, con {o}.') },
    { kind: 'choose', prompt: T('En un relato de hace mucho tiempo, lo más propio para un día lejano es:'), options: [T('este día'), T('aquello día'), T('aquel día')], answer: 2, explanation: T('{aquel} marca distancia, también en el tiempo. {aquello} es neutro.') },
    { kind: 'match', prompt: T('Une el demostrativo con el lugar.'), pairs: [{ a: 'esta casa', b: 'aquí' }, { a: 'esa casa', b: 'ahí' }, { a: 'aquella casa', b: 'allí' }], answer: [0, 1, 2], explanation: T('Las tres series van en paralelo: cerca, algo apartado, lejos.') },
  ],
};
