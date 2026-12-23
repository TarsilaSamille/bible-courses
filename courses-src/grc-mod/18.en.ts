import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Other types of noun'),
  subtitle: T('το πνεύμα, το έθνος, η πόλη'),
  section: T('Noun and article'),
  bibleRef: ['JHN.4.24'],
  body: C(`Some very common nouns, above all in the Bible, form the plural in another way.

## Neuters in -μα

They gain {-τα}: {το όνομα}, {τα ονόματα} "the names"; {το πνεύμα} "the spirit", {τα πνεύματα}; {το σώμα} "the body", {τα σώματα}. The stress moves forward when the word grows: {όνομα}, {ονόματα}.

## Neuters in -ος

They look masculine, but the article is {το}. The plural is in {-η}: {το έθνος} "the nation", {τα έθνη}; {το λάθος} "the mistake", {τα λάθη}; {το μέρος} "the place", {τα μέρη}.

## Old feminines in -η

Some have a plural in {-εις}: {η πόλη} "the city", {οι πόλεις}; {η δύναμη} "the power", {οι δυνάμεις}; {η πίστη} "faith" follows the same pattern.

## Masculines in -άς

They gain {-δες}: {ο ψαράς} "the fisherman", {οι ψαράδες}; so does {ο παππούς} "the grandfather", {οι παππούδες}.

## The object

In the accusative the neuters stay the same, and so do the feminines: {βλέπω τις πόλεις}. The masculine loses {-ς} in the singular: {τον ψαρά}.`),
  vocab: [
    V('πνεύμα', 'πνεύμα', 'spirit'),
    V('σώμα', 'σώμα', 'body'),
    V('έθνος', 'έθνος', 'nation'),
    V('λάθος', 'λάθος', 'mistake'),
    V('μέρος', 'μέρος', 'place, part'),
    V('πόλη', 'πόλη', 'city'),
    V('δύναμη', 'δύναμη', 'power, strength'),
    V('πίστη', 'πίστη', 'faith'),
    V('ψαράς', 'ψαράς', 'fisherman'),
    V('παππούς', 'παππούς', 'grandfather'),
    V('θέλημα', 'θέλημα', 'will'),
  ],
  rules: [
    { n: '1', text: T('Neuter in {-μα}: plural {-ματα}.') },
    { n: '2', text: T('Neuter in {-ος}: plural {-η}.') },
    { n: '3', text: T('{η πόλη}, {η δύναμη}: plural in {-εις}.') },
  ],
  notes: [
    { label: T('The light and the lights'), text: T('{το φως} has a plural of its own: {τα φώτα}. It belongs to the same family as ancient {φῶς}, {φῶτα}.') },
  ],
  examples: [
    { text: 'πνεῦμα ὁ θεός', translit: 'pnévma o theós', gloss: T('Ancient Greek, without the verb: God is spirit.') },
    { text: 'Ο Θεός είναι πνεύμα.', translit: 'o theós íne pnévma', gloss: T('Today\'s Greek, with the verb: God is spirit.') },
    { text: 'Ο Πέτρος και ο Ανδρέας ήταν ψαράδες.', translit: 'o pétros ke o andhréas ítan psarádhes', gloss: T('Peter and Andrew were fishermen.') },
  ],
  tables: [
    { caption: T('Four plurals'), head: [T('Type'), 'Singular', 'Plural'], rows: [[T('neuter -μα'), 'το πνεύμα', 'τα πνεύματα'], [T('neuter -ος'), 'το έθνος', 'τα έθνη'], [T('feminine -η'), 'η πόλη', 'οι πόλεις'], [T('masculine -άς'), 'ο ψαράς', 'οι ψαράδες']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {το σώμα}?'), options: [T('τα σώματα'), T('οι σώμες'), T('τα σώμη')], answer: 0, explanation: T('Neuters in {-μα} make {-ματα}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural of {η πόλη}: "οι ___" ("the cities").'), answer: 'πόλεις', hint: T('The ending is not {-ες}.'), explanation: T('{πόλη} keeps the ancient plural in {-εις}.') },
    { kind: 'choose', prompt: T('Which article does {έθνος} take?'), options: [T('το'), T('ο'), T('η')], answer: 0, explanation: T('It is neuter, despite the ending {-ος}: {το έθνος}, {τα έθνη}.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'το λάθος', b: 'τα λάθη' }, { a: 'το όνομα', b: 'τα ονόματα' }, { a: 'η δύναμη', b: 'οι δυνάμεις' }, { a: 'ο ψαράς', b: 'οι ψαράδες' }], answer: [0, 1, 2, 3], explanation: T('Each type has its own plural; the article helps you recognize the type.') },
  ],
};
