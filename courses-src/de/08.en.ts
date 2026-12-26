import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The plural'),
  subtitle: T('Tage, Kinder, Frauen, Engel, Autos'),
  section: T('Nouns'),
  bibleRef: ['JHN.10.27', 'JHN.15.5', 'JHN.14.2', 'LUK.15.11'],
  body: C(`The German plural has five patterns. The article is {die} in all of them, and it pays to learn the plural together with the noun.

## With -e

{der Tag} becomes {die Tage}. Many masculines gain two dots: {der Sohn}, {die Söhne}.

## With -er

Common in short neuters: {das Kind}, {die Kinder}. If the vowel is {a}, {o}, {u} or {au}, it takes the dots: {das Haus}, {die Häuser}; {der Mann}, {die Männer}.

## With -n or -en

This is the pattern of most feminines: {die Seele} "the soul", {die Seelen}; {die Frau}, {die Frauen}.

## No ending

Masculines and neuters in {-er}, {-el}, {-en} usually stay the same: {der Engel} "the angel", {die Engel}. Some gain only the dots: {der Vater}, {die Väter}.

## With -s

Mostly words from abroad: {das Auto} "the car", {die Autos}.

## One more n

After {mit} "with" and in the other dative forms the plural gains {-n}: {mit den Kindern} "with the children". Those already ending in {-n} or {-s} do not change.`),
  vocab: [
    V('die Seele', 'Seele', 'soul'),
    V('der Engel', 'Engel', 'angel'),
    V('das Auto', 'Auto', 'car'),
    V('das Schaf', 'Schaf', 'sheep'),
    V('die Rebe', 'Rebe', 'branch (of the vine)'),
    V('die Wohnung', 'Wohnung', 'dwelling, flat'),
    V('zwei', 'zwei', 'two'),
    V('hören', 'hören', 'to hear'),
    V('mit', 'mit', 'with'),
  ],
  rules: [
    { n: '1', text: T('The plural article is {die} for all three genders.') },
    { n: '2', text: T('Most feminines form the plural in {-n} or {-en}.') },
    { n: '3', text: T('The dative plural adds {-n}: {mit den Kindern}.') },
  ],
  notes: [
    { label: T('Two plurals of Wort'), text: T('{die Worte} are words spoken, a message: {meine Worte} "my words". {die Wörter} are separate words, as in a dictionary.') },
  ],
  examples: [
    { text: 'Denn meine Schafe hören meine Stimme', gloss: T('For my sheep hear my voice.') },
    { text: 'Ich bin der Weinstock, ihr seid die Reben.', gloss: T('I am the vine, you are the branches.') },
    { text: 'In meines Vaters Hause sind viele Wohnungen.', gloss: T('In my Father\'s house are many dwellings.') },
    { text: 'Die Kinder hören die Mutter.', gloss: T('The children hear the mother.') },
  ],
  tables: [
    { caption: T('The five patterns'), head: [T('Pattern'), 'Singular', 'Plural'], rows: [['-e', 'der Tag, der Sohn', 'die Tage, die Söhne'], ['-er', 'das Kind, das Haus', 'die Kinder, die Häuser'], ['-n, -en', 'die Seele, die Frau', 'die Seelen, die Frauen'], [T('no ending'), 'der Engel, der Vater', 'die Engel, die Väter'], ['-s', 'das Auto', 'die Autos']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {das Haus}?'), options: [T('die Hausen'), T('die Hauses'), T('die Häuser')], answer: 2, explanation: T('A short neuter: {-er} and dots on the vowel.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {Sohn} in the plural: "Ein Mensch hatte zwei ___" ("A man had two sons").'), answer: 'Söhne', hint: T('The pattern of {der Tag}, plus the dots.'), explanation: T('{der Sohn} gains {-e} and the {o} becomes {ö}.') },
    { kind: 'choose', prompt: T('What is the plural of {der Engel}?'), options: [T('die Engels'), T('die Engele'), T('die Engel')], answer: 2, explanation: T('Masculines in {-el} usually stay the same; the article shows the plural.') },
    { kind: 'match', prompt: T('Match the noun with its plural ending.'), pairs: [{ a: 'der Tag', b: '-e' }, { a: 'das Kind', b: '-er' }, { a: 'die Frau', b: '-en' }, { a: 'das Auto', b: '-s' }], answer: [0, 1, 2, 3], explanation: T('{Tage}, {Kinder}, {Frauen}, {Autos}: one example of each pattern that has an ending.') },
  ],
};
