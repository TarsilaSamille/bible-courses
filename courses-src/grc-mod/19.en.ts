import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Adjectives and comparison'),
  subtitle: T('καλός, πιο καλός, ο καλύτερος'),
  section: T('Noun and article'),
  bibleRef: ['JHN.10.11', '1CO.13.13'],
  body: C(`An adjective says what something is like, and it agrees with the noun in gender, number and case.

## Three endings

{καλός}, {καλή}, {καλό} "good": {ο καλός φίλος}, {η καλή μητέρα}, {το καλό παιδί}. In the plural: {καλοί}, {καλές}, {καλά}. After a vowel the feminine is usually in {-α}: {νέος}, {νέα}, {νέο} "new, young".

## Its place

The adjective usually comes before the noun, with the article in front: {ο καλός ποιμένας} "the good shepherd". If it comes after, the article is repeated: {ο ποιμένας ο καλός}.

## More than

{πιο} "more" + adjective: {πιο μεγάλος} "bigger". "Than" is {από} + accusative: {Ο Πέτρος είναι πιο μεγάλος από τον Ανδρέα} "Peter is older than Andrew".

Some have a form of their own: {μεγάλος}, {μεγαλύτερος} "bigger"; {καλός}, {καλύτερος} "better"; {κακός}, {χειρότερος} "worse".

## The most

With the article the comparative becomes "the most": {ο πιο μεγάλος}, {ο μεγαλύτερος} "the biggest".

## Much, many, very

{πολύς}, {πολλή}, {πολύ} is "much" with a noun: {πολλοί άνθρωποι} "many people". With an adjective it is {πολύ}: {πολύ καλός} "very good".`),
  vocab: [
    V('καλός', 'καλός', 'good'),
    V('κακός', 'κακός', 'bad'),
    V('μεγάλος', 'μεγάλος', 'big; old in age'),
    V('μικρός', 'μικρός', 'small'),
    V('νέος', 'νέος', 'new, young'),
    V('πιο', 'πιο', 'more'),
    V('καλύτερος', 'καλύτερος', 'better'),
    V('χειρότερος', 'χειρότερος', 'worse'),
    V('πολύς', 'πολύς', 'much, many'),
    V('ποιμένας', 'ποιμένας', 'shepherd'),
    V('άγιος', 'άγιος', 'holy'),
  ],
  rules: [
    { n: '1', text: T('The adjective agrees in gender, number and case: {τον καλό φίλο}.') },
    { n: '2', text: T('Comparison: {πιο} + adjective + {από} + accusative.') },
    { n: '3', text: T('Article + comparative: "the most". {ο καλύτερος} "the best".') },
  ],
  notes: [
    { label: T('The greatest of these'), text: T('In 1 Corinthians 13:13 the ancient text says {μείζων δὲ τούτων ἡ ἀγάπη}. {μείζων} is a comparative, "greater", but among three the sense is "the greatest". Today: {Η πιο μεγάλη είναι η αγάπη}.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ὁ ποιμὴν ὁ καλός', translit: 'eghó imi o pimín o kalós', gloss: T('Ancient Greek: I am the good shepherd.') },
    { text: 'Εγώ είμαι ο καλός ποιμένας.', translit: 'eghó íme o kalós piménas', gloss: T('Today\'s Greek: I am the good shepherd.') },
    { text: 'Η αγάπη είναι πιο μεγάλη από τον φόβο.', translit: 'i aghápi íne pyo megháli apó ton fóvo', gloss: T('Love is greater than fear.') },
  ],
  tables: [
    { caption: T('καλός in three genders'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'καλός', 'καλή', 'καλό'], [T('accusative singular'), 'καλό', 'καλή', 'καλό'], [T('nominative plural'), 'καλοί', 'καλές', 'καλά'], [T('accusative plural'), 'καλούς', 'καλές', 'καλά']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The good sister" is:'), options: [T('η καλός αδελφή'), T('η καλή αδελφή'), T('το καλό αδελφή')], answer: 1, explanation: T('{αδελφή} is feminine, and the adjective takes the feminine ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "more": "Το σπίτι είναι ___ μεγάλο από την εκκλησία" ("the house is bigger than the church").'), answer: 'πιο', hint: T('It comes before the adjective and does not change.'), explanation: T('{πιο} + adjective makes the comparative, and {από} introduces the second term.') },
    { kind: 'choose', prompt: T('{ο καλύτερος μαθητής} means:'), options: [T('a good pupil'), T('the best pupil'), T('the worst pupil')], answer: 1, explanation: T('Article plus comparative gives "the best".') },
    { kind: 'match', prompt: T('Match the adjective with its comparative.'), pairs: [{ a: 'καλός', b: 'καλύτερος' }, { a: 'κακός', b: 'χειρότερος' }, { a: 'μεγάλος', b: 'μεγαλύτερος' }, { a: 'νέος', b: 'πιο νέος' }], answer: [0, 1, 2, 3], explanation: T('The first three have a form of their own; {πιο} serves any ordinary adjective.') },
  ],
};
