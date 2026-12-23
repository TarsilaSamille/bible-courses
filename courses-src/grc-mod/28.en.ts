import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('First, second; days and hours'),
  subtitle: T('η τρίτη μέρα, η Κυριακή, στις τρεις'),
  section: T('Numbers and time'),
  bibleRef: ['JHN.2.1', 'MRK.15.25'],
  body: C(`Numbers of order are adjectives and agree with the noun.

## The first ten

{πρώτος}, {δεύτερος}, {τρίτος}, {τέταρτος}, {πέμπτος}, {έκτος}, {έβδομος}, {όγδοος}, {ένατος}, {δέκατος}. {η πρώτη μέρα} "the first day", {το τρίτο βιβλίο} "the third book".

## The days of the week

{Κυριακή} "Sunday" comes from {Κύριος}: it is the Lord's day. Counting from it, {Δευτέρα} "Monday" is the second day, {Τρίτη} "Tuesday" the third, {Τετάρτη} "Wednesday" the fourth, {Πέμπτη} "Thursday" the fifth. {Παρασκευή} "Friday" means "preparation", and {Σάββατο} is "Saturday", the Sabbath.

## When

The day goes into the accusative, without a preposition: {την Κυριακή} "on Sunday", {την τρίτη μέρα} "on the third day". So does duration: {έμεινε τρεις μέρες} "he stayed three days".

## The hours

{Τι ώρα είναι;} "What time is it?". {Είναι τρεις} "it is three". {Είναι τρεις και μισή} "it is half past three". "At three" is {στις τρεις}. The feminine is used, because {ώρα} "hour" is feminine.`),
  vocab: [
    V('πρώτος', 'πρώτος', 'first'),
    V('δεύτερος', 'δεύτερος', 'second'),
    V('τρίτος', 'τρίτος', 'third'),
    V('Κυριακή', 'Κυριακή', 'Sunday'),
    V('Σάββατο', 'Σάββατο', 'Saturday, Sabbath'),
    V('Παρασκευή', 'Παρασκευή', 'Friday'),
    V('ώρα', 'ώρα', 'hour, time'),
    V('μισός', 'μισός', 'half'),
    V('πρωί', 'πρωί', 'morning'),
    V('βράδυ', 'βράδυ', 'evening'),
    V('χρόνος', 'χρόνος', 'year, time'),
  ],
  rules: [
    { n: '1', text: T('The ordinal agrees with the noun: {ο τρίτος}, {η τρίτη}, {το τρίτο}.') },
    { n: '2', text: T('Day and duration: accusative without a preposition.') },
    { n: '3', text: T('"At" + hour: {στις} + feminine number; for "one o\'clock", {στη μία}.') },
  ],
  notes: [
    { label: T('Tuesday or third'), text: T('{η Τρίτη}, with a capital, is Tuesday; {η τρίτη μέρα} is the third day. In {Δευτέρα} the accent differs from the ordinal: {δεύτερη} "second".') },
  ],
  examples: [
    { text: 'τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο ἐν Κανὰ', translit: 'ti iméra ti tríti ghámos eyéneto en kaná', gloss: T('Ancient Greek, with the dative: On the third day there was a wedding in Cana.') },
    { text: 'Την τρίτη μέρα έγινε ένας γάμος στην Κανά.', translit: 'tin tríti méra éyine énas ghámos stin kaná', gloss: T('Today\'s Greek, with the accusative: On the third day there was a wedding in Cana.') },
    { text: 'ἦν δὲ ὥρα τρίτη', translit: 'in dhe óra tríti', gloss: T('Ancient Greek, counting from sunrise: It was the third hour.') },
    { text: 'Την Κυριακή πάμε στην εκκλησία στις δέκα.', translit: 'tin kiriakí páme stin eklisía stis dhéka', gloss: T('On Sunday we go to church at ten.') },
  ],
  tables: [
    { caption: T('The days'), head: [T('Greek'), T('Day'), T('Origin')], rows: [['Κυριακή', T('Sunday'), T('of the Lord')], ['Δευτέρα', T('Monday'), T('second')], ['Τρίτη', T('Tuesday'), T('third')], ['Τετάρτη', T('Wednesday'), T('fourth')], ['Πέμπτη', T('Thursday'), T('fifth')], ['Παρασκευή', T('Friday'), T('preparation')], ['Σάββατο', T('Saturday'), T('rest, from Hebrew')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"On Sunday" is:'), options: [T('η Κυριακή'), T('την Κυριακή'), T('στις Κυριακή')], answer: 1, explanation: T('The time "when" is in the accusative, without a preposition.') },
  exercises: [
    { kind: 'fill', prompt: T('Add "first": "Είναι η ___ μέρα" ("it is the first day").'), answer: 'πρώτη', hint: T('{μέρα} is feminine.'), explanation: T('The feminine of {πρώτος} is {πρώτη}.') },
    { kind: 'choose', prompt: T('{Θα έρθω στις πέντε} means:'), options: [T('I will come in five days'), T('I will come at five'), T('I will come on Thursday')], answer: 1, explanation: T('{στις} + number is the hour; Thursday is {την Πέμπτη}.') },
    { kind: 'match', prompt: T('Match the number with the ordinal.'), pairs: [{ a: 'ένας', b: 'πρώτος' }, { a: 'δύο', b: 'δεύτερος' }, { a: 'τρεις', b: 'τρίτος' }, { a: 'επτά', b: 'έβδομος' }], answer: [0, 1, 2, 3], explanation: T('"First" has its own root; the others recall the number.') },
  ],
};
