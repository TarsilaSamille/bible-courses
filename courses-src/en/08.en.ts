import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The perfect'),
  subtitle: T('I have seen, he had seen'),
  section: T('The verb'),
  bibleRef: ['JHN.14.9', 'ROM.3.23', '2TI.4.7'],
  body: C(`The perfect links a past fact with another moment. It is formed with {have} + past participle.

## The present perfect

{I have seen the Lord}: the fact is past, but it matters now. We do not say when. With {he}, {she} and {it}, use {has}: {he has come} "he came, and he is here".

If a finished time is named, such as {yesterday} "the day before today", use the past simple: {I saw him yesterday}.

So {I have seen} does not go together with a finished time.

## Something that continues

With {for} "during that length of time" or {since} "from that point on", the perfect says that something still lasts: {I have lived here for ten years} "I came ten years ago and I am still here".

## The past perfect

{had} + participle speaks of what happened before another past fact: {when he came, they had gone} "first they left, then he came".

## been and gone

{he has gone to Rome}: he went and is there. {he has been to Rome}: he went and came back.`),
  vocab: [
    V('seen', 'see', 'noticed with the eyes'),
    V('gone', 'go', 'moved away'),
    V('been', 'be', 'existed; visited'),
    V('kept', 'keep', 'held on to'),
    V('fought', 'fight', 'struggled'),
    V('since', 'since', 'from that time on'),
    V('for', 'for', 'during a length of time'),
    V('yesterday', 'yesterday', 'the day before today'),
    V('sin', 'sin', 'to do wrong before God'),
    V('faith', 'faith', 'trust in God'),
  ],
  rules: [
    { n: '1', text: T('Perfect: {have} or {has} + participle.') },
    { n: '2', text: T('A finished time ({yesterday}) calls for the past simple.') },
    { n: '3', text: T('{for} + length of time, {since} + starting point.') },
  ],
  notes: [
    { label: T('is risen, is come'), text: T('In the KJV, verbs of movement or change can use {be} in the perfect: {The Lord is risen}. Today we say {has risen}, that is, "came back to life and is alive".') },
  ],
  examples: [
    { text: 'he that hath seen me hath seen the Father', gloss: T('Whoever has seen me has seen the Father.') },
    { text: 'For all have sinned', gloss: T('because everyone has done wrong before God') },
    { text: 'I have finished my course, I have kept the faith', gloss: T('I have run my race to the end and stayed faithful.') },
    { text: 'She had prayed before they came.', gloss: T('First she prayed; then they arrived.') },
  ],
  tables: [
    { caption: T('Past, perfect and past perfect'), head: [T('Tense'), T('Form'), T('When')], rows: [[T('past simple'), 'I saw', T('finished time')], [T('present perfect'), 'I have seen', T('past that matters now')], [T('past perfect'), 'I had seen', T('before another past')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('I have seen him yesterday.'), T('I have saw him yesterday.'), T('I saw him yesterday.')], answer: 2, explanation: T('{yesterday} is a finished time and calls for the past simple.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the right form of {see}: "I have ___ the light".'), answer: 'seen', hint: T('After {have} comes the participle.'), explanation: T('{saw} is the past simple; the participle that goes with {have} is {seen}.') },
    { kind: 'choose', prompt: T('{He has gone to Rome} means that he:'), options: [T('went and is back'), T('will go one day'), T('went and is there')], answer: 2, explanation: T('{gone} says the person left; for someone who came back, use {been}.') },
    { kind: 'match', prompt: T('Match the beginning with the end.'), pairs: [{ a: 'He has lived here', b: 'since last year' }, { a: 'He moved here', b: 'in 2010' }, { a: 'He had lived there', b: 'before he moved here' }], answer: [0, 1, 2], explanation: T('{since} goes with what still lasts, {in 2010} is a finished time, and {had} speaks of what came earlier.') },
  ],
};
