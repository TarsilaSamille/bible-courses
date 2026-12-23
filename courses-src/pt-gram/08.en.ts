import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Agreement'),
  subtitle: T('as santas obras, eles herdarão'),
  section: T('Inflection and agreement'),
  bibleRef: ['MAT.5.5', 'MAT.5.14', 'PSA.23.4'],
  body: C(`To agree is to take the same form. There are two cases: words that go with the noun, and the verb that goes with the subject.

## Noun agreement

Article, adjective, pronoun and numeral take the gender and number of the noun: {as santas obras} "the holy works", {os meus dois filhos} "my two sons". English adjectives do not change; Portuguese ones do. When an adjective refers to two nouns of different genders, the plural is masculine: {o pai e a mãe estão cansados} "the father and the mother are tired".

## Verb agreement

The verb takes the person and number of the subject: {eu creio} "I believe", {tu crês} "you believe", {eles creem} "they believe". What counts is the head: in {a voz dos profetas ecoa} "the voice of the prophets echoes", the head is {voz}, singular.

## Compound subject

Before the verb it calls for the plural: {o céu e a terra passarão} "heaven and earth will pass away". After the verb it accepts the plural or agreement with the nearest head: {passarão o céu e a terra} or {passará o céu e a terra}.

## Collectives

{povo} "people" and {multidão} "crowd" refer to many but are singular: {o povo creu} "the people believed".`),
  vocab: [
    V('concordância', 'concordância', 'agreement'),
    V('gênero', 'gênero', 'gender'),
    V('número', 'número', 'number'),
    V('povo', 'povo', 'people'),
    V('multidão', 'multidão', 'crowd'),
    V('santas', 'santo', 'holy'),
    V('vara', 'vara', 'rod'),
    V('cajado', 'cajado', 'staff'),
    V('consolam', 'consolar', 'comfort'),
  ],
  rules: [
    { n: '1', text: T('What goes with the noun takes its gender and number.') },
    { n: '2', text: T('The verb agrees with the head of the subject.') },
    { n: '3', text: T('Compound subject before the verb: plural verb.') },
  ],
  notes: [
    { label: T('Different persons'), text: T('If the compound subject includes {eu}, the verb takes the "we" form: {tu e eu cremos} "you and I believe", {meu pai e eu cremos} "my father and I believe".') },
  ],
  examples: [
    { text: 'a tua vara e o teu cajado me consolam', gloss: T('Your rod and your staff comfort me. Compound subject, plural verb. Each possessive agrees with its own noun.') },
    { text: 'eles herdarão a terra', gloss: T('They will inherit the earth. "Eles" is third person plural, and so is "herdarão".') },
    { text: 'Vós sois a luz do mundo', gloss: T('You are the light of the world. "Sois" agrees with "vós", not with "a luz".') },
  ],
  tables: [
    { caption: T('{crer} with each subject'), head: [T('Subject'), T('Present'), T('Past')], rows: [['eu', 'creio', 'cri'], ['tu', 'crês', 'creste'], ['ele, o povo', 'crê', 'creu'], ['nós', 'cremos', 'cremos'], ['vós', 'credes', 'crestes'], ['eles', 'creem', 'creram']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: "O povo ___ na promessa" ("The people believed in the promise").'), options: [T('creram'), T('creste'), T('creu')], answer: 2, explanation: T('{povo} refers to many people but is a singular noun.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {santo} in the right form: "as ___ obras" ("the holy works").'), answer: 'santas', hint: T('The noun {obras} is feminine plural.'), explanation: T('The adjective takes the gender and number of {obras}.') },
    { kind: 'choose', prompt: T('Complete: "O pai e a mãe estão ___" ("The father and the mother are tired").'), options: [T('cansadas'), T('cansada'), T('cansados')], answer: 2, explanation: T('With one masculine and one feminine noun, the adjective is masculine plural.') },
    { kind: 'match', prompt: T('Match the subject with the verb.'), pairs: [{ a: 'eu', b: 'creio' }, { a: 'tu', b: 'crês' }, { a: 'o povo', b: 'crê' }, { a: 'os discípulos', b: 'creem' }], answer: [0, 1, 2, 3], explanation: T('Each form carries the person and number of its subject.') },
  ],
};
