import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Ser y tener: être y avoir'),
  subtitle: T('je suis, tu es; j’ai, tu as'),
  section: T('Los verbos'),
  bibleRef: ['MAT.5.14', 'PSA.23.4', 'JHN.14.2', 'ROM.12.20'],
  body: C(`Son los dos verbos más usados, y los dos son irregulares. También sirven para formar el pasado y la pasiva.

## El pronombre es obligatorio

{je} «yo», {tu} «tú», {il} «él», {elle} «ella», {nous} «nosotros», {vous} «vosotros, ustedes», {ils} «ellos», {elles} «ellas». En español se dice «soy»; en francés, {je suis}.

## être

{je suis}, {tu es}, {il est}, {nous sommes}, {vous êtes}, {ils sont}. Vale para «ser» y «estar»: {Dieu est amour} «Dios es amor», {tu es avec moi} «tú estás conmigo».

## avoir

{j’ai}, {tu as}, {il a}, {nous avons}, {vous avez}, {ils ont}.

Se usa {avoir}, como nuestro «tener», para hambre, sed, miedo y edad: {j’ai faim}, {j’ai soif}, {j’ai peur}, {j’ai vingt ans} «tengo veinte años».

## Hay y es

{il y a} es «hay», en singular y en plural: {il y a un puits} «hay un pozo», {il y a plusieurs demeures} «hay varias moradas». {c’est} es «es, esto es»: {c’est vrai} «es verdad».`),
  vocab: [
    V('être', 'être', 'ser, estar'),
    V('avoir', 'avoir', 'tener'),
    V('faim', 'faim', 'hambre'),
    V('soif', 'soif', 'sed'),
    V('peur', 'peur', 'miedo'),
    V('amour', 'amour', 'amor'),
    V('demeure', 'demeure', 'morada'),
    V('plusieurs', 'plusieurs', 'varios'),
    V('puits', 'puits', 'pozo'),
    V('ici', 'ici', 'aquí'),
  ],
  rules: [
    { n: '1', text: T('{être}: suis, es, est, sommes, êtes, sont.') },
    { n: '2', text: T('{avoir}: ai, as, a, avons, avez, ont.') },
    { n: '3', text: T('{il y a} no cambia en plural.') },
  ],
  notes: [
    { label: T('Un sonido decide'), text: T('{ils sont} «ellos son» se dice con «s». {ils ont} «ellos tienen» se dice con la «z» francesa, una «s» con vibración, por el enlace.') },
  ],
  examples: [
    { text: 'Vous êtes la lumière du monde', gloss: T('Vosotros sois la luz del mundo.') },
    { text: 'car tu es avec moi', gloss: T('Porque tú estás conmigo.') },
    { text: 'Il y a plusieurs demeures dans la maison de mon Père', gloss: T('Hay varias moradas en la casa de mi Padre.') },
    { text: 's’il a soif, donne-lui à boire', gloss: T('Si tiene sed, dale de beber.') },
  ],
  tables: [
    { caption: T('être y avoir en presente'), head: [T('Persona'), 'être', 'avoir'], rows: [['je, j’', 'suis', 'ai'], ['tu', 'es', 'as'], ['il, elle', 'est', 'a'], ['nous', 'sommes', 'avons'], ['vous', 'êtes', 'avez'], ['ils, elles', 'sont', 'ont']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ellos tienen» es:'), options: [T('ils ont'), T('ils sont'), T('ils a')], answer: 0, explanation: T('{ont} es de {avoir}; {sont} es de {être}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Nous ___ enfants de Dieu» (être, presente).'), answer: 'sommes', hint: T('«Nosotros somos».'), explanation: T('{sommes} es la forma de «nosotros» de {être}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «tengo hambre»?'), options: [T('J’ai faim'), T('Je suis faim'), T('Il y a faim')], answer: 0, explanation: T('Hambre, sed, miedo y edad usan {avoir}.') },
    { kind: 'match', prompt: T('Une la persona con el verbo.'), pairs: [{ a: 'je', b: 'suis' }, { a: 'tu', b: 'as' }, { a: 'nous', b: 'avons' }, { a: 'vous', b: 'êtes' }], answer: [0, 1, 2, 3], explanation: T('{suis} y {êtes} son de {être}; {as} y {avons} son de {avoir}.') },
  ],
};
