import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbs and their prepositions'),
  subtitle: T('believe in, listen to, wait for'),
  section: T('Prepositions'),
  bibleRef: ['JHN.14.1', 'JHN.3.36', 'PSA.27.14'],
  body: C(`Many verbs call for a fixed preposition. It cannot be guessed, so learn it together with the verb.

## Pairs to keep

{believe in God}, {listen to me}, {wait for him}, {look at this}, {look for} "try to find", {ask for bread}, {think about}, {depend on} "need the support of", {thank you for}, {belong to} "be owned by".

## No preposition

{enter the house} "go into it", {answer me} "give me a reply", {obey God} "do what he says", {marry her} "become her husband", {need help}. We do not say {enter in the house} or {answer to me} in today's ordinary English.

## The preposition in a question

It stays at the end: {What are you looking for?}, {Who are you waiting for?}.

## After the preposition

If a verb follows, it takes {-ing}: {thank you for coming}. If a pronoun follows, use the object form: {wait for me}.

## A new preposition, a new meaning

{look at} is to turn one's eyes to something, {look for} is to try to find it, {look after} is to take care of it.`),
  vocab: [
    V('believe in', 'believe in', 'to trust in; to hold that someone exists'),
    V('listen', 'listen', 'to pay attention to sound'),
    V('wait', 'wait', 'to stay until something happens'),
    V('look at', 'look at', 'to turn one\'s eyes to'),
    V('ask for', 'ask for', 'to request'),
    V('think', 'think', 'to use the mind'),
    V('depend', 'depend', 'to need the support of'),
    V('thank', 'thank', 'to say one is grateful'),
    V('belong', 'belong', 'to be owned by'),
    V('obey', 'obey', 'to do what one is told'),
    V('enter', 'enter', 'to go into'),
  ],
  rules: [
    { n: '1', text: T('Learn the verb with its preposition: {listen to}, {wait for}, {depend on}.') },
    { n: '2', text: T('{enter}, {answer}, {obey} and {marry} take their object directly.') },
    { n: '3', text: T('Preposition + verb in {-ing}.') },
  ],
  notes: [
    { label: T('Other prepositions in the KJV'), text: T('The KJV says {believe on} as well as {believe in}, and {wait on the LORD}, that is, to look to him with patience. Today {wait on} is often "to serve at table", and to stay until someone comes is {wait for}.') },
  ],
  examples: [
    { text: 'ye believe in God, believe also in me', gloss: T('You trust in God; trust in me too.') },
    { text: 'He that believeth on the Son hath everlasting life', gloss: T('Whoever believes in the Son has eternal life.') },
    { text: 'Wait on the LORD: be of good courage', gloss: T('Be patient and trust the Lord; be brave.') },
    { text: 'She thanked him for helping her.', gloss: T('He helped her, and she said thank you.') },
  ],
  tables: [
    { caption: T('Verb and preposition'), head: [T('English'), T('Meaning')], rows: [['listen to', T('pay attention to')], ['wait for', T('stay until … comes')], ['depend on', T('need the support of')], ['belong to', T('be owned by')], [T('enter (no preposition)'), T('go into')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Listen me.'), T('Listen at me to.'), T('Listen to me.')], answer: 2, explanation: T('{listen} needs {to} before the person.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "It depends ___ the weather" (the weather decides it). Use the short, everyday word.'), answer: 'on', hint: T('Two letters.'), explanation: T('The fixed preposition of {depend} is {on}.') },
    { kind: 'choose', prompt: T('{I am looking for my son} means that I:'), options: [T('have my eyes on my son'), T('am taking care of my son'), T('am trying to find my son')], answer: 2, explanation: T('{look for} is to try to find; seeing is {look at}, and caring is {look after}.') },
    { kind: 'match', prompt: T('Match the verb with its preposition.'), pairs: [{ a: 'believe', b: 'in God' }, { a: 'belong', b: 'to the teacher' }, { a: 'wait', b: 'for the bus' }, { a: 'depend', b: 'on your help' }], answer: [0, 1, 2, 3], explanation: T('These are fixed pairs: {believe in}, {belong to}, {wait for}, {depend on}.') },
  ],
};
