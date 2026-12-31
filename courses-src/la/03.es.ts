import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('La segunda declinación'),
  subtitle: T('dominus, domini; verbum, verba'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['JHN.1.1', 'GEN.1.1', 'JHN.3.16'],
  body: C(`La segunda declinación tiene dos grupos: nombres en {-us}, casi todos masculinos, y nombres en {-um}, neutros. El neutro es un tercer género, que el latín usa junto al masculino y al femenino.

## Masculinos en -us

{dominus} «señor», genitivo {domini}. El acusativo es {dominum}, en plural {dominos}. El vocativo tiene forma propia, en {-e}: {Domine!} «¡Señor!».

## Neutros en -um

{verbum} «palabra», genitivo {verbi}. En el neutro, sujeto y objeto directo son iguales. En plural los dos terminan en {-a}: {verba} «palabras».

## Nombres en -er

Algunos masculinos no tienen {-us} en el nominativo: {puer, pueri} «niño», {ager, agri} «campo». El genitivo muestra la base.

## Las preposiciones

Cada preposición pide un caso. {ad} «a, hacia», {per} «por» y {ante} «antes de» piden acusativo: {ad Dominum}. {cum} «con», {sine} «sin», {de} «de, sobre», {ex} «de dentro de» y {ab} «de, de parte de» piden ablativo: {cum Domino}.`),
  vocab: [
    V('dominus', 'dominus', 'señor (m.)'),
    V('Deus', 'Deus', 'Dios (m.)'),
    V('filius', 'filius', 'hijo (m.)'),
    V('servus', 'servus', 'siervo (m.)'),
    V('mundus', 'mundus', 'mundo (m.)'),
    V('puer', 'puer', 'niño (m., gen. pueri)'),
    V('verbum', 'verbum', 'palabra (n.)'),
    V('regnum', 'regnum', 'reino (n.)'),
    V('ad', 'ad', 'a, hacia (+ acusativo)'),
    V('per', 'per', 'por, a través de (+ acusativo)'),
    V('cum', 'cum', 'con (+ ablativo)'),
    V('sine', 'sine', 'sin (+ ablativo)'),
  ],
  rules: [
    { n: '1', text: T('En el neutro, nominativo y acusativo son iguales, y en plural terminan en {-a}.') },
    { n: '2', text: T('Nombre en {-us} de la segunda: vocativo singular en {-e}.') },
    { n: '3', text: T('Aprende la preposición con su caso: {per} + acusativo, {cum} + ablativo.') },
  ],
  notes: [
    { label: T('Vocativos especiales'), text: T('{filius} hace {fili!} «¡hijo!», y {Deus} queda {Deus}. {meus} «mío» hace {mi}, aunque la Vulgata también dice {Deus meus} al llamar.') },
  ],
  examples: [
    { text: 'In principio erat Verbum, et Verbum erat apud Deum', gloss: T('En el principio era la Palabra, y la Palabra estaba junto a Dios.') },
    { text: 'Sic enim Deus dilexit mundum', gloss: T('Pues Dios amó así al mundo.') },
    { text: 'In principio creavit Deus cælum et terram.', gloss: T('En el principio creó Dios el cielo y la tierra.') },
    { text: 'Servus verbum domini portat.', gloss: T('El siervo lleva la palabra del señor.') },
  ],
  tables: [
    { caption: T('La segunda declinación'), head: [T('Caso'), 'Sing. m.', 'Plur. m.', 'Sing. n.', 'Plur. n.'], rows: [[T('Nominativo'), 'dominus', 'domini', 'verbum', 'verba'], [T('Genitivo'), 'domini', 'dominorum', 'verbi', 'verborum'], [T('Dativo'), 'domino', 'dominis', 'verbo', 'verbis'], [T('Acusativo'), 'dominum', 'dominos', 'verbum', 'verba'], [T('Ablativo'), 'domino', 'dominis', 'verbo', 'verbis'], [T('Vocativo'), 'domine', 'domini', 'verbum', 'verba']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el nominativo plural de {verbum}?'), options: [T('verba'), T('verbi'), T('verborum')], answer: 0, explanation: T('{verbum} es neutro, y el neutro hace el plural en {-a}. {verbi} es genitivo singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «verbum ___» («la palabra del siervo»; usa {servus}).'), answer: 'servi', hint: T('Genitivo singular.'), explanation: T('El genitivo singular de la segunda declinación termina en {-i}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «sin Dios»?'), options: [T('sine Deo'), T('sine Deum'), T('sine Deus')], answer: 0, explanation: T('{sine} pide ablativo, y el ablativo de {Deus} es {Deo}.') },
    { kind: 'match', prompt: T('Une la preposición con su sentido.'), pairs: [{ a: 'cum', b: T('con') }, { a: 'sine', b: T('sin') }, { a: 'per', b: T('a través de') }, { a: 'ante', b: T('antes de') }], answer: [0, 1, 2, 3], explanation: T('{cum} y {sine} piden ablativo; {per} y {ante} piden acusativo.') },
  ],
};
