import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('When no article is used'),
  subtitle: T('Gott ist Liebe; ich trinke Wasser'),
  section: T('The articles'),
  bibleRef: ['1JN.4.8', 'MRK.1.16', '1CO.13.13'],
  body: C(`A German noun often stands alone, without {der} or {ein}.

## Profession, origin, faith

After {sein} "to be", a profession has no article, unlike English: {Er ist Lehrer} "he is a teacher". The same goes for origin and faith: {Sie ist Deutsche} "she is German", {Ich bin Christ} "I am a Christian". With an adjective the article returns: {Er ist ein guter Lehrer} "he is a good teacher".

## An unmeasured amount

{Ich trinke Wasser} "I drink water", {Wir essen Brot} "we eat bread".

## Ideas in general

{Gott ist Liebe} "God is love". Also in lists: {Glaube, Hoffnung, Liebe} "faith, hope, love".

## Languages, cities and countries

{Ich lerne Deutsch} "I am learning German". {Berlin}, {Deutschland} "Germany" and {Brasilien} "Brazil" have no article. A few countries do: {die Schweiz} "Switzerland", {die Türkei} "Turkey".

## Days and seasons have an article

It hides in the preposition: {am Sonntag} "on Sunday", {im Sommer} "in summer".`),
  vocab: [
    V('der Lehrer', 'Lehrer', 'teacher'),
    V('der Fischer', 'Fischer', 'fisherman'),
    V('der Christ', 'Christ', 'Christian'),
    V('das Wasser', 'Wasser', 'water'),
    V('die Hoffnung', 'Hoffnung', 'hope'),
    V('der Sonntag', 'Sonntag', 'Sunday'),
    V('der Sommer', 'Sommer', 'summer'),
    V('trinken', 'trinken', 'to drink'),
    V('essen', 'essen', 'to eat'),
    V('lernen', 'lernen', 'to learn'),
  ],
  rules: [
    { n: '1', text: T('Profession after {sein}: no article. With an adjective: {ein guter Lehrer}.') },
    { n: '2', text: T('A substance in an unmeasured amount: no article.') },
    { n: '3', text: T('Most countries have no article; {die Schweiz} and {die Türkei} do.') },
  ],
  notes: [
    { label: T('With or without an article'), text: T('In the same chapter the Luther Bible has {Gott ist Liebe} (1 John 4:8) and {Gott ist die Liebe} (4:16). With names of ideas both forms are often possible.') },
  ],
  examples: [
    { text: 'denn Gott ist Liebe', gloss: T('For God is love.') },
    { text: 'denn sie waren Fischer', gloss: T('For they were fishermen.') },
    { text: 'Nun aber bleibt Glaube, Hoffnung, Liebe', gloss: T('But now remain faith, hope, love.') },
    { text: 'Ich trinke Wasser und lerne Deutsch.', gloss: T('I drink water and learn German.') },
  ],
  tables: [
    { caption: T('Without or with an article'), head: [T('Without'), T('With')], rows: [['Er ist Lehrer.', 'Er ist ein guter Lehrer.'], ['Ich trinke Wasser.', 'Das Wasser ist gut.'], ['Deutschland', 'die Schweiz'], ['Ich lerne Deutsch.', 'am Sonntag, im Sommer']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He is a fisherman" is:'), options: [T('Er ist einen Fischer.'), T('Er ist den Fischer.'), T('Er ist Fischer.')], answer: 2, explanation: T('A profession after {sein} needs no article, and {sein} has no direct object.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Er ist ___ guter Lehrer" ("He is a good teacher").'), answer: 'ein', hint: T('There is an adjective before the profession.'), explanation: T('With an adjective the article returns; in the masculine after {sein} it is {ein}.') },
    { kind: 'choose', prompt: T('Which of these countries takes an article in an ordinary sentence?'), options: [T('Deutschland'), T('Brasilien'), T('Schweiz')], answer: 2, explanation: T('People say {die Schweiz}. The other two have no article.') },
    { kind: 'match', prompt: T('Why is there no article? Match the sentence with the reason.'), pairs: [{ a: 'Er ist Fischer.', b: T('profession') }, { a: 'Ich trinke Wasser.', b: T('unmeasured amount') }, { a: 'Ich lerne Deutsch.', b: T('language') }, { a: 'Gott ist Liebe.', b: T('general idea') }], answer: [0, 1, 2, 3], explanation: T('These are four very common uses of the noun without an article.') },
  ],
};
