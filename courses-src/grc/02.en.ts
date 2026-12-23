import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The article and the cases'),
  subtitle: T('ὁ, ἡ, τό'),
  section: T('Nouns and the article'),
  bibleRef: ['JHN.1.1-5', 'JHN.8.12'],
  body: C(`The Greek article goes with the noun and shows three things: gender, number and case.

## Three genders

{ὁ} (ho) is masculine: {ὁ λόγος} (ho logos) "the word". {ἡ} (hē) is feminine: {ἡ ζωή} (hē zōē) "life". {τό} (to) is neuter: {τὸ φῶς} (to phōs) "the light". Gender belongs to the Greek word, not to the thing: "word" is not a "he" in English.

## What a case is

Case is the form a word takes according to its role in the sentence. The nominative marks the subject: {ὁ κόσμος} (ho kosmos) "the world". The genitive answers "of whom, of what": {τοῦ κόσμου} (tou kosmou) "of the world". The dative answers "to whom, in what": {τῷ κόσμῳ} (tō kosmō) "to the world". The accusative marks the object: {τὸν κόσμον} (ton kosmon).

## Word order is free

Since the form already tells the role, the subject can come last. In {θεὸς ἦν ὁ λόγος} (theos ēn ho logos) the article is with {λόγος}, so that is the subject. The sentence says "the Word was God".

## There is no "a"

Greek has no indefinite article. {ἄνθρωπος} (anthrōpos) alone can be "man" or "a man".`),
  vocab: [
    V('ὁ', 'ὁ', 'the'),
    V('κόσμος', 'κόσμος', 'world'),
    V('ζωή', 'ζωή', 'life'),
    V('φῶς', 'φῶς', 'light'),
    V('ἄνθρωπος', 'ἄνθρωπος', 'human being, man'),
    V('σκοτία', 'σκοτία', 'darkness'),
    V('ἦν', 'εἰμί', 'was'),
    V('ἐν', 'ἐν', 'in (with dative)'),
    V('ἐγώ', 'ἐγώ', 'I'),
  ],
  rules: [
    { n: '1', text: T('The article agrees with the noun in gender, number and case.') },
    { n: '2', text: T('Nominative: subject. Genitive: "of". Dative: "to, in". Accusative: object.') },
    { n: '3', text: T('In the neuter, nominative and accusative are the same: {τό}, {τά}.') },
  ],
  notes: [
    { label: T('Article with personal names'), text: T('Greek often puts the article before proper names: {ὁ Ἰησοῦς} (ho Iēsous). English does not say "the Jesus", so the article is dropped in translation.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου', translit: 'egō eimi to phōs tou kosmou', gloss: T('I am the light of the world.') },
    { text: 'καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', translit: 'kai to phōs en tē skotia phainei', gloss: T('And the light shines in the darkness.') },
    { text: 'καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων', translit: 'kai hē zōē ēn to phōs tōn anthrōpōn', gloss: T('And the life was the light of human beings.') },
  ],
  tables: [
    { caption: T('The definite article'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'ὁ', 'ἡ', 'τό'], [T('genitive singular'), 'τοῦ', 'τῆς', 'τοῦ'], [T('dative singular'), 'τῷ', 'τῇ', 'τῷ'], [T('accusative singular'), 'τόν', 'τήν', 'τό'], [T('nominative plural'), 'οἱ', 'αἱ', 'τά'], [T('genitive plural'), 'τῶν', 'τῶν', 'τῶν'], [T('dative plural'), 'τοῖς', 'ταῖς', 'τοῖς'], [T('accusative plural'), 'τούς', 'τάς', 'τά']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {τοῦ κόσμου} mean?'), options: [T('to the world'), T('the worlds'), T('of the world')], answer: 2, explanation: T('{τοῦ} is genitive singular, the "of" case.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the article in the dative: "ἐν ___ σκοτίᾳ" ("in the darkness").'), answer: 'τῇ', hint: T('{σκοτία} is feminine, here in the singular.'), explanation: T('The feminine singular dative of the article is {τῇ}, with an iota below.') },
    { kind: 'choose', prompt: T('What is the subject of {θεὸς ἦν ὁ λόγος}?'), options: [T('θεός'), T('ἦν'), T('ὁ λόγος')], answer: 2, explanation: T('The article {ὁ} points out the subject even at the end: "the Word was God".') },
    { kind: 'match', prompt: T('Match the article with its description.'), pairs: [{ a: 'ὁ', b: T('subject, masculine singular') }, { a: 'τήν', b: T('object, feminine singular') }, { a: 'τῶν', b: T('genitive plural') }, { a: 'ταῖς', b: T('dative, feminine plural') }], answer: [0, 1, 2, 3], explanation: T('{τῶν} serves all three genders; the other three also show the gender.') },
  ],
};
