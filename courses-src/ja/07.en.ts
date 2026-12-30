import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The essential verbs'),
  subtitle: T('ある (aru), いる (iru), 行く (iku), 来る (kuru)'),
  section: T('The verb'),
  bibleRef: ['GEN.1.3', 'JHN.1.6', '1JN.4.8'],
  body: C(`A Japanese verb closes the sentence. It does not change with the person: {行く} (iku) is "I go, you go, he goes, we go, they go".

## To be

In polite conversation people say {です} (desu); among friends, {だ} (da). Many Bibles use the written form {である} (de aru): {神は愛である} (Kami wa ai de aru) "God is love".

## There is

There are two verbs. {ある} (aru) is for things; {いる} (iru) is for people and animals. What exists takes the particle {が} (ga): {水がある} (mizu ga aru) "there is water", {子供がいる} (kodomo ga iru) "there is a child".

## Go, come, do

{行く} (iku) "to go", {来る} (kuru) "to come", {する} (suru) "to do". With a noun before it, {する} makes many verbs: {感謝する} (kansha suru) "to give thanks".

## Two useful particles

{を} (o) marks what receives the action: {パンを食べる} (pan o taberu) "to eat bread". {に} (ni) marks the destination or the place where something is: {町に行く} (machi ni iku) "to go to the town".`),
  vocab: [
    V('ある', 'ある', 'aru, there is (things)'),
    V('いる', 'いる', 'iru, there is (people, animals)'),
    V('行く', '行く', 'iku, to go'),
    V('来る', '来る', 'kuru, to come'),
    V('する', 'する', 'suru, to do'),
    V('言う', '言う', 'iu, to say'),
    V('見る', '見る', 'miru, to see'),
    V('食べる', '食べる', 'taberu, to eat'),
    V('知る', '知る', 'shiru, to know'),
    V('感謝する', '感謝する', 'kansha suru, to give thanks'),
  ],
  rules: [
    { n: '1', text: T('The verb comes at the end and does not change with the person.') },
    { n: '2', text: T('Things: {ある} (aru). People and animals: {いる} (iru).') },
    { n: '3', text: T('{を} (o) marks the object; {に} (ni) marks the destination.') },
  ],
  notes: [
    { label: T('When the Bible uses {ある} (aru) for people'), text: T('In literary style {ある} (aru) also appears with people. John 1:6 says {ひとりの人があって} (hitori no hito ga atte) "there was a man".') },
  ],
  examples: [
    { text: '光があった', translit: 'Hikari ga atta.', gloss: T('There was light.') },
    { text: '子供が水を飲む。', translit: 'Kodomo ga mizu o nomu.', gloss: T('The child drinks water.') },
    { text: 'わたしは町に行く。', translit: 'Watashi wa machi ni iku.', gloss: T('I go to the town.') },
  ],
  tables: [
    { caption: T('Verbs with their particle'), head: [T('Phrase'), T('Reading'), T('Meaning')], rows: [['水がある', 'mizu ga aru', T('there is water')], ['人がいる', 'hito ga iru', T('there is a person')], ['町に来る', 'machi ni kuru', T('to come to the town')], ['光を見る', 'hikari o miru', T('to see the light')], ['神を知る', 'Kami o shiru', T('to know God')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In present-day Japanese, how do you say "there is a child"?'), options: [T('子供がある (kodomo ga aru)'), T('子供がいる (kodomo ga iru)'), T('子供をいる (kodomo o iru)')], answer: 1, explanation: T('With people you use {いる} (iru), and the one who exists takes {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('"There is water": {水} (mizu) {が} (ga) ___. The verb in two hiragana letters.'), answer: 'ある', hint: T('Water is a thing, not a person.'), explanation: T('For things the verb is {ある} (aru); {いる} (iru) is for people and animals.') },
    { kind: 'choose', prompt: T('Which phrase means "to eat bread"?'), options: [T('パンに食べる (pan ni taberu)'), T('パンを食べる (pan o taberu)'), T('食べるパンを (taberu pan o)')], answer: 1, explanation: T('The bread receives the action, takes {を} (o), and the verb closes the phrase.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: '行く (iku)', b: T('to go') }, { a: '来る (kuru)', b: T('to come') }, { a: '見る (miru)', b: T('to see') }, { a: '言う (iu)', b: T('to say') }], answer: [0, 1, 2, 3], explanation: T('All four are in the dictionary form, which ends in a u sound.') },
  ],
};
