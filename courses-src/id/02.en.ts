import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The simple sentence and word order'),
  subtitle: T('subject, verb, object; adalah'),
  section: T('The sentence'),
  bibleRef: ['GEN.1.1', 'GEN.1.4', 'MAT.5.14'],
  body: C(`The normal order is the same as in English: subject, verb, object. {Allah menciptakan langit} is "God created the sky".

## What is missing

There is no article, no gender and no conjugation. {buku} can be "book", "a book" or "the book"; the context decides. The verb stays the same for every person and every tense.

## Sentences without "to be"

With an adjective, nothing goes in between: {terang itu baik} is, word for word, "light that good", that is, "the light is good". Between two nouns you may add {adalah} "is": {Yesus adalah Tuhan} "Jesus is Lord". In conversation {adalah} is often dropped.

## The noun first, then its description

Adjective, owner and demonstrative follow the noun: {rumah besar} "big house", {rumah saya} "my house", {rumah ini} "this house", {rumah itu} "that house". {itu} also does the job of "the" when the thing is already known.`),
  vocab: [
    V('Allah', 'allah', 'God'),
    V('menciptakan', 'cipta', 'to create'),
    V('langit', 'langit', 'sky, heaven'),
    V('bumi', 'bumi', 'earth'),
    V('terang', 'terang', 'light'),
    V('baik', 'baik', 'good'),
    V('adalah', 'adalah', 'is (between nouns)'),
    V('rumah', 'rumah', 'house'),
    V('besar', 'besar', 'big'),
    V('ini', 'ini', 'this'),
    V('itu', 'itu', 'that; the'),
    V('buku', 'buku', 'book'),
  ],
  rules: [
    { n: '1', text: T('Order: subject, verb, object.') },
    { n: '2', text: T('What describes comes after: noun + adjective + {ini} or {itu}.') },
    { n: '3', text: T('{adalah} links two nouns; it is not used before an adjective.') },
  ],
  notes: [
    { label: T('Allah and Tuhan'), text: T('Indonesian Bibles use {Allah} for "God" and {Tuhan} for "Lord". Both are everyday words among Christians there.') },
  ],
  examples: [
    { text: 'Pada mulanya Allah menciptakan langit dan bumi.', gloss: T('In the beginning God created the heavens and the earth.') },
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('God saw that the light was good.') },
    { text: 'Rumah saya besar.', gloss: T('My house is big.') },
  ],
  tables: [
    { caption: T('After the noun'), head: [T('Indonesian'), T('Meaning')], rows: [['rumah besar', T('big house')], ['rumah saya', T('my house')], ['rumah ini', T('this house')], ['rumah besar itu', T('that big house')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "this book"?'), options: [T('ini buku'), T('buku adalah ini'), T('buku ini')], answer: 2, explanation: T('The demonstrative follows the noun. {ini buku} is a sentence: "this is a book".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Allah ___ langit dan bumi" ("God created the heavens and the earth").'), answer: 'menciptakan', hint: T('It is the verb of Genesis 1:1.'), explanation: T('The verb stands between subject and object and has no past marking.') },
    { kind: 'choose', prompt: T('Which sentence does not take {adalah}?'), options: [T('"Jesus is the Lord"'), T('"David is a king"'), T('"The house is big"')], answer: 2, explanation: T('"Big" is an adjective: {rumah itu besar}. {adalah} only links noun to noun.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'langit', b: T('sky') }, { a: 'bumi', b: T('earth') }, { a: 'terang', b: T('light') }, { a: 'rumah', b: T('house') }], answer: [0, 1, 2, 3], explanation: T('The first three appear in Genesis 1.') },
  ],
};
