import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Contract verbs'),
  subtitle: T('ἀγαπῶ, ποιῶ, πληρῶ'),
  section: T('The verb'),
  bibleRef: ['JHN.3.35', '1JN.4.19', 'JHN.21.15-17', 'MRK.2.7'],
  body: C(`Some verbs have a vowel at the end of the stem: {ἀγαπάω} (agapaō) "love", {ποιέω} (poieō) "do, make", {πληρόω} (plēroō) "fill, fulfil". In the present that vowel merges with the one in the ending.

## Dictionary and text

The dictionary gives the open form, {ἀγαπάω}. In the text you meet the merged one, {ἀγαπῶ} (agapō) "I love". A circumflex is a good sign of merging.

## Verbs in {-άω}

{α} with an "o" sound gives {ω}: {ἀγαπῶμεν}. {α} with an "e" sound gives {α}: {ἀγαπᾶτε}. The iota goes below: {ἀγαπᾷ} (agapa) "he loves".

## Verbs in {-έω}

These are the most numerous. {ε} + {ε} gives {ει}: {ποιεῖτε}. {ε} + {ο} gives {ου}: {ποιοῦμεν}. Before a long vowel or a diphthong the {ε} disappears: {ποιῶ}, {ποιεῖ}.

## Verbs in {-όω}

{ο} + {ε} and {ο} + {ο} give {ου}: {πληροῦτε}, {πληροῦμεν}. With {ει} the result is {οι}: {πληροῖ} (plēroi) "he fulfils".`),
  vocab: [
    V('ἀγαπάω', 'ἀγαπάω', 'to love'),
    V('ποιέω', 'ποιέω', 'to do, to make'),
    V('πληρόω', 'πληρόω', 'to fill, to fulfil'),
    V('λαλέω', 'λαλέω', 'to speak'),
    V('φιλέω', 'φιλέω', 'to love, to be fond of'),
    V('ζητέω', 'ζητέω', 'to seek'),
    V('καλέω', 'καλέω', 'to call'),
    V('ζάω', 'ζάω', 'to live'),
    V('ὅτι', 'ὅτι', 'because, that'),
    V('πατήρ', 'πατήρ', 'father'),
  ],
  rules: [
    { n: '1', text: T('{ε} + {ε} gives {ει}; {ε} + {ο} gives {ου}.') },
    { n: '2', text: T('{α} + {ε} gives {α}; {α} + {ο} gives {ω}.') },
    { n: '3', text: T('{ο} + {ε} gives {ου}; {ο} + {ει} gives {οι}.') },
  ],
  notes: [
    { label: T('Two verbs for love'), text: T('In John 21 Jesus asks with {ἀγαπᾷς} (agapas) and Peter answers with {φιλῶ} (philō); the third time Jesus too uses {φιλεῖς} (phileis). Scholars debate whether a difference is meant there. John uses both verbs for the Father\'s love for the Son.') },
  ],
  examples: [
    { text: 'ὁ πατὴρ ἀγαπᾷ τὸν υἱόν', translit: 'ho patēr agapa ton hyion', gloss: T('The Father loves the Son.') },
    { text: 'τί οὗτος οὕτως λαλεῖ;', translit: 'ti houtos houtōs lalei?', gloss: T('Why does this man speak like this?') },
    { text: 'σὺ γινώσκεις ὅτι φιλῶ σε', translit: 'sy ginōskeis hoti philō se', gloss: T('You know that I love you.') },
  ],
  tables: [
    { caption: T('The present of contract verbs'), head: [T('Person'), 'ἀγαπάω', 'ποιέω', 'πληρόω'], rows: [[T('I'), 'ἀγαπῶ', 'ποιῶ', 'πληρῶ'], [T('you (one)'), 'ἀγαπᾷς', 'ποιεῖς', 'πληροῖς'], [T('he, she, it'), 'ἀγαπᾷ', 'ποιεῖ', 'πληροῖ'], [T('we'), 'ἀγαπῶμεν', 'ποιοῦμεν', 'πληροῦμεν'], [T('you (several)'), 'ἀγαπᾶτε', 'ποιεῖτε', 'πληροῦτε'], [T('they'), 'ἀγαπῶσι(ν)', 'ποιοῦσι(ν)', 'πληροῦσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which dictionary verb does {λαλοῦμεν} come from?'), options: [T('λαλάω'), T('λαλέω'), T('λάλω')], answer: 1, explanation: T('{ου} in "we" comes here from {ε} + {ο}. A verb in {-άω} would give {-ῶμεν}, and one without contraction, {-ομεν}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {ποιέω} in the "you (several)" form, present: ___'), answer: 'ποιεῖτε', hint: T('Two equal vowels meet: {ε} + {ε}.'), explanation: T('{ποιέ} + {ετε}: {ε} + {ε} gives {ει}, with a circumflex.') },
    { kind: 'choose', prompt: T('"You love" (one person) is:'), options: [T('ἀγαπῶ'), T('ἀγαπᾷς'), T('ἀγαπᾶτε')], answer: 1, explanation: T('The final {ς} marks "you" (one), and the iota of {-εις} goes under the {α}.') },
    { kind: 'match', prompt: T('Match the open form with the merged one.'), pairs: [{ a: 'ἀγαπάομεν', b: 'ἀγαπῶμεν' }, { a: 'ποιέομεν', b: 'ποιοῦμεν' }, { a: 'ἀγαπάετε', b: 'ἀγαπᾶτε' }, { a: 'πληρόει', b: 'πληροῖ' }], answer: [0, 1, 2, 3], explanation: T('{αο} gives {ω}, {εο} gives {ου}, {αε} gives {α}, {οει} gives {οι}.') },
  ],
};
