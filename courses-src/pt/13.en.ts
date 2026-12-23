import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The gender of nouns'),
  subtitle: T('o problema, a mão, a bondade, o mandamento'),
  section: T('The noun'),
  bibleRef: ['1CO.13.13', 'PSA.23.6', 'JHN.13.34'],
  body: C(`{-o} and {-a} help, but many nouns end otherwise. Some endings give a good clue.

## Feminine endings

{-dade}: {a bondade} "goodness", {a verdade} "truth". {-ção}: {a nação} "nation", {a tentação} "temptation". {-gem}: {a margem} "shore", {a viagem} "journey". {-eza}: {a tristeza} "sadness". {-ice}: {a velhice} "old age".

## Masculine endings

{-mento}: {o mandamento} "commandment", {o casamento} "marriage". {-or} as a rule: {o amor} "love", {o temor} "fear". A group of words from Greek in {-ma}: {o problema} "problem", {o tema} "theme", {o sistema} "system".

## -ão does not decide

Concrete nouns in {-ão} are often masculine: {o pão} "bread", {o coração} "heart", {o chão} "ground". But {a mão} "hand" and {a multidão} "crowd" are feminine.

## People and animals

The feminine is made in several ways: {filho}, {filha} "son, daughter"; {pastor}, {pastora}; {irmão}, {irmã} "brother, sister". Sometimes it is another word: {homem}, {mulher} "man, woman"; {pai}, {mãe} "father, mother"; {boi}, {vaca} "ox, cow"; {rei}, {rainha} "king, queen". {profeta} "prophet" is masculine, and the feminine is {profetisa}.

## One form for both

{o jovem}, {a jovem} "young man, young woman"; {o estudante}, {a estudante}: only the article changes.`),
  vocab: [
    V('bondade', 'bondade', 'goodness'),
    V('misericórdia', 'misericórdia', 'mercy'),
    V('esperança', 'esperança', 'hope'),
    V('mandamento', 'mandamento', 'commandment'),
    V('mão', 'mão', 'hand'),
    V('coração', 'coração', 'heart'),
    V('multidão', 'multidão', 'crowd'),
    V('mulher', 'mulher', 'woman'),
    V('irmã', 'irmão', 'sister'),
    V('rainha', 'rainha', 'queen'),
  ],
  rules: [
    { n: '1', text: T('{-dade}, {-ção}, {-gem}: feminine, as a rule. One exception is {o coração}.') },
    { n: '2', text: T('{-mento}: masculine.') },
    { n: '3', text: T('{-ão} can be either gender: {o pão}, {a mão}.') },
  ],
  notes: [
    { label: T('Do not trust the ending'), text: T('{o dia} "day", {o mapa} "map" and {o planeta} "planet" end in {-a} and are masculine. {a tribo} "tribe" ends in {-o} and is feminine.') },
  ],
  examples: [
    { text: 'a fé, a esperança e o amor, estes três', gloss: T('Faith, hope and love, these three.') },
    { text: 'a bondade e a misericórdia me seguirão', gloss: T('Goodness and mercy will follow me.') },
    { text: 'Um novo mandamento vos dou', gloss: T('A new commandment I give you.') },
  ],
  tables: [
    { caption: T('Endings and gender'), head: [T('Ending'), T('Gender'), T('Example')], rows: [['-dade', T('feminine'), 'a bondade'], ['-ção', T('feminine'), 'a nação'], ['-gem', T('feminine'), 'a viagem'], ['-mento', T('masculine'), 'o mandamento'], ['-or', T('mostly masculine'), 'o temor (a dor, a cor)'], ['-ão', T('either'), 'o pão, a mão']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which article is right?'), options: [T('a casamento'), T('o casamento'), T('as casamento')], answer: 1, explanation: T('{-mento} forms masculine nouns.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the definite article: "___ mão do pai" ("the father\'s hand").'), answer: 'a', hint: T('This noun in -ão is feminine.'), explanation: T('{mão} is feminine despite its ending: {a mão}, {as mãos}.') },
    { kind: 'choose', prompt: T('In which pair does only the article show the difference?'), options: [T('o rei, a rainha'), T('o jovem, a jovem'), T('o irmão, a irmã')], answer: 1, explanation: T('{jovem} has the same form for a man and a woman.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'homem', b: 'mulher' }, { a: 'irmão', b: 'irmã' }, { a: 'profeta', b: 'profetisa' }, { a: 'boi', b: 'vaca' }], answer: [0, 1, 2, 3], explanation: T('Two pairs change the ending and two change the whole word.') },
  ],
};
