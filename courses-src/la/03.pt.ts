import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('A segunda declinação'),
  subtitle: T('dominus, domini; verbum, verba'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['JHN.1.1', 'GEN.1.1', 'JHN.3.16'],
  body: C(`A segunda declinação tem dois grupos: nomes em {-us}, quase todos masculinos, e nomes em {-um}, neutros. O neutro é um terceiro gênero, que o latim usa ao lado do masculino e do feminino.

## Masculinos em -us

{dominus} «senhor», genitivo {domini}. O acusativo é {dominum}, no plural {dominos}. O vocativo tem forma própria, em {-e}: {Domine!} «Senhor!».

## Neutros em -um

{verbum} «palavra», genitivo {verbi}. No neutro, sujeito e objeto direto são iguais. No plural os dois terminam em {-a}: {verba} «palavras».

## Nomes em -er

Alguns masculinos não têm {-us} no nominativo: {puer, pueri} «menino», {ager, agri} «campo». O genitivo mostra a base.

## As preposições

Cada preposição pede um caso. {ad} «para, até», {per} «por» e {ante} «antes de» pedem acusativo: {ad Dominum}. {cum} «com», {sine} «sem», {de} «de, sobre», {ex} «de dentro de» e {ab} «de, da parte de» pedem ablativo: {cum Domino}.`),
  vocab: [
    V('dominus', 'dominus', 'senhor (m.)'),
    V('Deus', 'Deus', 'Deus (m.)'),
    V('filius', 'filius', 'filho (m.)'),
    V('servus', 'servus', 'servo (m.)'),
    V('mundus', 'mundus', 'mundo (m.)'),
    V('puer', 'puer', 'menino (m., gen. pueri)'),
    V('verbum', 'verbum', 'palavra (n.)'),
    V('regnum', 'regnum', 'reino (n.)'),
    V('ad', 'ad', 'para, até (+ acusativo)'),
    V('per', 'per', 'por, através de (+ acusativo)'),
    V('cum', 'cum', 'com (+ ablativo)'),
    V('sine', 'sine', 'sem (+ ablativo)'),
  ],
  rules: [
    { n: '1', text: T('No neutro, nominativo e acusativo são iguais, e no plural terminam em {-a}.') },
    { n: '2', text: T('Nome em {-us} da segunda: vocativo singular em {-e}.') },
    { n: '3', text: T('Aprenda a preposição junto com o caso: {per} + acusativo, {cum} + ablativo.') },
  ],
  notes: [
    { label: T('Vocativos especiais'), text: T('{filius} faz {fili!} «filho!», e {Deus} fica {Deus}. {meus} «meu» faz {mi}, embora a Vulgata também diga {Deus meus} ao chamar.') },
  ],
  examples: [
    { text: 'In principio erat Verbum, et Verbum erat apud Deum', gloss: T('No princípio era a Palavra, e a Palavra estava junto de Deus.') },
    { text: 'Sic enim Deus dilexit mundum', gloss: T('Pois Deus amou assim o mundo.') },
    { text: 'In principio creavit Deus cælum et terram.', gloss: T('No princípio Deus criou o céu e a terra.') },
    { text: 'Servus verbum domini portat.', gloss: T('O servo leva a palavra do senhor.') },
  ],
  tables: [
    { caption: T('A segunda declinação'), head: [T('Caso'), 'Sing. m.', 'Plur. m.', 'Sing. n.', 'Plur. n.'], rows: [[T('Nominativo'), 'dominus', 'domini', 'verbum', 'verba'], [T('Genitivo'), 'domini', 'dominorum', 'verbi', 'verborum'], [T('Dativo'), 'domino', 'dominis', 'verbo', 'verbis'], [T('Acusativo'), 'dominum', 'dominos', 'verbum', 'verba'], [T('Ablativo'), 'domino', 'dominis', 'verbo', 'verbis'], [T('Vocativo'), 'domine', 'domini', 'verbum', 'verba']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o nominativo plural de {verbum}?'), options: [T('verba'), T('verbi'), T('verborum')], answer: 0, explanation: T('{verbum} é neutro, e o neutro faz o plural em {-a}. {verbi} é genitivo singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «verbum ___» («a palavra do servo»; use {servus}).'), answer: 'servi', hint: T('Genitivo singular.'), explanation: T('O genitivo singular da segunda declinação termina em {-i}.') },
    { kind: 'choose', prompt: T('Como se diz «sem Deus»?'), options: [T('sine Deo'), T('sine Deum'), T('sine Deus')], answer: 0, explanation: T('{sine} pede ablativo, e o ablativo de {Deus} é {Deo}.') },
    { kind: 'match', prompt: T('Ligue a preposição ao sentido.'), pairs: [{ a: 'cum', b: T('com') }, { a: 'sine', b: T('sem') }, { a: 'per', b: T('através de') }, { a: 'ante', b: T('antes de') }], answer: [0, 1, 2, 3], explanation: T('{cum} e {sine} pedem ablativo; {per} e {ante} pedem acusativo.') },
  ],
};
