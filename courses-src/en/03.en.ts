import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The present simple'),
  subtitle: T('I know, he knows, they do not know'),
  section: T('The verb'),
  bibleRef: ['JHN.10.27', 'MAT.6.28', '1CO.13.4'],
  body: C(`The present simple speaks of what happens in general, what is repeated and what is true: {we pray every day}.

## A single ending

The base form serves for {I}, {you}, {we} and {they}. With {he}, {she} and {it}, add {-s}: {I know}, {he knows}.

After {s}, {x}, {ch}, {sh} and {o}, use {-es}: {he teaches}, {he goes}. Consonant + {y} becomes {-ies}: {cry}, {he cries} "he calls out".

## Saying no

Use {do not} or {does not} + base form: {they do not hear}, {he does not hear}. The {-s} is already in {does}, so {hear} goes without it. Short form: {don't}, {doesn't}.

## Asking

{do} or {does} comes before the subject: {Do you know him?}, {Does he know you?}.

## In the KJV

The ending {-eth} is today's {-s}: {he believeth} is {he believes}. With {thou}, the ending is {-est}: {thou knowest} is {you know}. A negative could go without {do}: {they toil not} is {they do not toil} "they do not work hard".`),
  vocab: [
    V('know', 'know', 'to have in mind; to be familiar with'),
    V('hear', 'hear', 'to receive sound by the ear'),
    V('believe', 'believe', 'to hold as true, to trust'),
    V('follow', 'follow', 'to go after'),
    V('pray', 'pray', 'to speak to God'),
    V('teach', 'teach', 'to help someone learn'),
    V('cry', 'cry', 'to call out; to weep'),
    V('toil', 'toil', 'to work hard'),
    V('grow', 'grow', 'to become bigger'),
    V('voice', 'voice', 'sound made when speaking'),
  ],
  rules: [
    { n: '1', text: T('{he, she, it} + verb with {-s} or {-es}.') },
    { n: '2', text: T('Negative and question: {do} or {does} + base form.') },
    { n: '3', text: T('{be} does not use {do}: {he is not}, {is he?}.') },
  ],
  notes: [
    { label: T('The sound of -s'), text: T('After {p}, {t}, {k} and {f} it sounds like the s in "sun": {speaks}. After a vowel and other voiced sounds it buzzes as in {is}: {knows}, {hears}. In {teaches} it adds a syllable.') },
  ],
  examples: [
    { text: 'My sheep hear my voice, and I know them, and they follow me', gloss: T('My sheep listen to me; I know them and they come after me.') },
    { text: 'they toil not, neither do they spin', gloss: T('They do not work hard, and they do not make thread.') },
    { text: 'Charity suffereth long, and is kind', gloss: T('Love is patient and kind.') },
    { text: 'He does not know the way.', gloss: T('He has no idea which way to go.') },
  ],
  tables: [
    { caption: T('The verb know'), head: [T('Subject'), T('Statement'), T('Negative'), T('Question')], rows: [['I', 'I know', 'I do not know', 'do I know?'], ['you', 'you know', 'you do not know', 'do you know?'], ['he, she, it', 'he knows', 'he does not know', 'does he know?'], ['we', 'we know', 'we do not know', 'do we know?'], ['they', 'they know', 'they do not know', 'do they know?']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('He does not hear.'), T('He does not hears.'), T('He do not hear.')], answer: 0, explanation: T('The {-s} appears once, in {does}; the main verb stays in the base form.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {teach} in the present: "She ___ the children every day."'), answer: 'teaches', hint: T('The verb ends in ch and the subject is one woman.'), explanation: T('After {ch}, the ending for {he, she, it} is {-es}.') },
    { kind: 'choose', prompt: T('{he believeth}, in the KJV, is today:'), options: [T('he believes'), T('he believed'), T('he is believed')], answer: 0, explanation: T('{-eth} marks the present of {he, she, it}, like today\'s {-s}.') },
    { kind: 'match', prompt: T('Match the subject with the verb.'), pairs: [{ a: 'I', b: 'am here' }, { a: 'John', b: 'goes home' }, { a: 'the children', b: 'go home' }], answer: [0, 1, 2], explanation: T('{John} is {he} and takes {goes}; {the children} is {they} and takes {go}; {am} only goes with {I}.') },
  ],
};
