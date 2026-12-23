import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Reporting what someone said'),
  subtitle: T('he said that he was alive; you know him, don\'t you?'),
  section: T('The sentence'),
  bibleRef: ['LUK.24.23', 'JHN.20.18', 'MAT.16.13-15'],
  body: C(`When we report what someone said with {said}, the tense usually takes one step back.

## The step back

Present becomes past: {I know} turns into {he said that he knew}. {will} becomes {would}: {I will come} turns into {he said he would come}. Past and perfect become {had} + participle: {I have seen} turns into {he said he had seen}. {can} becomes {could}.

{that} can be left out. And if the fact is still true, the present is accepted too: {he said that God is good}.

## say and tell

{tell} wants the person right after it: {he told me}. {say} goes without the person, or with {to}: {he said to me}.

## Questions and commands

A reported question loses {do} and goes back to the usual order: {he asked where I lived}. A yes-or-no question uses {if}. A command uses {to}: {he told them to follow}.

## The question at the end

To ask for agreement, we repeat the helping verb with the sign reversed: {you know him, don't you?}, {he isn't here, is he?}. A positive sentence takes a negative ending; a negative sentence takes a positive ending.`),
  vocab: [
    V('tell', 'tell', 'to give information to someone'),
    V('told', 'tell', 'gave information'),
    V('asked', 'ask', 'put a question; requested'),
    V('answer', 'answer', 'to reply'),
    V('could', 'could', 'past of can'),
    V('knew', 'know', 'was aware of'),
    V('vision', 'vision', 'something seen by revelation'),
    V('alive', 'alive', 'living, not dead'),
    V('disciple', 'disciple', 'follower who learns'),
    V('whether', 'whether', 'if (in a doubt)'),
  ],
  rules: [
    { n: '1', text: T('With {said}: present → past, {will} → {would}, {have} → {had}.') },
    { n: '2', text: T('{tell} + person; {say} without a person or with {to}.') },
    { n: '3', text: T('Question at the end: same helping verb, opposite sign.') },
  ],
  notes: [
    { label: T('Direct speech in the KJV'), text: T('The KJV has no quotation marks. A capital letter shows where the speech begins: {he saith unto them, But whom say ye that I am?}. {saith} is the older form of {says}.') },
  ],
  examples: [
    { text: 'a vision of angels, which said that he was alive', gloss: T('angels appeared to them and told them he was living') },
    { text: 'told the disciples that she had seen the Lord', gloss: T('Her words to the disciples were: I have seen the Lord.') },
    { text: 'he asked his disciples, saying, Whom do men say that I the Son of man am?', gloss: T('He put a question to his disciples: who do people say I am?') },
    { text: 'She told me that she would pray.', gloss: T('Her words to me were: I will pray.') },
  ],
  tables: [
    { caption: T('From direct to reported speech'), head: [T('Words'), T('Reported')], rows: [['I know.', 'He said he knew.'], ['I am here.', 'He said he was there.'], ['I will come.', 'He said he would come.'], ['I have finished.', 'He said he had finished.'], ['Follow me!', 'He told them to follow him.']] },
  ],
  exercise: { kind: 'choose', prompt: T('{I come from God}, reported after {he said}, becomes:'), options: [T('he said he would come from God'), T('he said he came from God'), T('he said he come from God')], answer: 1, explanation: T('The present steps back to the past simple. {would come} would come from {will come}.') },
  exercises: [
    { kind: 'fill', prompt: T('Report the words {I will come}: "He said he ___ come".'), answer: 'would', hint: T('The helping verb of the future takes one step back.'), explanation: T('After {said}, {will} becomes {would}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('He said me the truth.'), T('He told me the truth.'), T('He told to me the truth.')], answer: 1, explanation: T('{tell} takes the person right after it, without {to}.') },
    { kind: 'match', prompt: T('Match the sentence with its ending.'), pairs: [{ a: 'You are ready,', b: 'aren\'t you?' }, { a: 'You aren\'t ready,', b: 'are you?' }, { a: 'You came,', b: 'didn\'t you?' }, { a: 'You will come,', b: 'won\'t you?' }], answer: [0, 1, 2, 3], explanation: T('The ending repeats the helping verb with the opposite sign; {came} is past and calls for {did}.') },
  ],
};
