import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Sentences with if'),
  subtitle: T('if you love me; if he were here'),
  section: T('The verb'),
  bibleRef: ['JHN.14.15', 'JHN.8.42', 'JHN.11.21', 'ROM.8.31'],
  body: C(`{if} brings in a condition. The sentence has two parts: the condition and the result. The tense shows whether the condition is real or imagined.

## Always true

{if} + present, present: {if you ask, you learn} "asking brings learning".

## Possible in the future

{if} + present, {will}: {if he comes, I will be glad}. Even though his coming is future, we use the present after {if}.

## Imagined now

{if} + past, {would} + base form: {if I had time, I would go} "but I have no time". The past here marks distance from what is real, not time. With {be}, the careful form is {were} for every person: {if he were here} "but he is not".

## Imagined in the past

{if} + {had} + participle, {would have} + participle: {if he had come, I would have seen him} "but he did not come". Here {be} becomes {had been}.

## unless and wish

{unless} is "if not": {unless you help me, I cannot go}. {I wish} + past expresses regret: {I wish he were here} "I am sorry that he is not here".`),
  vocab: [
    V('if', 'if', 'on condition that'),
    V('unless', 'unless', 'if not'),
    V('wish', 'wish', 'to want something unlikely'),
    V('would', 'would', 'marks an imagined result'),
    V('ask', 'ask', 'to put a question; to request'),
    V('learn', 'learn', 'to gain knowledge'),
    V('commandment', 'commandment', 'order given by God'),
    V('died', 'die', 'stopped living'),
    V('against', 'against', 'in opposition to'),
    V('glad', 'glad', 'happy'),
  ],
  rules: [
    { n: '1', text: T('Possible: {if} + present, {will} + base.') },
    { n: '2', text: T('Imagined now: {if} + past, {would} + base.') },
    { n: '3', text: T('Imagined in the past: {if} + {had} + participle, {would have} + participle.') },
  ],
  notes: [
    { label: T('KJV forms'), text: T('In {my brother had not died} (John 11:21), {had} stands for {would have}: "my brother would still be alive". And {If God be for us} uses the base form {be} in the condition; today we say {if God is for us}.') },
  ],
  examples: [
    { text: 'If ye love me, keep my commandments', gloss: T('If you love me, do what I command.') },
    { text: 'If God were your Father, ye would love me', gloss: T('You would love me if God were your Father, but he is not.') },
    { text: 'Lord, if thou hadst been here, my brother had not died', gloss: T('Lord, my brother would not have died if you had been here.') },
    { text: 'If God be for us, who can be against us?', gloss: T('If God is on our side, who can oppose us?') },
  ],
  tables: [
    { caption: T('The conditions'), head: [T('Type'), 'if', T('Result')], rows: [[T('always true'), 'if you ask', 'you learn'], [T('possible'), 'if you ask', 'you will learn'], [T('imagined now'), 'if you asked', 'you would learn'], [T('imagined in the past'), 'if you had asked', 'you would have learned']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence imagines a different past?'), options: [T('If he came, I would see him.'), T('If he had come, I would have seen him.'), T('If he comes, I will see him.')], answer: 1, explanation: T('{had come} and {would have seen} speak of a past that did not happen.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {come}: "If he ___ tomorrow, I will be glad" (a real possibility).'), answer: 'comes', hint: T('After {if}, use the present; the subject is one man.'), explanation: T('A possible condition stays in the present, and {he} takes {-s}. {will} goes in the other part.') },
    { kind: 'choose', prompt: T('{Unless you help me, I cannot go} means:'), options: [T('if you help me, I cannot go'), T('if you do not help me, I cannot go'), T('you help me, but I do not go')], answer: 1, explanation: T('{unless} already carries the negative: it is the same as {if not}.') },
    { kind: 'match', prompt: T('Match the condition with the result.'), pairs: [{ a: 'if you ask him tomorrow', b: 'he will answer' }, { a: 'if you asked him now', b: 'he would answer' }, { a: 'if you had asked him yesterday', b: 'he would have answered' }], answer: [0, 1, 2], explanation: T('The present goes with {will}, the past with {would}, and {had} + participle with {would have}.') },
  ],
};
