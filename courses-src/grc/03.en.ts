import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Nouns in -η and -α: the first declension'),
  subtitle: T('φωνή, ἡμέρα, δόξα'),
  section: T('Nouns and the article'),
  bibleRef: ['JHN.14.6', '1JN.4.8', 'JHN.8.32'],
  body: C(`A declension is a group of nouns that change case with the same endings. The first one is mostly feminine.

## Three patterns

What changes is the vowel in the singular. {φωνή} (phōnē) "voice" keeps {η} throughout: {φωνῆς}, {φωνῇ}, {φωνήν}. {ἡμέρα} (hēmera) "day" keeps {α}, because it comes after {ε}, {ι} or {ρ}: {ἡμέρας}, {ἡμέρᾳ}, {ἡμέραν}. {δόξα} (doxa) "glory" mixes them: {δόξα}, {δόξης}, {δόξῃ}, {δόξαν}.

## One plural

All three patterns have {-αι}, {-ῶν}, {-αις}, {-ας}. The genitive plural has a circumflex at the end: {ἡμερῶν} (hēmerōn) "of the days".

## One form, two cases

{ἡμέρας} can be "of the day" or "days" as an object. The article decides: {τῆς ἡμέρας} (tēs hēmeras) "of the day", {τὰς ἡμέρας} (tas hēmeras) "the days".

## Masculines in {-ης}

Some words for people are masculine: {ὁ προφήτης} (ho prophētēs) "the prophet", {ὁ μαθητής} (ho mathētēs) "the disciple". Their genitive singular ends in {-ου}: {τοῦ προφήτου}.`),
  vocab: [
    V('φωνή', 'φωνή', 'voice, sound'),
    V('ἡμέρα', 'ἡμέρα', 'day'),
    V('δόξα', 'δόξα', 'glory'),
    V('ἀλήθεια', 'ἀλήθεια', 'truth'),
    V('ἀγάπη', 'ἀγάπη', 'love'),
    V('γῆ', 'γῆ', 'earth, land'),
    V('καρδία', 'καρδία', 'heart'),
    V('ὥρα', 'ὥρα', 'hour'),
    V('βασιλεία', 'βασιλεία', 'kingdom, reign'),
    V('προφήτης', 'προφήτης', 'prophet'),
    V('μαθητής', 'μαθητής', 'disciple'),
  ],
  rules: [
    { n: '1', text: T('After {ε}, {ι} or {ρ}, the singular keeps {α}: {ἡμέρα}, {ἡμέρας}.') },
    { n: '2', text: T('Type {δόξα}: {η} in genitive and dative, {α} in nominative and accusative.') },
    { n: '3', text: T('Plural shared by all: {-αι}, {-ῶν}, {-αις}, {-ας}.') },
  ],
  notes: [
    { label: T('Article with ideas'), text: T('Greek often says {ἡ ἀλήθεια} and {ἡ ἀγάπη} with the article, where English says plain "truth" and "love".') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή', translit: 'egō eimi hē hodos kai hē alētheia kai hē zōē', gloss: T('I am the way and the truth and the life.') },
    { text: 'ὁ θεὸς ἀγάπη ἐστίν', translit: 'ho theos agapē estin', gloss: T('God is love.') },
    { text: 'καὶ γνώσεσθε τὴν ἀλήθειαν', translit: 'kai gnōsesthe tēn alētheian', gloss: T('And you will know the truth.') },
  ],
  tables: [
    { caption: T('The first declension'), head: [T('Case'), 'φωνή', 'ἡμέρα', 'δόξα', 'προφήτης'], rows: [[T('nominative singular'), 'φωνή', 'ἡμέρα', 'δόξα', 'προφήτης'], [T('genitive singular'), 'φωνῆς', 'ἡμέρας', 'δόξης', 'προφήτου'], [T('dative singular'), 'φωνῇ', 'ἡμέρᾳ', 'δόξῃ', 'προφήτῃ'], [T('accusative singular'), 'φωνήν', 'ἡμέραν', 'δόξαν', 'προφήτην'], [T('nominative plural'), 'φωναί', 'ἡμέραι', 'δόξαι', 'προφῆται'], [T('genitive plural'), 'φωνῶν', 'ἡμερῶν', 'δοξῶν', 'προφητῶν'], [T('dative plural'), 'φωναῖς', 'ἡμέραις', 'δόξαις', 'προφήταις'], [T('accusative plural'), 'φωνάς', 'ἡμέρας', 'δόξας', 'προφήτας']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the genitive singular of {δόξα}?'), options: [T('δόξης'), T('δόξας'), T('δόξῃ')], answer: 0, explanation: T('After {ξ}, genitive and dative have {η}. {δόξας} is accusative plural and {δόξῃ} is dative.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {φωνή} in the accusative: "τὴν ___".'), answer: 'φωνήν', hint: T('The accusative singular adds one letter.'), explanation: T('The accusative singular of the first declension ends in {ν}.') },
    { kind: 'choose', prompt: T('What does {τῆς ἡμέρας} mean?'), options: [T('of the day'), T('the days'), T('to the day')], answer: 0, explanation: T('{τῆς} is genitive singular. "The days" as an object would be {τὰς ἡμέρας}.') },
    { kind: 'match', prompt: T('Match the form with the case.'), pairs: [{ a: 'φωνή', b: T('nominative singular') }, { a: 'φωνῆς', b: T('genitive singular') }, { a: 'φωνῇ', b: T('dative singular') }, { a: 'φωνάς', b: T('accusative plural') }], answer: [0, 1, 2, 3], explanation: T('The iota under {η} marks the dative; {-ας} with this noun is accusative plural.') },
  ],
};
