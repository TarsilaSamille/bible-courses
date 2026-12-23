import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Spelling'),
  subtitle: T('das Himmelreich, groß, dass'),
  section: T('First steps'),
  bibleRef: ['JHN.20.28', 'MAT.5.3', 'JHN.3.16'],
  body: C(`Three habits of German spelling stand out: capital letters, long words and the letter {ß}.

## Every noun has a capital

The name of a person, thing or idea takes a capital anywhere in the sentence: {das Haus} "the house", {der Glaube} "faith". This helps reading: capitals show where the nouns are. {ich} "I" stays small in mid-sentence, unlike English.

## Words that join

German joins words without a space: {Himmel} "heaven" + {Reich} "kingdom" gives {Himmelreich} "kingdom of heaven". Read from the end: the last part tells you what the thing is.

## ß or ss

After a long vowel or a vowel pair use {ß}: {groß} "big", {heiß} "hot". After a short vowel use {ss}: {der Fluss} "the river", {dass} "that".

## The spelling of the Luther Bible

The verses in this course come from the 1912 edition, in the old spelling. There you read {daß}, {muß}, {laßt}; today people write {dass}, {muss}, {lasst}. The sound is the same.

## The comma

A comma separates a clause that depends on another: {Ich weiß, dass er kommt} "I know that he is coming". English has no comma there.`),
  vocab: [
    V('das Haus', 'Haus', 'house'),
    V('der Glaube', 'Glaube', 'faith'),
    V('der Himmel', 'Himmel', 'heaven, sky'),
    V('das Himmelreich', 'Himmelreich', 'kingdom of heaven'),
    V('der Weinstock', 'Weinstock', 'vine'),
    V('das Abendmahl', 'Abendmahl', 'supper, Lord\'s Supper'),
    V('der Handschuh', 'Handschuh', 'glove'),
    V('der Fluss', 'Fluss', 'river'),
    V('groß', 'groß', 'big, great'),
    V('dass', 'dass', 'that'),
  ],
  rules: [
    { n: '1', text: T('A noun has a capital anywhere in the sentence.') },
    { n: '2', text: T('{ß} after a long vowel or vowel pair; {ss} after a short vowel.') },
    { n: '3', text: T('Where the 1912 Bible has {daß}, people now write {dass}.') },
  ],
  notes: [
    { label: T('HERR in capitals'), text: T('{Herr} is "lord" or "sir". In the Luther Bible {HERR} in full capitals marks "the Lord", and in the Old Testament it stands for the name of God. Without a German keyboard people write {ae}, {oe}, {ue} and {ss} for {ä}, {ö}, {ü} and {ß}.') },
  ],
  examples: [
    { text: 'Mein HERR und mein Gott!', gloss: T('My Lord and my God!') },
    { text: 'daß er seinen eingeborenen Sohn gab', gloss: T('That he gave his only begotten Son.') },
    { text: 'Ich weiß, dass das Haus groß ist.', gloss: T('I know that the house is big.') },
  ],
  tables: [
    { caption: T('Spelling of 1912 and today'), head: [T('1912 Bible'), T('Today'), T('Meaning')], rows: [['daß', 'dass', T('that')], ['muß', 'muss', T('must')], ['laßt', 'lasst', T('let')], ['groß', 'groß', T('big, great')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is written correctly?'), options: [T('Das licht ist im haus.'), T('Das Licht Ist im Haus.'), T('Das Licht ist im Haus.')], answer: 2, explanation: T('{Licht} and {Haus} are nouns and take a capital; {ist} is a verb and does not.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in, in today\'s spelling: "Ich weiß, ___ er kommt" ("I know that he is coming").'), answer: 'dass', hint: T('In the 1912 Bible it is {daß}.'), explanation: T('The vowel is short, so today it is written with {ss}.') },
    { kind: 'choose', prompt: T('Which of these spellings is still correct today?'), options: [T('muß'), T('Fluß'), T('groß')], answer: 2, explanation: T('In {groß} the vowel is long and {ß} stays. The others have a short vowel: {muss}, {Fluss}.') },
    { kind: 'match', prompt: T('Match the compound with its meaning.'), pairs: [{ a: 'Himmelreich', b: T('kingdom of heaven') }, { a: 'Weinstock', b: T('vine') }, { a: 'Abendmahl', b: T('supper') }, { a: 'Handschuh', b: T('glove') }], answer: [0, 1, 2, 3], explanation: T('{Handschuh} is a "shoe for the hand": {Hand} "hand" + {Schuh} "shoe". The last part is the base.') },
  ],
};
