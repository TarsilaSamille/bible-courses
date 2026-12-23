import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The third declension'),
  subtitle: T('σάρξ, σαρκός; πνεῦμα, πνεύματος'),
  section: T('Nouns and the article'),
  bibleRef: ['JHN.1.14', 'JHN.4.24', 'JHN.3.6', 'MAT.28.19'],
  body: C(`The third declension gathers nouns of all three genders. The nominative tends to hide the stem; the genitive shows it.

## Finding the stem

Take {-ος} off the genitive: {σάρξ}, {σαρκός} gives {σαρκ-} "flesh". {πνεῦμα}, {πνεύματος} gives {πνευματ-} "spirit". That is why the dictionary lists both forms.

## The endings

After the stem come {-ος}, {-ι}, {-α} in the singular and {-ες}, {-ων}, {-σι(ν)}, {-ας} in the plural: {σαρκός}, {σαρκί}, {σάρκα}. In the dative plural the {σ} merges: {σαρκ} + {σίν} gives {σαρξίν}.

## Neuters in {-μα}

There are many: {ὄνομα} "name", {σῶμα} "body", {αἷμα} "blood", {θέλημα} "will". Nominative and accusative are the same, and the plural is in {-ατα}: {ὀνόματα}.

## Family

{πατήρ} "father" loses its {ε} in some cases: {πατρός}, {πατρί}, but {πατέρα}. {μήτηρ} "mother" does the same.

## Nouns like {πόλις}

{πόλις} "city" and {πίστις} "faith" have a genitive in {-εως}: {πόλεως}, {πίστεως}. They are feminine.`),
  vocab: [
    V('σάρξ', 'σάρξ', 'flesh'),
    V('πνεῦμα', 'πνεῦμα', 'spirit, wind'),
    V('ὄνομα', 'ὄνομα', 'name'),
    V('σῶμα', 'σῶμα', 'body'),
    V('αἷμα', 'αἷμα', 'blood'),
    V('μήτηρ', 'μήτηρ', 'mother'),
    V('πόλις', 'πόλις', 'city'),
    V('πίστις', 'πίστις', 'faith'),
    V('χάρις', 'χάρις', 'grace'),
    V('ὕδωρ', 'ὕδωρ', 'water'),
    V('νύξ', 'νύξ', 'night'),
  ],
  rules: [
    { n: '1', text: T('Stem: genitive singular without {-ος}.') },
    { n: '2', text: T('Nouns in {-μα}, genitive {-ματος}, are neuter.') },
    { n: '3', text: T('Nouns in {-ις}, genitive {-εως}, are nearly all feminine.') },
  ],
  notes: [
    { label: T('Spirit and wind'), text: T('{πνεῦμα} can be "spirit" or "wind". In John 3:8 the same word appears in both senses. The article is {τό}, because the word is grammatically neuter; that is grammar, not description.') },
  ],
  examples: [
    { text: 'καὶ ὁ λόγος σὰρξ ἐγένετο', translit: 'kai ho logos sarx egeneto', gloss: T('And the Word became flesh.') },
    { text: 'πνεῦμα ὁ θεός', translit: 'pneuma ho theos', gloss: T('God is spirit.') },
    { text: 'τὸ γεγεννημένον ἐκ τῆς σαρκὸς σάρξ ἐστιν', translit: 'to gegennēmenon ek tēs sarkos sarx estin', gloss: T('What is born of the flesh is flesh.') },
    { text: 'εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος', translit: 'eis to onoma tou patros kai tou hyiou kai tou hagiou pneumatos', gloss: T('in the name of the Father and of the Son and of the Holy Spirit') },
  ],
  tables: [
    { caption: T('The third declension'), head: [T('Case'), 'σάρξ', 'πνεῦμα', 'πατήρ', 'πόλις'], rows: [[T('nominative singular'), 'σάρξ', 'πνεῦμα', 'πατήρ', 'πόλις'], [T('genitive singular'), 'σαρκός', 'πνεύματος', 'πατρός', 'πόλεως'], [T('dative singular'), 'σαρκί', 'πνεύματι', 'πατρί', 'πόλει'], [T('accusative singular'), 'σάρκα', 'πνεῦμα', 'πατέρα', 'πόλιν'], [T('nominative plural'), 'σάρκες', 'πνεύματα', 'πατέρες', 'πόλεις'], [T('genitive plural'), 'σαρκῶν', 'πνευμάτων', 'πατέρων', 'πόλεων'], [T('dative plural'), 'σαρξί(ν)', 'πνεύμασι(ν)', 'πατράσι(ν)', 'πόλεσι(ν)'], [T('accusative plural'), 'σάρκας', 'πνεύματα', 'πατέρας', 'πόλεις']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which form shows the stem of {σάρξ}?'), options: [T('the nominative {σάρξ}'), T('the dative plural {σαρξίν}'), T('the genitive {σαρκός}')], answer: 2, explanation: T('Without {-ος} you have {σαρκ-}. In the nominative and the dative plural the {κ} is merged with {σ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {πατήρ} in the genitive singular: "ὁ υἱὸς τοῦ ___".'), answer: ['πατρός', 'πατρὸς'], hint: T('The {ε} of the stem disappears.'), explanation: T('{πατρ-} + {-ός}: {ὁ υἱὸς τοῦ πατρός} "the son of the father".') },
    { kind: 'choose', prompt: T('Which article goes with {ὄνομα} in the nominative?'), options: [T('ἡ'), T('ὁ'), T('τό')], answer: 2, explanation: T('Nouns in {-μα} with a genitive in {-ματος} are neuter.') },
    { kind: 'match', prompt: T('Match the nominative with the genitive.'), pairs: [{ a: 'πνεῦμα', b: 'πνεύματος' }, { a: 'σάρξ', b: 'σαρκός' }, { a: 'πόλις', b: 'πόλεως' }, { a: 'μήτηρ', b: 'μητρός' }], answer: [0, 1, 2, 3], explanation: T('The genitive reveals the stem that the nominative hides.') },
  ],
};
