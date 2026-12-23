import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Noun, article and adjective'),
  subtitle: T('a luz verdadeira, o bom Pastor'),
  section: T('Words and word classes'),
  bibleRef: ['JHN.1.9', 'JHN.10.11', 'MAT.5.3-5'],
  body: C(`These three classes go together: the noun names, the article introduces and the adjective describes.

## The noun

It names beings, things, qualities and actions: {pastor} "shepherd", {luz} "light", {bondade} "goodness", {choro} "weeping". A common noun fits the whole kind: {homem} "man". A proper noun names a single being and takes a capital: {João} "John".

## The article

The definite article points to something known: {o}, {a}, {os}, {as} "the". The indefinite one presents something not yet identified: {um}, {uma} "a", {uns}, {umas} "some".

## The adjective

It says what the being is like and agrees with the noun: {a luz verdadeira} "the true light", {as boas obras} "the good works". Unlike English, it usually comes after. With some adjectives the position changes the meaning: {um grande homem} is a great man; {um homem grande} is a big man.

## The article transforms

With an article, another class can become a noun. In {os mansos herdarão a terra} "the meek will inherit the earth", the adjective {mansos} names people.`),
  vocab: [
    V('substantivo', 'substantivo', 'noun'),
    V('artigo', 'artigo', 'article'),
    V('adjetivo', 'adjetivo', 'adjective'),
    V('luz', 'luz', 'light'),
    V('verdadeira', 'verdadeiro', 'true'),
    V('mansos', 'manso', 'meek'),
    V('herdar', 'herdar', 'to inherit'),
    V('profeta', 'profeta', 'prophet'),
    V('obras', 'obra', 'works'),
  ],
  rules: [
    { n: '1', text: T('The article and the adjective take the gender and number of the noun.') },
    { n: '2', text: T('{o}, {a}, {os}, {as}: definite. {um}, {uma}, {uns}, {umas}: indefinite.') },
    { n: '3', text: T('The article can turn another word into a noun.') },
  ],
  notes: [
    { label: T('Masculines in {-a}'), text: T('{profeta} "prophet", {problema} "problem" and {dia} "day" end in {-a} but are masculine: {os maiores profetas} "the greatest prophets", {um problema}. A woman who prophesies is {a profetisa}.') },
  ],
  examples: [
    { text: 'Ali estava a luz verdadeira', gloss: T('The true light was there. "Luz" is a feminine noun; "a" and "verdadeira" agree with it.') },
    { text: 'Eu sou o bom Pastor', gloss: T('I am the good Shepherd. The adjective "bom" comes before the noun.') },
    { text: 'Bem-aventurados os pobres de espírito', gloss: T('Blessed are the poor in spirit. "Pobres", with the article "os", works as a noun.') },
  ],
  tables: [
    { caption: T('The article'), head: [T('Use'), T('Definite'), T('Indefinite')], rows: [[T('masculine singular'), 'o homem', 'um homem'], [T('feminine singular'), 'a palavra', 'uma palavra'], [T('masculine plural'), 'os homens', 'uns homens'], [T('feminine plural'), 'as palavras', 'umas palavras']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {a luz verdadeira}, which word is the adjective?'), options: [T('verdadeira'), T('luz'), T('a')], answer: 0, explanation: T('{verdadeira} says what the light is like. {luz} is the noun and {a} is the article.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the definite article: "Ouvimos ___ profetas" ("We heard the prophets").'), answer: 'os', hint: T('{profeta} ends in {-a} but is masculine.'), explanation: T('{profetas} is masculine plural, and the article agrees with it.') },
    { kind: 'choose', prompt: T('In {os mansos herdarão a terra}, {mansos} works as:'), options: [T('a noun'), T('an article'), T('a verb')], answer: 0, explanation: T('The article {os} turns the adjective into a name for people.') },
    { kind: 'match', prompt: T('Match the word with its class.'), pairs: [{ a: 'João', b: T('proper noun') }, { a: 'pastor', b: T('common noun') }, { a: 'uma', b: T('indefinite article') }, { a: 'verdadeira', b: T('adjective') }], answer: [0, 1, 2, 3], explanation: T('A proper noun names one being; a common noun fits the whole kind.') },
  ],
};
