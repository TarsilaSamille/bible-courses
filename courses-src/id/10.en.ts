import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Numbers and classifiers'),
  subtitle: T('satu, dua, tiga; seorang, seekor, sebuah'),
  section: T('The noun'),
  bibleRef: ['LUK.15.11', 'JHN.3.16'],
  body: C(`From one to ten: {satu}, {dua}, {tiga}, {empat}, {lima}, {enam}, {tujuh}, {delapan}, {sembilan}, {sepuluh}.

## The prefix se-

{se-} means "one": {sepuluh} "ten", {sebelas} "eleven", {seratus} "a hundred", {seribu} "a thousand". The rest are built up: {dua belas} "twelve", {dua puluh} "twenty", {dua puluh tiga} "twenty-three", {tiga ratus} "three hundred".

## Counting things

Between the number and the noun there is usually a word that says what kind of thing it is. {orang} is for people, {ekor} "tail" for animals, {buah} "fruit" for objects in general: {tiga orang murid} "three disciples", {dua ekor domba} "two sheep", {lima buah buku} "five books".

With "one", {se-} attaches: {seorang}, {seekor}, {sebuah}. This often amounts to the article "a": {seorang nabi} "a prophet".

## Ordinals

{ke-} makes the ordinal: {kedua} "second", {ketiga} "third". "First" is {pertama}.`),
  vocab: [
    V('satu', 'satu', 'one'),
    V('dua', 'dua', 'two'),
    V('sepuluh', 'puluh', 'ten'),
    V('seratus', 'ratus', 'a hundred'),
    V('seribu', 'ribu', 'a thousand'),
    V('seorang', 'orang', 'a, one (person)'),
    V('seekor', 'ekor', 'a, one (animal)'),
    V('sebuah', 'buah', 'a, one (object)'),
    V('domba', 'domba', 'sheep'),
    V('kedua', 'dua', 'second'),
    V('pertama', 'pertama', 'first'),
  ],
  rules: [
    { n: '1', text: T('Order: number + classifier + noun.') },
    { n: '2', text: T('People: {orang}. Animals: {ekor}. Objects: {buah}.') },
    { n: '3', text: T('Ordinal: {ke-} + number, except {pertama} "first".') },
  ],
  notes: [
    { label: T('A classifier for blades'), text: T('There are more specific classifiers. {bilah} is for blades: {sebilah pedang} "a sword".') },
  ],
  examples: [
    { text: 'Ada seorang mempunyai dua anak laki-laki.', gloss: T('A man had two sons.') },
    { text: 'Ia telah mengaruniakan Anak-Nya yang tunggal', gloss: T('He gave his only Son.') },
    { text: 'Dia punya dua ekor domba.', gloss: T('He has two sheep.') },
  ],
  tables: [
    { caption: T('Classifiers'), head: [T('Form'), T('For'), T('Example')], rows: [['orang', T('people'), 'tiga orang nabi'], ['ekor', T('animals'), 'seekor domba'], ['buah', T('objects'), 'dua buah rumah']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "a sheep"?'), options: [T('seorang domba'), T('seekor domba'), T('sebuah domba')], answer: 1, explanation: T('A sheep is an animal, and animals are counted with {ekor}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "a hundred" in one word: ___'), answer: 'seratus', hint: T('"One" + "hundred".'), explanation: T('{se-} stands for "one", and {ratus} is "hundred".') },
    { kind: 'choose', prompt: T('"Second" is:'), options: [T('dua'), T('kedua'), T('sedua')], answer: 1, explanation: T('The ordinal is formed with {ke-}: {kedua}, {ketiga}, {keempat}.') },
    { kind: 'match', prompt: T('Match the number with its value.'), pairs: [{ a: 'sebelas', b: '11' }, { a: 'dua puluh', b: '20' }, { a: 'tiga ratus', b: '300' }, { a: 'seribu', b: '1000' }], answer: [0, 1, 2, 3], explanation: T('{belas} makes 11 to 19, {puluh} the tens, {ratus} the hundreds.') },
  ],
};
