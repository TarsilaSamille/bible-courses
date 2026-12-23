import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('"Who, this, that"'),
  subtitle: T('ὅς, οὗτος, ἐκεῖνος'),
  section: T('The sentence'),
  bibleRef: ['JHN.1.2', 'JHN.1.9', 'JHN.2.22', 'MRK.4.35', 'JHN.15.20'],
  body: C(`The relative ties a clause to a noun. The demonstratives point.

## The relative {ὅς}, {ἥ}, {ὅ}

It takes the gender and number of the noun it refers to, but its case depends on its role in its own clause. In {τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς} "the word that Jesus spoke", {λόγῳ} is dative and {ὅν} is accusative, because it is the object of {εἶπεν}.

## Do not confuse

The relative has a rough breathing and an accent: {ἥ} "who, which", but {ἡ} "the"; {ὅ} "which, what", but {ὁ} "the".

## {οὗτος} and {ἐκεῖνος}

{οὗτος}, {αὕτη}, {τοῦτο} is "this"; {ἐκεῖνος}, {ἐκείνη}, {ἐκεῖνο} is "that". With a noun they stand outside the article: {οὗτος ὁ ἄνθρωπος} or {ὁ ἄνθρωπος οὗτος} "this man". Alone they work as pronouns: {οὗτος ἦν ἐν ἀρχῇ} "this one was in the beginning".

## Attraction

Sometimes the relative takes the case of the noun beside it. In {τοῦ λόγου οὗ ἐγὼ εἶπον} "the word that I said", one would expect {ὅν}.`),
  vocab: [
    V('ὅς', 'ὅς', 'who, which, that'),
    V('οὗτος', 'οὗτος', 'this'),
    V('ἐκεῖνος', 'ἐκεῖνος', 'that'),
    V('ἀληθινός', 'ἀληθινός', 'true, genuine'),
    V('φωτίζω', 'φωτίζω', 'to give light to'),
    V('γραφή', 'γραφή', 'scripture, writing'),
    V('μνημονεύω', 'μνημονεύω', 'to remember'),
    V('δοῦλος', 'δοῦλος', 'slave, servant'),
    V('ὅσος', 'ὅσος', 'as much as, all that'),
  ],
  rules: [
    { n: '1', text: T('Relative: gender and number of the noun it refers to; case from its own clause.') },
    { n: '2', text: T('{οὗτος} and {ἐκεῖνος} with a noun: outside the article.') },
    { n: '3', text: T('The {τ-} of {τοῦτο} is missing in the masculine and feminine nominative: {οὗτος}, {αὕτη}, {οὗτοι}, {αὗται}.') },
  ],
  notes: [
    { label: T('{Αὕτη} or {αὐτή}'), text: T('Only the marks separate {αὕτη} "this" from {αὐτή} "she herself". The first has a rough breathing and the accent at the start; the second, a smooth one and the accent at the end.') },
  ],
  examples: [
    { text: 'οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν', translit: 'houtos ēn en archē pros ton theon', gloss: T('This one was in the beginning with God.') },
    { text: 'τὸ φῶς τὸ ἀληθινόν, ὃ φωτίζει πάντα ἄνθρωπον', translit: 'to phōs to alēthinon, ho phōtizei panta anthrōpon', gloss: T('the true light, which gives light to every person') },
    { text: 'ἐπίστευσαν τῇ γραφῇ καὶ τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς', translit: 'episteusan tē graphē kai tō logō hon eipen ho Iēsous', gloss: T('They believed the Scripture and the word that Jesus spoke.') },
    { text: 'ἐν ἐκείνῃ τῇ ἡμέρᾳ', translit: 'en ekeinē tē hēmera', gloss: T('on that day') },
  ],
  tables: [
    { caption: T('The relative'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'ὅς', 'ἥ', 'ὅ'], [T('genitive singular'), 'οὗ', 'ἧς', 'οὗ'], [T('dative singular'), 'ᾧ', 'ᾗ', 'ᾧ'], [T('accusative singular'), 'ὅν', 'ἥν', 'ὅ'], [T('nominative plural'), 'οἵ', 'αἵ', 'ἅ'], [T('genitive plural'), 'ὧν', 'ὧν', 'ὧν'], [T('dative plural'), 'οἷς', 'αἷς', 'οἷς'], [T('accusative plural'), 'οὕς', 'ἅς', 'ἅ']] },
    { caption: T('οὗτος "this"'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'οὗτος', 'αὕτη', 'τοῦτο'], [T('genitive singular'), 'τούτου', 'ταύτης', 'τούτου'], [T('dative singular'), 'τούτῳ', 'ταύτῃ', 'τούτῳ'], [T('accusative singular'), 'τοῦτον', 'ταύτην', 'τοῦτο'], [T('nominative plural'), 'οὗτοι', 'αὗται', 'ταῦτα'], [T('genitive plural'), 'τούτων', 'τούτων', 'τούτων'], [T('dative plural'), 'τούτοις', 'ταύταις', 'τούτοις'], [T('accusative plural'), 'τούτους', 'ταύτας', 'ταῦτα']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς}, why is {ὅν} accusative?'), options: [T('It is the object of {εἶπεν}.'), T('It copies the case of {λόγῳ}.'), T('It is the subject of {εἶπεν}.')], answer: 0, explanation: T('The case of the relative comes from its own clause: Jesus spoke what? The word.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the relative: "ἡ ἐντολὴ ___ ἔχομεν" ("the commandment that we have").'), answer: ['ἥν', 'ἣν'], hint: T('Feminine singular, and it is the object of {ἔχομεν}.'), explanation: T('The gender comes from {ἐντολή}; the accusative, from its role as object.') },
    { kind: 'choose', prompt: T('How do you say "this world"?'), options: [T('ὁ κόσμος οὗτος'), T('ὁ αὐτὸς κόσμος'), T('ἐκεῖνος ὁ κόσμος')], answer: 0, explanation: T('{οὗτος} stands outside the article. {ὁ αὐτὸς κόσμος} is "the same world" and {ἐκεῖνος} is "that".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'ἡ', b: T('the (article)') }, { a: 'ἥ', b: T('which (relative)') }, { a: 'αὕτη', b: T('this') }, { a: 'αὐτή', b: T('she herself') }], answer: [0, 1, 2, 3], explanation: T('Accent and breathing are the only difference in each pair.') },
  ],
};
