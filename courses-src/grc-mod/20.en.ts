import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('"The", "a" or nothing'),
  subtitle: T('ο άνθρωπος, ένας άνθρωπος, άνθρωποι'),
  section: T('Noun and article'),
  bibleRef: ['LUK.15.11'],
  body: C(`Greek has a definite article, an indefinite article and, quite often, no article at all.

## A, an

{ένας} is masculine, {μία} or {μια} is feminine, {ένα} is neuter: {ένας άνθρωπος} "a man", {μια γυναίκα} "a woman", {ένα παιδί} "a child". In the accusative the masculine is {έναν}: {βλέπω έναν άνθρωπο}. It is the same word as the number "one".

## Not in the plural

As in English, there is no plural of "a": use no article, or {μερικοί} "some": {έχω φίλους} "I have friends".

## When nothing is used

With a job or role, where English has "a": {είναι δάσκαλος} "he is a teacher". With an indefinite amount: {θέλω ψωμί} "I want bread". With {έχω} and abstract things: {έχω ελπίδα} "I have hope".

## When ο, η, το is used

With a proper name, {ο Παύλος}; with a possessive, {ο φίλος μου}; with ideas in general, {η αγάπη} "love"; with a whole group, {οι άνθρωποι} "people in general". In these cases English often has no article.

## Adjective with article

The article can turn an adjective into a noun: {οι φτωχοί} "the poor", {το καλό} "the good".`),
  vocab: [
    V('ένας', 'ένας', 'a, one'),
    V('μία', 'ένας', 'a, one, feminine'),
    V('μερικοί', 'μερικοί', 'some'),
    V('φτωχός', 'φτωχός', 'poor'),
    V('πλούσιος', 'πλούσιος', 'rich'),
    V('γιατρός', 'γιατρός', 'doctor'),
    V('βασιλιάς', 'βασιλιάς', 'king'),
    V('προφήτης', 'προφήτης', 'prophet'),
    V('χωριό', 'χωριό', 'village'),
    V('ιστορία', 'ιστορία', 'story, history'),
  ],
  rules: [
    { n: '1', text: T('{ένας}, {μία}, {ένα}; masculine accusative {έναν}.') },
    { n: '2', text: T('A job after {είμαι}: no article.') },
    { n: '3', text: T('Proper name, possessive and general idea: with the definite article.') },
  ],
  notes: [
    { label: T('Ancient Greek had no "a"'), text: T('New Testament Greek usually left the noun alone, or put {τις} "a certain" after it: {ἄνθρωπός τις} "a certain man". Today\'s Greek uses {ένας}.') },
  ],
  examples: [
    { text: 'ἄνθρωπός τις εἶχεν δύο υἱούς', translit: 'ánthropós tis íkhen dhío iús', gloss: T('Ancient Greek: A certain man had two sons.') },
    { text: 'Ένας άνθρωπος είχε δύο γιους.', translit: 'énas ánthropos íkhe dhío yus', gloss: T('Today\'s Greek: A man had two sons.') },
    { text: 'Ο Λουκάς ήταν γιατρός.', translit: 'o lukás ítan yatrós', gloss: T('Luke was a doctor.') },
  ],
  tables: [
    { caption: T('The indefinite article'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative'), 'ένας φίλος', 'μια φίλη', 'ένα βιβλίο'], [T('accusative'), 'έναν φίλο', 'μια φίλη', 'ένα βιβλίο']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Mary is a teacher" is:'), options: [T('Μαρία είναι η δασκάλα.'), T('Η Μαρία είναι ένας δασκάλα.'), T('Η Μαρία είναι δασκάλα.')], answer: 2, explanation: T('The proper name takes {η}, and the job has no article.') },
  exercises: [
    { kind: 'fill', prompt: T('Add "an": "Βλέπω ___ άγγελο" ("I see an angel").'), answer: 'έναν', hint: T('Masculine, accusative.'), explanation: T('A masculine object takes {έναν}, with {ν}.') },
    { kind: 'choose', prompt: T('{οι φτωχοί} means:'), options: [T('a poor man'), T('poverty'), T('the poor')], answer: 2, explanation: T('The plural article makes the adjective the name of a group.') },
    { kind: 'match', prompt: T('Match the noun with "a".'), pairs: [{ a: 'προφήτης', b: 'ένας' }, { a: 'ιστορία', b: 'μία' }, { a: 'χωριό', b: 'ένα' }], answer: [0, 1, 2], explanation: T('{-ης} is masculine, {-α} feminine and {-ο} neuter.') },
  ],
};
