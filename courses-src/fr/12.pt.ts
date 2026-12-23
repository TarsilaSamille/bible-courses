import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Ser e ter: être e avoir'),
  subtitle: T('je suis, tu es; j’ai, tu as'),
  section: T('Os verbos'),
  bibleRef: ['MAT.5.14', 'PSA.23.4', 'JHN.14.2', 'ROM.12.20'],
  body: C(`São os dois verbos mais usados, e os dois são irregulares. Eles também servem para formar o passado e a passiva.

## O pronome é obrigatório

{je} «eu», {tu} «tu», {il} «ele», {elle} «ela», {nous} «nós», {vous} «vós, vocês», {ils} «eles», {elles} «elas». Em português se diz «sou»; em francês, {je suis}.

## être

{je suis}, {tu es}, {il est}, {nous sommes}, {vous êtes}, {ils sont}. Vale para «ser» e «estar»: {Dieu est amour} «Deus é amor», {tu es avec moi} «tu estás comigo».

## avoir

{j’ai}, {tu as}, {il a}, {nous avons}, {vous avez}, {ils ont}.

Usa-se {avoir}, como o nosso «ter», para fome, sede, medo e idade: {j’ai faim}, {j’ai soif}, {j’ai peur}, {j’ai vingt ans} «tenho vinte anos».

## Há e é

{il y a} é «há», no singular e no plural: {il y a un puits} «há um poço», {il y a plusieurs demeures} «há várias moradas». {c’est} é «é, isto é»: {c’est vrai} «é verdade».`),
  vocab: [
    V('être', 'être', 'ser, estar'),
    V('avoir', 'avoir', 'ter'),
    V('faim', 'faim', 'fome'),
    V('soif', 'soif', 'sede'),
    V('peur', 'peur', 'medo'),
    V('amour', 'amour', 'amor'),
    V('demeure', 'demeure', 'morada'),
    V('plusieurs', 'plusieurs', 'vários'),
    V('puits', 'puits', 'poço'),
    V('ici', 'ici', 'aqui'),
  ],
  rules: [
    { n: '1', text: T('{être}: suis, es, est, sommes, êtes, sont.') },
    { n: '2', text: T('{avoir}: ai, as, a, avons, avez, ont.') },
    { n: '3', text: T('{il y a} não muda no plural.') },
  ],
  notes: [
    { label: T('Um som decide'), text: T('{ils sont} «eles são» se diz com som de «s». {ils ont} «eles têm» se diz com som de «z», por causa da ligação.') },
  ],
  examples: [
    { text: 'Vous êtes la lumière du monde', gloss: T('Vós sois a luz do mundo.') },
    { text: 'car tu es avec moi', gloss: T('Porque tu estás comigo.') },
    { text: 'Il y a plusieurs demeures dans la maison de mon Père', gloss: T('Há várias moradas na casa de meu Pai.') },
    { text: 's’il a soif, donne-lui à boire', gloss: T('Se ele tem sede, dá-lhe de beber.') },
  ],
  tables: [
    { caption: T('être e avoir no presente'), head: [T('Pessoa'), 'être', 'avoir'], rows: [['je, j’', 'suis', 'ai'], ['tu', 'es', 'as'], ['il, elle', 'est', 'a'], ['nous', 'sommes', 'avons'], ['vous', 'êtes', 'avez'], ['ils, elles', 'sont', 'ont']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eles têm» é:'), options: [T('ils ont'), T('ils sont'), T('ils a')], answer: 0, explanation: T('{ont} é de {avoir}; {sont} é de {être}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Nous ___ enfants de Dieu» (être, presente).'), answer: 'sommes', hint: T('«Nós somos».'), explanation: T('{sommes} é a forma de «nós» de {être}.') },
    { kind: 'choose', prompt: T('Como se diz «tenho fome»?'), options: [T('J’ai faim'), T('Je suis faim'), T('Il y a faim')], answer: 0, explanation: T('Fome, sede, medo e idade usam {avoir}.') },
    { kind: 'match', prompt: T('Ligue a pessoa ao verbo.'), pairs: [{ a: 'je', b: 'suis' }, { a: 'tu', b: 'as' }, { a: 'nous', b: 'avons' }, { a: 'vous', b: 'êtes' }], answer: [0, 1, 2, 3], explanation: T('{suis} e {êtes} são de {être}; {as} e {avons} são de {avoir}.') },
  ],
};
