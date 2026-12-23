import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Plural, gender and degree'),
  subtitle: T('corações, irmã, santíssimo'),
  section: T('Inflection and agreement'),
  bibleRef: ['PHP.4.7', 'JHN.1.4', 'PSA.23.3'],
  body: C(`Nouns and adjectives inflect for number and gender. Degree shows size or intensity.

## The plural

After a vowel add {-s}: {casas} "houses". After {-r} or {-z} add {-es}: {pastores} "shepherds", {luzes} "lights". Final {-m} becomes {-ns}: {homens} "men". Final {-al}, {-el}, {-ol} change {-l} to {-is}: {animais} "animals", {fiéis} "faithful", {sóis} "suns".

## The ending {-ão}

It has three plurals: {-ões}, the most common, {corações} "hearts"; {-ães}, {pães} "loaves"; {-ãos}, {irmãos} "brothers", {mãos} "hands". Learn each word with its own.

## Gender

Many change {-o} to {-a}: {filho} "son", {filha} "daughter". Others change more: {irmão} "brother", {irmã} "sister"; {leão} "lion", {leoa} "lioness"; {profeta} "prophet", {profetisa} "prophetess". Some use a different word: {homem} "man", {mulher} "woman".

## Degree

Nouns have an augmentative, {casarão} "big house", and a diminutive, {casinha} "little house". Adjectives have a comparative, {mais forte que} "stronger than", and a superlative, {santíssimo} or {muito santo} "most holy, very holy".`),
  vocab: [
    V('plural', 'plural', 'plural'),
    V('corações', 'coração', 'hearts'),
    V('pães', 'pão', 'loaves'),
    V('irmã', 'irmã', 'sister'),
    V('leoa', 'leoa', 'lioness'),
    V('profetisa', 'profetisa', 'prophetess'),
    V('animais', 'animal', 'animals'),
    V('veredas', 'vereda', 'paths'),
    V('santíssimo', 'santo', 'most holy'),
  ],
  rules: [
    { n: '1', text: T('{-r}, {-z}: add {-es}. {-m}: {-ns}. Stressed {-al}, {-el}, {-ol}: {-ais}, {-éis}, {-óis}.') },
    { n: '2', text: T('{-ão} gives {-ões}, {-ães} or {-ãos}, depending on the word.') },
    { n: '3', text: T('The gender of a word does not depend only on its ending: look at the article.') },
  ],
  notes: [
    { label: T('One form for two'), text: T('Some nouns have a single gender for man and woman: {a criança} "the child", {a testemunha} "the witness". Others change only the article: {o mártir}, {a mártir} "the martyr". And {lápis} "pencil" does not change in the plural: {os lápis}.') },
  ],
  examples: [
    { text: 'guardará os vossos corações e os vossos sentimentos', gloss: T('It will guard your hearts and your feelings. "Coração" gives "corações"; "sentimento" just adds "-s".') },
    { text: 'a vida era a luz dos homens', gloss: T('The life was the light of men. "Homem" ends in "-m" and gives "homens".') },
    { text: 'guia-me pelas veredas da justiça', gloss: T('He leads me along the paths of righteousness. "Veredas" is feminine plural; "pelas" contains the article "as".') },
  ],
  tables: [
    { caption: T('The plural by word ending'), head: [T('Ending'), 'Singular', 'Plural'], rows: [[T('vowel'), 'casa', 'casas'], ['-r, -z', 'pastor, luz', 'pastores, luzes'], ['-m', 'homem', 'homens'], ['-al, -el', 'animal, fiel', 'animais, fiéis'], ['-ão, -ões', 'coração', 'corações'], ['-ão, -ães', 'pão', 'pães'], ['-ão, -ãos', 'mão', 'mãos']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {pão}?'), options: [T('pãos'), T('pões'), T('pães')], answer: 2, explanation: T('{pão} belongs to the smaller group in {-ães}, like {cão}, {cães} "dogs".') },
  exercises: [
    { kind: 'fill', prompt: T('Put it in the plural: a luz, as ___.'), answer: 'luzes', hint: T('A final {-z} takes {-es}.'), explanation: T('The {z} stays and {-es} is added.') },
    { kind: 'choose', prompt: T('The plural of {fiel} is:'), options: [T('fieles'), T('fiels'), T('fiéis')], answer: 2, explanation: T('Stressed final {-el} becomes {-éis}.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'irmão', b: 'irmã' }, { a: 'leão', b: 'leoa' }, { a: 'homem', b: 'mulher' }, { a: 'profeta', b: 'profetisa' }], answer: [0, 1, 2, 3], explanation: T('Not every feminine is made simply by changing {-o} to {-a}.') },
  ],
};
