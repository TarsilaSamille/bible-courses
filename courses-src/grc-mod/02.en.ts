import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The article and the three genders'),
  subtitle: T('ο λόγος, η αγάπη, το φως'),
  section: T('Noun and article'),
  bibleRef: ['1JN.4.8'],
  body: C(`Every Greek noun has a gender: masculine, feminine or neuter. The word for "the" changes with it: {ο} (o), {η} (i), {το} (to).

## Masculine: ο

{ο λόγος} (o lóghos) "the word", {ο πατέρας} (o patéras) "the father", {ο μαθητής} (o mathitís) "the disciple". The noun usually ends in {-ος}, {-ας} or {-ης}.

## Feminine: η

{η γυναίκα} (i yinéka) "the woman", {η αγάπη} (i aghápi) "love". It usually ends in {-α} or {-η}.

## Neuter: το

{το βιβλίο} (to vivlío) "the book", {το παιδί} (to pedhí) "the child", {το όνομα} (to ónoma) "the name". It usually ends in {-ο}, {-ι} or {-μα}.

Gender belongs to the word, not to the thing: "child" is neuter, "word" is masculine and "love" is feminine.

## Names of people

Greek puts the article before a proper name: {ο Πέτρος} (o pétros) "Peter", {η Μαρία} (i maría) "Mary", {ο Θεός} (o theós) "God".

## A whole sentence

{είναι} (íne) means "is": {Ο Πέτρος είναι μαθητής} "Peter is a disciple".`),
  vocab: [
    V('πατέρας', 'πατέρας', 'father (patéras)'),
    V('μητέρα', 'μητέρα', 'mother (mitéra)'),
    V('γυναίκα', 'γυναίκα', 'woman (yinéka)'),
    V('άνθρωπος', 'άνθρωπος', 'human being, man (ánthropos)'),
    V('μαθητής', 'μαθητής', 'disciple, pupil (mathitís)'),
    V('αγάπη', 'αγάπη', 'love (aghápi)'),
    V('παιδί', 'παιδί', 'child (pedhí)'),
    V('όνομα', 'όνομα', 'name (ónoma)'),
    V('ζωή', 'ζωή', 'life (zoí)'),
    V('είναι', 'είμαι', 'is (íne)'),
  ],
  rules: [
    { n: '1', text: T('Masculine {ο}, feminine {η}, neuter {το}.') },
    { n: '2', text: T('The ending of the noun is a good clue to its gender: {-ος}, {-ας}, {-ης}; {-α}, {-η}; {-ο}, {-ι}, {-μα}.') },
    { n: '3', text: T('A proper name takes the article: {ο Πέτρος}, {η Μαρία}.') },
  ],
  notes: [
    { label: T('Misleading clues'), text: T('{το φως} is neuter although it ends in {-ς}. {η οδός} (i odhós) "the street" is feminine although it ends in {-ος}. So it pays to learn a noun together with its article.') },
  ],
  examples: [
    { text: 'Ο Θεός είναι αγάπη.', translit: 'o theós íne aghápi', gloss: T('God is love.') },
    { text: 'ὁ θεὸς ἀγάπη ἐστίν', translit: 'o theós aghápi estín', gloss: T('Ancient Greek: God is love.') },
    { text: 'Η Μαρία είναι η μητέρα.', translit: 'i maría íne i mitéra', gloss: T('Mary is the mother.') },
  ],
  tables: [
    { caption: T('Article and noun ending'), head: [T('Gender'), T('Article'), T('Examples')], rows: [[T('masculine'), 'ο', 'λόγος, πατέρας, μαθητής'], [T('feminine'), 'η', 'γυναίκα, αγάπη'], [T('neuter'), 'το', 'βιβλίο, παιδί, όνομα']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which article goes with {παιδί}?'), options: [T('ο'), T('η'), T('το')], answer: 2, explanation: T('A noun in {-ι} is neuter: {το παιδί}.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the article: "___ γυναίκα" ("the woman").'), answer: 'η', hint: T('Feminine noun in {-α}.'), explanation: T('The feminine article is {η}, read i.') },
    { kind: 'choose', prompt: T('How do you say "Peter is a disciple"?'), options: [T('Πέτρος είναι ο μαθητής.'), T('Η Πέτρος είναι μαθητής.'), T('Ο Πέτρος είναι μαθητής.')], answer: 2, explanation: T('A man\'s name takes {ο}, and "disciple" has no article because it only says what he is.') },
    { kind: 'match', prompt: T('Match the noun with its gender.'), pairs: [{ a: 'πατέρας', b: T('masculine') }, { a: 'αγάπη', b: T('feminine') }, { a: 'βιβλίο', b: T('neuter') }], answer: [0, 1, 2], explanation: T('{-ας} is a masculine ending, {-η} feminine and {-ο} neuter.') },
  ],
};
