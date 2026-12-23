import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The plural'),
  subtitle: T('οι άνθρωποι, οι γυναίκες, τα παιδιά'),
  section: T('Noun and article'),
  bibleRef: ['MAT.5.9'],
  body: C(`In the plural both the article and the noun ending change. The article is {οι} (i) for masculine and feminine, and {τα} (ta) for neuter.

## Masculines

{-ος} becomes {-οι}: {ο άνθρωπος}, {οι άνθρωποι} (i ánthropi) "the people". {-ας} and {-ης} become {-ες}: {οι πατέρες} (i patéres) "the fathers", {οι μαθητές} (i mathités) "the disciples".

## Feminines

{-α} and {-η} become {-ες}: {οι γυναίκες} (i yinékes) "the women", {οι αδελφές} (i adhelfés) "the sisters".

## Neuters

{-ο} becomes {-α}: {τα βιβλία} (ta vivlía) "the books". {-ι} becomes {-ια}: {τα παιδιά} (ta pedhyá) "the children". In {-ιά} the i is so quick that it sounds like y, in one syllable with the a.

## Listen carefully

{η} and {οι} sound the same, i. In speech, what separates {η γυναίκα} from {οι γυναίκες} is the noun ending.

## "Is" and "are"

{είναι} serves for both "is" and "are": {Τα βιβλία είναι εδώ} (ta vivlía íne edhó) "the books are here".`),
  vocab: [
    V('αδελφός', 'αδελφός', 'brother (adhelfós)'),
    V('αδελφή', 'αδελφή', 'sister (adhelfí)'),
    V('φίλος', 'φίλος', 'friend (fílos)'),
    V('άγγελος', 'άγγελος', 'angel (ángelos)'),
    V('ημέρα', 'ημέρα', 'day (iméra)'),
    V('δώρο', 'δώρο', 'gift (dhóro)'),
    V('σπίτι', 'σπίτι', 'house, home (spíti)'),
    V('ψωμί', 'ψωμί', 'bread (psomí)'),
    V('εδώ', 'εδώ', 'here (edhó)'),
    V('εκεί', 'εκεί', 'there (ekí)'),
  ],
  rules: [
    { n: '1', text: T('Plural article: {οι} for masculine and feminine, {τα} for neuter.') },
    { n: '2', text: T('{-ος} becomes {-οι}; {-ας}, {-ης}, {-α} and {-η} become {-ες}.') },
    { n: '3', text: T('Neuters: {-ο} becomes {-α}, {-ι} becomes {-ια}.') },
  ],
  notes: [
    { label: T('The accent'), text: T('The strong syllable usually stays where it was: {φίλος}, {φίλοι} (fíli). In neuters in {-ί} the accent moves to the a: {παιδί}, {παιδιά}.') },
  ],
  examples: [
    { text: 'Οι μαθητές είναι εδώ.', translit: 'i mathités íne edhó', gloss: T('The disciples are here.') },
    { text: 'Τα δώρα είναι εκεί.', translit: 'ta dhóra íne ekí', gloss: T('The gifts are there.') },
    { text: 'μακάριοι οἱ εἰρηνοποιοί', translit: 'makárii i irinopií', gloss: T('Ancient Greek, with the same plural in -οι: Blessed are the peacemakers.') },
  ],
  tables: [
    { caption: T('Singular and plural'), head: [T('Ending'), 'Singular', 'Plural'], rows: [['-ος, -οι', 'ο άνθρωπος', 'οι άνθρωποι'], ['-ας, -ες', 'ο πατέρας', 'οι πατέρες'], ['-ης, -ες', 'ο μαθητής', 'οι μαθητές'], ['-α, -ες', 'η γυναίκα', 'οι γυναίκες'], ['-η, -ες', 'η αδελφή', 'οι αδελφές'], ['-ο, -α', 'το βιβλίο', 'τα βιβλία'], ['-ι, -ια', 'το παιδί', 'τα παιδιά']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {η ημέρα}?'), options: [T('οι ημέρες'), T('τα ημέρα'), T('οι ημέροι')], answer: 0, explanation: T('A feminine in {-α} makes {-ες}, with the article {οι}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write only the noun of {το δώρο} in the plural: τα ___'), answer: 'δώρα', hint: T('Neuter in {-ο}.'), explanation: T('Neuters in {-ο} change {-ο} to {-α}.') },
    { kind: 'choose', prompt: T('In speech, what shows that {οι αδελφές} is plural?'), options: [T('the noun ending'), T('the sound of the article'), T('the strong syllable')], answer: 0, explanation: T('{η} and {οι} both sound i, and the stress does not move. Only the ending {-ες} sounds different.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'ο φίλος', b: 'οι φίλοι' }, { a: 'το σπίτι', b: 'τα σπίτια' }, { a: 'η μητέρα', b: 'οι μητέρες' }, { a: 'το βιβλίο', b: 'τα βιβλία' }], answer: [0, 1, 2, 3], explanation: T('Each singular ending has its plural ending, and the article follows.') },
  ],
};
