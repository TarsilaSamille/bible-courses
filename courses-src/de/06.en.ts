import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Inside the noun'),
  subtitle: T('der Mensch, den Menschen; der Weinstock'),
  section: T('Nouns'),
  bibleRef: ['PSA.23.1', 'MAT.4.4', 'GEN.1.27'],
  body: C(`Every German noun has a gender, a number (singular or plural) and a case. The article shows most of this; the noun itself changes little.

## Compounds

In a compound the last part is in charge. {der Wein} "wine" + {der Stock} "stock, stem" gives {der Weinstock} "the vine". {der Tag} "the day" + {die Zeit} "time" gives {die Tageszeit} "the time of day", feminine because of {Zeit}. Sometimes a linking letter comes in: {Geburt} "birth" + {s} + {Tag} gives {der Geburtstag} "the birthday".

## Little things

{-chen} and {-lein} mean "little" and make the noun neuter: {das Brötchen} "the bread roll". That is why {das Mädchen} "the girl" is neuter.

## Masculines with -n

Some masculine nouns gain {-n} or {-en} in every form except the singular subject: {der Mensch} "the human being", but {Gott liebt den Menschen} "God loves the human being". Likewise {der Hirte} "the shepherd", {den Hirten}; {der Name} "the name", {den Namen}; {der Herr} "the lord", {den Herrn}. Most of them name people or animals.`),
  vocab: [
    V('der Wein', 'Wein', 'wine'),
    V('der Tag', 'Tag', 'day'),
    V('die Tageszeit', 'Tageszeit', 'time of day'),
    V('der Geburtstag', 'Geburtstag', 'birthday'),
    V('das Mädchen', 'Mädchen', 'girl'),
    V('der Hirte', 'Hirte', 'shepherd'),
    V('der Name', 'Name', 'name'),
    V('der Herr', 'Herr', 'lord, sir'),
    V('lieben', 'lieben', 'to love'),
    V('schaffen', 'schaffen', 'to create'),
  ],
  rules: [
    { n: '1', text: T('A compound takes the gender of its last part.') },
    { n: '2', text: T('A noun in {-chen} or {-lein} is neuter.') },
    { n: '3', text: T('{der Mensch}, {der Hirte}, {der Herr}, {der Name}: with {-n} or {-en} outside the singular subject.') },
  ],
  notes: [
    { label: T('Herr in singular and plural'), text: T('In the singular {Herr} gains only {-n}: {den Herrn}. The plural is {die Herren} "the lords, the gentlemen". One {e} makes the difference.') },
  ],
  examples: [
    { text: 'Der HERR ist mein Hirte', gloss: T('The Lord is my shepherd.') },
    { text: 'Der Mensch lebt nicht vom Brot allein', gloss: T('Man does not live by bread alone.') },
    { text: 'Und Gott schuf den Menschen', gloss: T('And God created the human being.') },
  ],
  tables: [
    { caption: T('Masculines with -n'), head: [T('Role'), T('human being'), T('shepherd'), T('lord')], rows: [[T('subject'), 'der Mensch', 'der Hirte', 'der Herr'], [T('direct object'), 'den Menschen', 'den Hirten', 'den Herrn'], [T('to whom (dative)'), 'dem Menschen', 'dem Hirten', 'dem Herrn'], [T('whose (genitive)'), 'des Menschen', 'des Hirten', 'des Herrn'], ['plural', 'die Menschen', 'die Hirten', 'die Herren']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which article goes with {Tageszeit}, from {der Tag} + {die Zeit}?'), options: [T('die'), T('der'), T('das')], answer: 0, explanation: T('The last part is {Zeit}, feminine, and it decides.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {Mensch}: "Gott liebt den ___" ("God loves the human being").'), answer: 'Menschen', hint: T('It is the direct object, and this masculine gains an ending.'), explanation: T('{der Mensch} gains {-en} in every form except the singular subject.') },
    { kind: 'choose', prompt: T('Why is {Mädchen} neuter?'), options: [T('Because it ends in {-chen}'), T('Because it is a compound'), T('Because it is plural')], answer: 0, explanation: T('The gender follows the ending, not the sex of the person.') },
    { kind: 'match', prompt: T('Match the word with its parts.'), pairs: [{ a: 'der Weinstock', b: 'der Wein + der Stock' }, { a: 'die Tageszeit', b: 'der Tag + die Zeit' }, { a: 'das Himmelreich', b: 'der Himmel + das Reich' }, { a: 'der Geburtstag', b: 'die Geburt + der Tag' }], answer: [0, 1, 2, 3], explanation: T('The article of the compound is that of the second part.') },
  ],
};
