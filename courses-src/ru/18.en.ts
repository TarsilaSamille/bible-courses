import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('How the pairs are formed'),
  subtitle: T('делать — сделать, прощать — простить'),
  section: T('The verb: present and aspect'),
  bibleRef: ['MAT.6.12', 'JHN.14.27', 'JHN.4.14'],
  body: C(`An imperfective verb and its perfective form a pair. There are three main ways.

## With a prefix

The perfective gains a syllable or letter in front: {делать}, {сделать} "to do"; {писать}, {написать} "to write"; {читать}, {прочитать} "to read". There is no way to guess which prefix.

## With another suffix

The change is in the middle of the word: {прощать}, {простить} "to forgive"; {получать}, {получить} "to receive"; {спасать}, {спасти} "to save"; {давать}, {дать} "to give". The imperfective is often the longer one.

## With another root

Some pairs join different words: {говорить}, {сказать} "to say"; {брать}, {взять} "to take".

## Verbs without a pair

Verbs of state usually have only the imperfective: {знать} "to know", {иметь} "to have". A few serve both aspects, like {велеть} "to order".

## The pair in the Bible

In the Lord's Prayer, {прости} "forgive" is perfective, a request for a complete act; {прощаем} "we forgive" is imperfective, what one does as a habit.`),
  vocab: [
    V('прощать', 'прощать', 'to forgive (imperfective)'),
    V('простить', 'простить', 'to forgive (perfective)'),
    V('спасти', 'спасти', 'to save (perfective)'),
    V('дать', 'дать', 'to give (perfective)'),
    V('брать', 'брать', 'to take (imperfective)'),
    V('взять', 'взять', 'to take (perfective)'),
    V('получить', 'получить', 'to receive (perfective)'),
    V('долг', 'долг', 'debt; duty'),
    V('должник', 'должник', 'debtor'),
    V('пить', 'пить', 'to drink'),
  ],
  rules: [
    { n: '1', text: T('Learn the verb as a pair: {делать}, {сделать}.') },
    { n: '2', text: T('Three ways: prefix, suffix, another root.') },
    { n: '3', text: T('Verbs of state, like {знать} and {иметь}, usually stay only imperfective.') },
  ],
  notes: [
    { label: T('The forms of {дать}'), text: T('{дать} is irregular and, being perfective, speaks of the future: {я дам} "I will give", {ты дашь}, {он даст}, {мы дадим}, {вы дадите}, {они дадут}.') },
  ],
  examples: [
    { text: 'и прости нам долги наши, как и мы прощаем должникам нашим', translit: 'i prosti nam dolgi nashi, kak i mɨ proshchayem dolzhnikam nashim', gloss: T('And forgive us our debts, as we also forgive our debtors.') },
    { text: 'не так, как мир дает, Я даю вам', translit: 'ne tak, kak mir dayet, Ya dayu vam', gloss: T('Not as the world gives do I give to you.') },
    { text: 'воду, которую Я дам ему', translit: 'vodu, kotoruyu Ya dam yemu', gloss: T('The water that I will give him.') },
  ],
  tables: [
    { caption: T('Common pairs'), head: [T('Imperfective'), T('Perfective'), T('Meaning')], rows: [['делать', 'сделать', T('to do')], ['писать', 'написать', T('to write')], ['прощать', 'простить', T('to forgive')], ['давать', 'дать', T('to give')], ['спасать', 'спасти', T('to save')], ['говорить', 'сказать', T('to say')], ['брать', 'взять', T('to take')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these verbs is perfective?'), options: [T('дать'), T('давать'), T('брать')], answer: 0, explanation: T('{дать} is the perfective of {давать}; that of {брать} is {взять}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the perfective of {делать}: ___'), answer: 'сделать', hint: T('The prefix is a single consonant.'), explanation: T('{делать} forms its pair with the prefix {с-}.') },
    { kind: 'choose', prompt: T('Why does {мы прощаем} speak of a habit?'), options: [T('It is imperfective, in the present'), T('It is perfective, in the future'), T('It is an infinitive')], answer: 0, explanation: T('{прощать} is the imperfective member of the pair; it can have a present.') },
    { kind: 'match', prompt: T('Match the imperfective with the perfective.'), pairs: [{ a: 'говорить', b: 'сказать' }, { a: 'брать', b: 'взять' }, { a: 'прощать', b: 'простить' }, { a: 'читать', b: 'прочитать' }], answer: [0, 1, 2, 3], explanation: T('The first two pairs use another root, the third another suffix, the last a prefix.') },
  ],
};
