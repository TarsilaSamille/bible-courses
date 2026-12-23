import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Reading: John 1:1-5'),
  subtitle: T('In principio erat Verbum'),
  section: T('Readings from the Vulgate'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`These five verses use short sentences and few words. Read each one aloud before looking at the explanation.

## Verse 1

{In principio}: {in} with the ablative, "in the beginning". {erat Verbum}: {Verbum} is the subject, and {erat} is the imperfect of {sum}. {apud Deum}: {apud} "with, near" takes the accusative. In {Deus erat Verbum}, both nouns are nominative. The subject is still {Verbum}, the topic since the start: "the Word was God".

## Verses 2 and 3

{Hoc} "this" is neuter and takes up {Verbum}.

{Omnia} "all things" is neuter plural. That is why {facta sunt} "were made" is neuter plural too. {per ipsum} is "through him", with the accusative. {sine ipso} is "without him", with the ablative.

## Verses 4 and 5

{lux hominum} is "the light of men": {hominum} is genitive plural. {lucet} "shines" is present, in the middle of past verbs: the light goes on shining. {tenebræ} "darkness" is normally plural, and the verb follows: {comprehenderunt} "grasped". {eam} "it" refers to {lux}, which is feminine.`),
  vocab: [
    V('principium', 'principium', 'beginning (n.)'),
    V('apud', 'apud', 'with, near (+ accusative)'),
    V('omnia', 'omnis', 'all things'),
    V('ipse', 'ipse', 'he himself'),
    V('facta', 'facio', 'made'),
    V('hominum', 'homo', 'of men, of people'),
    V('luceo', 'luceo', 'to shine (inf. lucere)'),
    V('tenebræ', 'tenebræ', 'darkness (f. pl.)'),
    V('comprehendo', 'comprehendo', 'to grasp (inf. comprehendere)'),
    V('et', 'et', 'and'),
  ],
  rules: [
    { n: '1', text: T('{apud} takes the accusative: {apud Deum}.') },
    { n: '2', text: T('Verb and participle follow the neuter plural: {omnia facta sunt}.') },
    { n: '3', text: T('A pronoun has the gender of the word it replaces: {lux}, feminine, {eam}.') },
  ],
  notes: [
    { label: T('Grasp or overcome'), text: T('{comprehendere} is first "to seize" and then "to understand". That is why translations of John 1:5 divide between "did not understand it" and "did not overcome it".') },
  ],
  examples: [
    { text: 'In principio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum.', gloss: T('In the beginning was the Word, and the Word was with God, and the Word was God.') },
    { text: 'Omnia per ipsum facta sunt', gloss: T('All things were made through him.') },
    { text: 'et vita erat lux hominum', gloss: T('And the life was the light of men.') },
    { text: 'et lux in tenebris lucet, et tenebræ eam non comprehenderunt', gloss: T('And the light shines in the darkness, and the darkness did not grasp it.') },
  ],
  tables: [
    { caption: T('Preposition and case in the text'), head: [T('Text'), T('Case'), T('Meaning')], rows: [['in principio', T('ablative'), T('in the beginning')], ['apud Deum', T('accusative'), T('with God')], ['per ipsum', T('accusative'), T('through him')], ['sine ipso', T('ablative'), T('without him')], ['in tenebris', T('ablative'), T('in the darkness')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does the text say {facta sunt}, with {-a}?'), options: [T('it agrees with the feminine {vita}'), T('it agrees with the neuter plural {omnia}'), T('it agrees with {ipsum}')], answer: 1, explanation: T('{Omnia} is the subject, and the ending {-a} here is neuter plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete the verse: "In ___ erat Verbum" (from {principium}).'), answer: 'principio', hint: T('Time "in which", ablative singular.'), explanation: T('{in} for place or time takes the ablative, which in the second declension ends in {-o}.') },
    { kind: 'choose', prompt: T('What does {eam} refer to in verse 5?'), options: [T('to the darkness'), T('to the light'), T('to the beginning')], answer: 1, explanation: T('{eam} is feminine singular, like {lux}. {tenebræ} is the subject and is plural.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'erat', b: T('was') }, { a: 'lucet', b: T('shines') }, { a: 'facta sunt', b: T('were made') }, { a: 'comprehenderunt', b: T('they grasped') }], answer: [0, 1, 2, 3], explanation: T('{lucet} is the only one of these verbs in the present.') },
  ],
};
