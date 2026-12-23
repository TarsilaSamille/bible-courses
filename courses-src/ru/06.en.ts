import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('The plural'),
  subtitle: T('закон — законы, слово — слова'),
  section: T('Gender, number and adjective'),
  bibleRef: ['1CO.13.8', 'JHN.15.5', 'MAT.24.35'],
  body: C(`The plural is made by changing the end of the word. English adds -s; Russian changes or adds a vowel.

## Masculine and feminine

The ending is {-ы} after a hard consonant and {-и} after a soft one: {закон} (zakon) "law", {законы} (zakonɨ); {вода} (voda) "water", {воды} (vodɨ); {земля} (zemlya) "land", {земли} (zemli); {путь} (put’) "way", {пути} (puti).

## A spelling rule

After {г}, {к}, {х}, {ж}, {ш}, {щ}, {ч} you write {и}, not {ы}: {книга} (kniga) "book", {книги} (knigi); {враг} (vrag) "enemy", {враги} (vragi).

## Neuter

{-о} becomes {-а} and {-е} becomes {-я}: {слово} (slovo) "word", {слова} (slova); {море} (more) "sea", {моря} (morya). {имя} (imya) "name" gives {имена} (imena). After {ц} it is {-а}: {сердце} (serdtse) "heart", {сердца} (serdtsa).

## Plurals to memorize

{человек} (chelovek) "person" gives {люди} (lyudi); {сын} (sɨn) "son" gives {сыновья} (sɨnov’ya); {брат} (brat) "brother" gives {братья} (brat’ya); {небо} (nebo) "heaven" gives {небеса} (nebesa). {мать} (mat’) "mother" gives {матери} (materi). Some masculine nouns end in stressed {-а}: {дом} (dom) "house", {дома́} (domá).`),
  vocab: [
    V('закон', 'закон', 'law'),
    V('книга', 'книга', 'book'),
    V('враг', 'враг', 'enemy'),
    V('человек', 'человек', 'person, human being'),
    V('люди', 'человек', 'people'),
    V('брат', 'брат', 'brother'),
    V('ученик', 'ученик', 'disciple, pupil'),
    V('язык', 'язык', 'tongue, language'),
    V('ветвь', 'ветвь', 'branch'),
    V('лоза', 'лоза', 'vine'),
  ],
  rules: [
    { n: '1', text: T('Masculine and feminine: {-ы} after a hard consonant, {-и} after a soft one.') },
    { n: '2', text: T('Neuter: {-о} → {-а}, {-е} → {-я}.') },
    { n: '3', text: T('After {г}, {к}, {х}, {ж}, {ш}, {щ}, {ч}: {и}, not {ы}.') },
  ],
  notes: [
    { label: T('The vowel that disappears'), text: T('Some masculine nouns lose the {е} or {о} of the last syllable when they take an ending: {отец} (otets) "father", {отцы} (ottsɨ); {день} (den’) "day", {дни} (dni).') },
  ],
  examples: [
    { text: 'и языки умолкнут', translit: 'i yazɨki umolknut', gloss: T('And tongues will fall silent.') },
    { text: 'Я есмь лоза, а вы ветви', translit: 'Ya yesm’ loza, a vɨ vetvi', gloss: T('I am the vine, and you are the branches.') },
    { text: 'Мои братья там.', translit: 'Moi brat’ya tam.', gloss: T('My brothers are there.') },
  ],
  tables: [
    { caption: T('Singular and plural'), head: ['Singular', 'Plural', T('Meaning')], rows: [['закон', 'законы', T('law')], ['царь', 'цари', T('king')], ['книга', 'книги', T('book')], ['жизнь', 'жизни', T('life')], ['слово', 'слова', T('word')], ['море', 'моря', T('sea')], ['человек', 'люди', T('person')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {слово}?'), options: [T('слова'), T('словы'), T('словя')], answer: 0, explanation: T('A neuter noun in {-о} makes its plural in {-а}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {ученик} in the plural: ___'), answer: 'ученики', hint: T('Which vowel is written after {к}?'), explanation: T('After {к} you do not write {ы}: {ученики}.') },
    { kind: 'choose', prompt: T('{люди} is the plural of:'), options: [T('человек'), T('любовь'), T('народ')], answer: 0, explanation: T('{люди} and {человек} have different roots but form a pair.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'день', b: 'дни' }, { a: 'сын', b: 'сыновья' }, { a: 'небо', b: 'небеса' }, { a: 'имя', b: 'имена' }], answer: [0, 1, 2, 3], explanation: T('These plurals are learned one by one.') },
  ],
};
