import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('The parts of a word'),
  subtitle: T('in-feliz-mente, am-á-va-mos'),
  section: T('Words and word classes'),
  bibleRef: ['PSA.23.6', 'MAT.11.28'],
  body: C(`A word is usually made of smaller parts, and each part carries some information. These parts are called morphemes.

## The root

The root holds the basic meaning. {terra} "earth", {terreno} "plot of land", {terrestre} "earthly" and {enterrar} "to bury" share {terr-}. Words with the same root form a family.

## Prefix and suffix

The prefix comes before the root: {in-} in {infeliz} "unhappy". The suffix comes after it: {-mente} in {felizmente} "happily". Both create a new word.

## The ending

An ending does not create a new word: it only shows inflection. In {meninas} "girls", {-a} marks the feminine and {-s} marks the plural.

## Inside the verb

{amávamos} "we used to love" has four parts. {am-} is the root. {-á-} is the theme vowel, which shows the verb group: {-a-} in {amar} "to love", {-e-} in {crer} "to believe", {-i-} in {ouvir} "to hear". {-va-} marks the tense, the imperfect. {-mos} marks the person, "we".`),
  vocab: [
    V('palavra', 'palavra', 'word'),
    V('radical', 'radical', 'root'),
    V('prefixo', 'prefixo', 'prefix'),
    V('sufixo', 'sufixo', 'suffix'),
    V('desinência', 'desinência', 'ending'),
    V('terra', 'terra', 'earth, land'),
    V('feliz', 'feliz', 'happy'),
    V('certamente', 'certamente', 'certainly'),
    V('aliviar', 'aliviar', 'to relieve'),
  ],
  rules: [
    { n: '1', text: T('The root holds the meaning; prefixes and suffixes create new words.') },
    { n: '2', text: T('The ending shows gender and number in nouns, tense and person in verbs.') },
    { n: '3', text: T('The theme vowel shows the verb group: {-a-}, {-e-} or {-i-}.') },
  ],
  notes: [
    { label: T('Suffix or ending?'), text: T('Ask whether a different word has appeared. {salvação} "salvation" is a different word from {salvar} "to save": {-ção} is a suffix. {salvações} is the same word in the plural.') },
  ],
  examples: [
    { text: 'Certamente que a bondade e a misericórdia me seguirão', gloss: T('Certainly goodness and mercy will follow me. "Certamente" is "certa" with the suffix "-mente".') },
    { text: 'eu vos aliviarei', gloss: T('I will give you relief. In "aliviarei" the ending shows the future and the person "I".') },
    { text: 'As meninas cantavam.', gloss: T('The girls were singing. "-s" marks the plural; "-va-" marks the imperfect.') },
  ],
  tables: [
    { caption: T('Words divided'), head: [T('Word'), T('Division'), T('Parts')], rows: [['infelizmente', 'in-feliz-mente', T('prefix, root, suffix')], ['terrestre', 'terr-estre', T('root, suffix')], ['meninas', 'menin-a-s', T('root, gender, number')], ['amávamos', 'am-á-va-mos', T('root, theme vowel, tense, person')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What root do {terreno}, {terrestre} and {enterrar} share?'), options: [T('en-'), T('terr-'), T('-ar')], answer: 1, explanation: T('{terr-} appears in all three and carries the idea of earth.') },
  exercises: [
    { kind: 'fill', prompt: T('With the negative prefix, the opposite of {feliz} is ___.'), answer: 'infeliz', hint: T('The same prefix as in {injusto} "unjust".'), explanation: T('The prefix {in-} negates what the root says.') },
    { kind: 'choose', prompt: T('In {amávamos}, what does {-mos} show?'), options: [T('the past tense'), T('the person "we"'), T('the verb group')], answer: 1, explanation: T('{-mos} is the ending for number and person. The tense is in {-va-}.') },
    { kind: 'match', prompt: T('Match the part of the word with its name.'), pairs: [{ a: 'in- (infeliz)', b: T('prefix') }, { a: '-mente (felizmente)', b: T('suffix') }, { a: '-s (meninas)', b: T('number ending') }, { a: '-mos (amávamos)', b: T('ending for number and person') }], answer: [0, 1, 2, 3], explanation: T('Prefix and suffix create words; endings only inflect them.') },
  ],
};
