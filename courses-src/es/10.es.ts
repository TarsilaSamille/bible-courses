import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El presente'),
  subtitle: T('amo, creo, vivo'),
  section: T('Los verbos'),
  bibleRef: ['JHN.11.26', 'MAT.6.12', '1JN.4.7'],
  body: C(`Los verbos españoles se dividen en tres familias, según el final del infinitivo, que es la forma del diccionario: {-ar}, {-er}, {-ir}. Se quita ese final y se pone el de la persona.

## Los finales

«Yo» termina en {-o} en las tres: {amo}, {creo}, {vivo}. «Tú» termina en {-s}: {amas}, {crees}, {vives}. «Ellos» termina en {-n}: {aman}, {creen}, {viven}. Las familias {-er} e {-ir} solo se separan en «nosotros» y «vosotros»: {creemos}, {vivimos}; {creéis}, {vivís}.

## El pronombre es opcional

El final ya dice quién actúa. {yo} y {tú} aparecen para destacar o contrastar: {yo creo}, aunque otros no lo hagan.

## Qué expresa

Lo habitual, {ama a Dios}; lo que ocurre ahora, {¿lloras?}; y a veces el futuro próximo: {mañana canto}.

## Negar

Basta poner {no} delante del verbo: {no creo}.`),
  vocab: [
    V('amar', 'amar', 'querer mucho'),
    V('creer', 'creer', 'tener fe; dar por cierto'),
    V('vivir', 'vivir', 'tener vida; habitar'),
    V('hablar', 'hablar', 'expresarse con palabras'),
    V('comer', 'comer', 'tomar alimento'),
    V('escribir', 'escribir', 'poner palabras en papel'),
    V('llorar', 'llorar', 'derramar lágrimas'),
    V('leer', 'leer', 'entender lo escrito'),
    V('perdonar', 'perdonar', 'no tener en cuenta una ofensa'),
    V('deuda', 'deuda', 'lo que se debe'),
  ],
  rules: [
    { n: '1', text: T('«Yo» en {-o}, «tú» en {-s}, «nosotros» en {-mos}, «ellos» en {-n}.') },
    { n: '2', text: T('{-ar} mantiene {a}; {-er} e {-ir} usan {e} en «tú, él, ellos».') },
    { n: '3', text: T('La negación es {no} delante del verbo.') },
  ],
  notes: [
    { label: T('vosotros y ustedes'), text: T('{vosotros amáis} se usa en España y en la Reina-Valera 1960. En América se dice {ustedes aman}, con la forma de «ellos».') },
  ],
  examples: [
    { text: '¿Crees esto?', gloss: T('¿Lo tienes por cierto?') },
    { text: 'como también nosotros perdonamos a nuestros deudores', gloss: T('igual que hacemos con quienes nos deben') },
    { text: 'Todo aquel que ama, es nacido de Dios', gloss: T('Quien tiene amor es hijo de Dios.') },
  ],
  tables: [
    { caption: T('El presente regular'), head: [T('Persona'), 'amar', 'creer', 'vivir'], rows: [['yo', 'amo', 'creo', 'vivo'], ['tú', 'amas', 'crees', 'vives'], ['él, ella, usted', 'ama', 'cree', 'vive'], ['nosotros', 'amamos', 'creemos', 'vivimos'], ['vosotros', 'amáis', 'creéis', 'vivís'], ['ellos, ustedes', 'aman', 'creen', 'viven']] },
  ],
  exercise: { kind: 'choose', prompt: T('La forma de {nosotros} de {escribir} es:'), options: [T('escribemos'), T('escribimos'), T('escriben')], answer: 1, explanation: T('Los verbos en {-ir} hacen «nosotros» en {-imos}. {-emos} es de los verbos en {-er}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ellos ___ en Dios» ({creer}, presente).'), answer: 'creen', hint: T('Tercera persona del plural.'), explanation: T('«Ellos» termina en {-n}: {cre-} + {-en}.') },
    { kind: 'choose', prompt: T('¿Quién actúa en {hablas}?'), options: [T('yo'), T('tú'), T('ellos')], answer: 1, explanation: T('La {-s} final es la marca de {tú}.') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'vivo', b: 'yo' }, { a: 'vivimos', b: 'nosotros' }, { a: 'vivís', b: 'vosotros' }, { a: 'viven', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo basta para reconocer la persona.') },
  ],
};
