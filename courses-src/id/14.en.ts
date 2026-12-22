import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The prefix ter-'),
  subtitle: T('tertulis, terbuka, terbesar'),
  section: T('Prefixes and suffixes'),
  bibleRef: ['ROM.8.28', '1CO.13.13'],
  body: C(`{ter-} has three main uses, plus one with {tidak}; the context tells them apart.

## The state that remains

{tertulis} "it is written", {terbuka} "it is open", {terkenal} "well known". Here the doer does not matter, only the result. Compare: {pintu dibuka} "the door was opened (by someone)", {pintu terbuka} "the door is open".

## By accident

{tertidur} "fall asleep", {terjatuh} "fall by accident". The action happened without intention.

## The most

With an adjective, {ter-} is the superlative: {besar} "big", {terbesar} "the biggest"; {baik} "good", {terbaik} "the best". You can also say {paling besar}, with the same meaning.

## Cannot be done

{tidak ter-} shows what cannot be done: {tidak terhitung} "countless", {tidak terlihat} "invisible".`),
  vocab: [
    V('tertulis', 'tulis', 'it is written'),
    V('terbuka', 'buka', 'open'),
    V('tertidur', 'tidur', 'to fall asleep'),
    V('terbesar', 'besar', 'the biggest'),
    V('terbaik', 'baik', 'the best'),
    V('terpanggil', 'panggil', 'called'),
    V('paling', 'paling', 'the most'),
    V('terjadi', 'jadi', 'to happen'),
  ],
  rules: [
    { n: '1', text: T('{di-} reports the action; {ter-} shows the result.') },
    { n: '2', text: T('{ter-} + adjective = "the most", same as {paling}.') },
    { n: '3', text: T('{tidak ter-} = what cannot be done.') },
  ],
  notes: [
    { label: T('Terjadi'), text: T('{terjadi} "happen" is best learned as a ready-made word, with no idea of accident.') },
  ],
  examples: [
    { text: 'bagi mereka yang terpanggil', gloss: T('for those who are called') },
    { text: 'yang paling besar di antaranya ialah kasih', gloss: T('The greatest of these is love.') },
    { text: 'Pintu itu terbuka.', gloss: T('The door is open.') },
  ],
  tables: [
    { caption: T('The uses of ter-'), head: [T('Use'), T('Example'), T('Meaning')], rows: [[T('state'), 'tertulis', T('it is written')], [T('by accident'), 'terjatuh', T('fall by accident')], [T('superlative'), 'terbaik', T('the best')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"It is written", speaking of the finished text, is:'), options: [T('menulis'), T('ditulis oleh'), T('tertulis')], answer: 2, explanation: T('{ter-} shows the final state, without thinking of who wrote it.') },
  exercises: [
    { kind: 'fill', prompt: T('Form "the biggest" with {ter-} and {besar}: ___'), answer: 'terbesar', hint: T('Join the two parts.'), explanation: T('With an adjective, {ter-} makes the superlative.') },
    { kind: 'choose', prompt: T('{tertidur} indicates that the person:'), options: [T('went to bed early'), T('sleeps the most'), T('fell asleep without meaning to')], answer: 2, explanation: T('With an action verb, {ter-} removes the intention.') },
    { kind: 'match', prompt: T('Match the forms with their meaning.'), pairs: [{ a: 'dibuka', b: T('was opened') }, { a: 'terbuka', b: T('is open') }, { a: 'membuka', b: T('to open') }], answer: [0, 1, 2], explanation: T('The root {buka} is the same; the prefix changes the point of view.') },
  ],
};
