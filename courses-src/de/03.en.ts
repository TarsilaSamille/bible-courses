import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The definite article'),
  subtitle: T('der Vater, die Mutter, das Kind'),
  section: T('The articles'),
  bibleRef: ['JHN.14.6', 'JHN.10.9', 'GEN.1.4'],
  body: C(`German has three genders: masculine, feminine and neuter. The article shows which: {der Vater} "the father", {die Mutter} "the mother", {das Kind} "the child".

## Gender belongs to the word

Things have gender too, not only people: {die Sonne} "the sun" is feminine and {der Mond} "the moon" is masculine. Learn each noun together with its article.

## In the plural, die

In the plural all three genders use the same article: {die Väter}, {die Mütter}, {die Kinder}.

## The article changes with the role in the sentence

The one who acts is the subject: {Der Vater kommt} "the father is coming". The one who receives the action is the direct object: {Ich sehe den Vater} "I see the father". Only the masculine changed, from {der} to {den}. Feminine, neuter and plural stay the same: {Ich sehe die Mutter}, {Ich sehe das Kind}.

These roles are called cases. There are four, and each will have its own lesson. The table below is a map to consult; for now the first two rows are enough.`),
  vocab: [
    V('die Mutter', 'Mutter', 'mother'),
    V('das Kind', 'Kind', 'child'),
    V('die Sonne', 'Sonne', 'sun'),
    V('der Mond', 'Mond', 'moon'),
    V('der Weg', 'Weg', 'way'),
    V('die Wahrheit', 'Wahrheit', 'truth'),
    V('das Leben', 'Leben', 'life'),
    V('die Finsternis', 'Finsternis', 'darkness'),
    V('der Anfang', 'Anfang', 'beginning'),
    V('sehen', 'sehen', 'to see'),
    V('kommen', 'kommen', 'to come'),
  ],
  rules: [
    { n: '1', text: T('Masculine {der}, feminine {die}, neuter {das}; plural {die} for all.') },
    { n: '2', text: T('In the direct object only the masculine changes: {der} becomes {den}.') },
    { n: '3', text: T('Learn the noun with its article: {die Sonne}, not just {Sonne}.') },
  ],
  notes: [
    { label: T('Article joined to the preposition'), text: T('{im} is {in dem} "in the", {am} is {an dem} "at the", {zum} is {zu dem} "to the", {zur} is {zu der} "to the", {vom} is {von dem} "from the".') },
  ],
  examples: [
    { text: 'Ich bin der Weg und die Wahrheit und das Leben', gloss: T('I am the way and the truth and the life.') },
    { text: 'Ich bin die Tür', gloss: T('I am the door.') },
    { text: 'Da schied Gott das Licht von der Finsternis', gloss: T('Then God separated the light from the darkness.') },
    { text: 'Die Mutter sieht den Mond.', gloss: T('The mother sees the moon.') },
  ],
  tables: [
    { caption: T('The definite article in the four cases'), head: [T('Role'), 'Masc.', 'Fem.', T('Neuter'), 'Plural'], rows: [[T('subject (nominative)'), 'der', 'die', 'das', 'die'], [T('direct object (accusative)'), 'den', 'die', 'das', 'die'], [T('to whom (dative)'), 'dem', 'der', 'dem', 'den'], [T('whose (genitive)'), 'des', 'der', 'des', 'der']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which article goes with {Kind}?'), options: [T('das'), T('der'), T('die')], answer: 0, explanation: T('{Kind} is neuter, whatever the sex of the child.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the definite article: "Hier ist ___ Mutter" ("Here is the mother").'), answer: 'die', hint: T('Feminine, subject.'), explanation: T('The feminine article of the subject is {die}.') },
    { kind: 'choose', prompt: T('Fill in: "Ich sehe ___ Vater" ("I see the father").'), options: [T('den'), T('der'), T('die')], answer: 0, explanation: T('The father receives the action of seeing: he is the direct object, and the masculine goes from {der} to {den}.') },
    { kind: 'match', prompt: T('Match the short form with the two words.'), pairs: [{ a: 'im', b: 'in dem' }, { a: 'zum', b: 'zu dem' }, { a: 'zur', b: 'zu der' }, { a: 'vom', b: 'von dem' }], answer: [0, 1, 2, 3], explanation: T('The last letter shows the article: {m} from {dem}, {r} from {der}.') },
  ],
};
