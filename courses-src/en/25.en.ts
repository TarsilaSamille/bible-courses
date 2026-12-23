import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Asking and answering'),
  subtitle: T('Do you believe? Yes, I do. Who came?'),
  section: T('The verb'),
  bibleRef: ['JHN.21.17', 'JHN.9.35', 'JHN.11.26-27'],
  body: C(`An English question needs a helping verb before the subject. The short answer uses the same helping verb.

## A helping verb is already there

It changes places with the subject: {he is here} becomes {Is he here?}; {they have come} becomes {Have they come?}; {you can see} becomes {Can you see?}.

## No helping verb

Bring in {do}, {does} or {did}: {Do you believe?}, {Did he answer?}. The question word comes before everything: {Where do you live?}, {Why did he weep?} "for what reason".

## When we ask about the subject

If {who} or {what} is the subject, {do} does not come in: {Who came?} "which person arrived". Compare {Who did you see?}, where {who} is the object.

## The short answer

{Yes, I do.} {No, he didn't.} {Yes, they have.} A bare "yes" can sound abrupt. We repeat the helping verb, not the main verb.

## do for emphasis

{do} in a statement gives it force: {I do believe} "I really believe, do not doubt it".

## In the KJV

The main verb could go straight to the front: {Lovest thou me?} is {Do you love me?}. Both patterns live side by side in the text.`),
  vocab: [
    V('who', 'who', 'which person'),
    V('what', 'what', 'which thing'),
    V('where', 'where', 'in what place'),
    V('when', 'when', 'at what time'),
    V('why', 'why', 'for what reason'),
    V('how', 'how', 'in what way'),
    V('live', 'live', 'to have one\'s home; to be alive'),
    V('yes', 'yes', 'word that agrees'),
    V('no', 'no', 'word that refuses or denies'),
    V('grieve', 'grieve', 'to make or be very sad'),
  ],
  rules: [
    { n: '1', text: T('Question: helping verb + subject + verb.') },
    { n: '2', text: T('{Who came?}: when {who} is the subject, no {do}.') },
    { n: '3', text: T('Short answer: {yes} or {no} + subject + helping verb.') },
  ],
  notes: [
    { label: T('Both patterns in the KJV'), text: T('In John 9:35 the helping verb already appears: {Dost thou believe on the Son of God?}, with {dost}, the form of {do} for {thou}. In John 11:26 it is absent: {Believest thou this?}.') },
  ],
  examples: [
    { text: 'Simon, son of Jonas, lovest thou me?', gloss: T('Simon, do you love me?') },
    { text: 'Dost thou believe on the Son of God?', gloss: T('Do you believe in the Son of God?') },
    { text: 'Believest thou this?', gloss: T('Do you believe this?') },
    { text: 'Did they hear him? Yes, they did.', gloss: T('They were able to hear his words, and the answer says so.') },
  ],
  tables: [
    { caption: T('Question and short answer'), head: [T('Question'), T('Answer: yes'), T('Answer: no')], rows: [['Do you know him?', 'Yes, I do.', 'No, I don\'t.'], ['Does she live here?', 'Yes, she does.', 'No, she doesn\'t.'], ['Did he come?', 'Yes, he did.', 'No, he didn\'t.'], ['Is he here?', 'Yes, he is.', 'No, he isn\'t.'], ['Have they gone?', 'Yes, they have.', 'No, they haven\'t.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which question is right in today\'s English?'), options: [T('Where lives he now?'), T('Where does he live?'), T('Where does he lives?')], answer: 1, explanation: T('In today\'s English {does} comes in, and {live} stays in the base form.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Why ___ he weep?" (you ask about yesterday).'), answer: 'did', hint: T('The helping verb of the past simple.'), explanation: T('{weep} is in the base form, and the past shows in {did}.') },
    { kind: 'choose', prompt: T('In {Who called you?}, {who} is:'), options: [T('the one who was called'), T('the one who called'), T('the place of the call')], answer: 1, explanation: T('Without {did}, {who} is the subject and {you} is the object.') },
    { kind: 'match', prompt: T('Match the question with its short answer.'), pairs: [{ a: 'Is he ill?', b: 'Yes, he is.' }, { a: 'Has he eaten?', b: 'Yes, he has.' }, { a: 'Can he walk?', b: 'Yes, he can.' }, { a: 'Does he work?', b: 'Yes, he does.' }], answer: [0, 1, 2, 3], explanation: T('The answer repeats the helping verb that opens the question.') },
  ],
};
