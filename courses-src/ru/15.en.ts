import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('The present: two conjugations'),
  subtitle: T('читаю, читаешь; говорю, говоришь'),
  section: T('The verb: present and aspect'),
  bibleRef: ['JHN.21.16', 'MAT.7.8', '1CO.13.5'],
  body: C(`The Russian infinitive usually ends in {-ть}: {читать} "to read", {говорить} "to speak". In the present the ending tells the person, and there are two patterns.

## First conjugation

The vowel is {е}: {я читаю}, {ты читаешь}, {он читает}, {мы читаем}, {вы читаете}, {они читают}. With the stress on the ending, {е} becomes {ё}: {он живёт} "he lives", {он даёт} "he gives".

## Second conjugation

The vowel is {и}: {я говорю}, {ты говоришь}, {он говорит}, {мы говорим}, {вы говорите}, {они говорят}. "They" has {-ят} or {-ат}, not {-ют}.

## The consonant that changes

In the second, some verbs change the consonant only in "I": {любить}, {я люблю}, {ты любишь}; {видеть}, {я вижу}, {ты видишь}; {просить} "to ask for", {я прошу}, {ты просишь}. In the first, {писать} "to write" changes in every person: {я пишу}, {ты пишешь}.

## Only one present

{я читаю} stands for "I read" and for "I am reading". The pronoun usually appears, but it can be left out when the ending is enough.`),
  vocab: [
    V('говорить', 'говорить', 'to speak, say'),
    V('писать', 'писать', 'to write'),
    V('просить', 'просить', 'to ask for'),
    V('искать', 'искать', 'to seek'),
    V('получать', 'получать', 'to receive'),
    V('слышать', 'слышать', 'to hear'),
    V('делать', 'делать', 'to do, make'),
    V('понимать', 'понимать', 'to understand'),
    V('думать', 'думать', 'to think'),
    V('так', 'так', 'so; yes (old)'),
  ],
  rules: [
    { n: '1', text: T('First: {-ешь}, {-ет}, {-ем}, {-ете}, {-ют} or {-ут}.') },
    { n: '2', text: T('Second: {-ишь}, {-ит}, {-им}, {-ите}, {-ят} or {-ат}.') },
    { n: '3', text: T('"I" ends in {-ю} or {-у} in both.') },
  ],
  notes: [
    { label: T('The infinitive is not enough'), text: T('Many verbs in {-ить} belong to the second, but the infinitive can mislead: {жить} "to live" gives {живу}, {живёшь}. Memorize each verb with "I" and "you".') },
  ],
  examples: [
    { text: 'Ты знаешь, что я люблю Тебя', translit: 'Tɨ znayesh’, chto ya lyublyu Tebya', gloss: T('You know that I love you.') },
    { text: 'всякий просящий получает, и ищущий находит', translit: 'vsyakiy prosyashchiy poluchayet, i ishchushchiy nakhodit', gloss: T('Everyone who asks receives, and the one who seeks finds.') },
    { text: 'не ищет своего', translit: 'ne ishchet svoyego', gloss: T('It does not seek its own.') },
  ],
  tables: [
    { caption: T('The present'), head: [T('Person'), 'читать', 'жить', 'говорить', 'любить'], rows: [['я', 'читаю', 'живу', 'говорю', 'люблю'], ['ты', 'читаешь', 'живёшь', 'говоришь', 'любишь'], ['он, она', 'читает', 'живёт', 'говорит', 'любит'], ['мы', 'читаем', 'живём', 'говорим', 'любим'], ['вы', 'читаете', 'живёте', 'говорите', 'любите'], ['они', 'читают', 'живут', 'говорят', 'любят']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We read" is:'), options: [T('мы читаем'), T('мы читаете'), T('мы читают')], answer: 0, explanation: T('"We" ends in {-ем} in the first conjugation.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {говорить}: "они ___" ("they speak").'), answer: 'говорят', hint: T('Second conjugation.'), explanation: T('In the second, "they" ends in {-ят}.') },
    { kind: 'choose', prompt: T('"I see" is:'), options: [T('я вижу'), T('я видю'), T('я видит')], answer: 0, explanation: T('{видеть} changes {д} to {ж} only in "I".') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'знаю', b: 'я' }, { a: 'знаешь', b: 'ты' }, { a: 'знает', b: 'он' }, { a: 'знают', b: 'они' }], answer: [0, 1, 2, 3], explanation: T('The verb ending shows who acts.') },
  ],
};
