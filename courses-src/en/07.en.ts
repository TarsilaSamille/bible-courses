import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Reading: the Lord\'s Prayer and Psalm 23'),
  subtitle: T('Our Father; thy kingdom come; thou art with me'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13', 'PSA.23.1-6'],
  body: C(`These two texts use {thou}, the older English "you" for one person. Knowing it opens up the whole KJV.

## The family of thou

{thou} is the subject, {thee} is the object, {thy} and {thine} show possession. Today all of this is {you}, {your} and {yours}. In the KJV, {thou} speaks to one person, and {ye} to several.

The verb goes with {thou} by adding {-est} or {-st}: {thou preparest} "you prepare". {thou art} is "you are".

## The Lord's Prayer

{which art in heaven}: today, {who are in heaven}. The KJV uses {which} for people too.

{Hallowed be thy name} and {Thy kingdom come} are wishes: "may your name be kept holy", "may your kingdom come". The verb stays in the base form, {be} and {come}, without {-s}, because a wish is expressed.

{Give us}, {forgive us} and {deliver us} are direct commands or requests: the base form, with no subject.

## Psalm 23

{I shall not want} does not mean "I will not wish". Here {want} has its older meaning, "to lack": I will have all I need.

{he maketh}, {he leadeth}, {he restoreth} are presents, today {makes}, {leads}, {restores}. {my cup runneth over} is "my cup overflows".

In verse 4 the psalm moves from {he} to {thou}: the one who was speaking about God now speaks to God.`),
  vocab: [
    V('heaven', 'heaven', 'the place where God is'),
    V('name', 'name', 'what someone is called'),
    V('kingdom', 'kingdom', 'land or rule of a king'),
    V('will', 'will', 'what someone wishes'),
    V('forgive', 'forgive', 'to pardon'),
    V('shepherd', 'shepherd', 'one who looks after sheep'),
    V('want', 'want', 'to lack (older); to wish for (today)'),
    V('lead', 'lead', 'to show the way'),
    V('soul', 'soul', 'the inner self'),
    V('fear', 'fear', 'to be afraid of'),
    V('evil', 'evil', 'what is bad'),
    V('cup', 'cup', 'vessel for drinking'),
  ],
  rules: [
    { n: '1', text: T('{thou} subject, {thee} object, {thy} possessive; today {you, you, your}.') },
    { n: '2', text: T('A wish with the base form: {Thy kingdom come}.') },
    { n: '3', text: T('Command or request: base form with no subject, {Give us}.') },
  ],
  notes: [
    { label: T('thy or thine'), text: T('In the KJV, {thine} appears before a vowel sound or {h}, as in {thine heart}, and also on its own: {thine is the kingdom} "the kingdom is yours". Before a consonant, {thy} is usual: {thy rod}.') },
  ],
  examples: [
    { text: 'Our Father which art in heaven, Hallowed be thy name', gloss: T('Our Father in heaven, may your name be kept holy.') },
    { text: 'Give us this day our daily bread', gloss: T('Give us today the bread we need.') },
    { text: 'The LORD is my shepherd; I shall not want', gloss: T('The Lord looks after me; I will lack nothing.') },
    { text: 'I will fear no evil: for thou art with me', gloss: T('I will not be afraid of harm, because you are with me.') },
  ],
  tables: [
    { caption: T('The family of thou'), head: [T('Role'), 'KJV', T('Today')], rows: [[T('subject'), 'thou', 'you'], [T('object'), 'thee', 'you'], [T('possessive, before the noun'), 'thy, thine', 'your'], [T('possessive, on its own'), 'thine', 'yours']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {I shall not want}, {want} means:'), options: [T('to desire'), T('to lack'), T('to ask')], answer: 1, explanation: T('It is the older meaning of the verb. Today {want} is "to wish for".') },
  exercises: [
    { kind: 'fill', prompt: T('Write it with today\'s word: "___ kingdom come" (KJV: {Thy}).'), answer: 'Your', hint: T('The possessive of {you}, before the noun.'), explanation: T('{thy} is the older form of {your}. {yours} is used on its own.') },
    { kind: 'choose', prompt: T('Why is there no {-s} on {come} in {Thy kingdom come}?'), options: [T('because it is in the past'), T('because it expresses a wish'), T('because {kingdom} is plural')], answer: 1, explanation: T('In a wish the verb stays in the base form: "may your kingdom come".') },
    { kind: 'match', prompt: T('Match the KJV with today\'s English.'), pairs: [{ a: 'thou art', b: 'you are' }, { a: 'he leadeth', b: 'he leads' }, { a: 'with thee', b: 'with you' }, { a: 'thine is', b: 'yours is' }], answer: [0, 1, 2, 3], explanation: T('{-eth} becomes {-s}, and the family of {thou} becomes the family of {you}.') },
  ],
};
