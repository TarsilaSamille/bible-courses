import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('The particle の (no) and counters'),
  subtitle: T('神の子 (Kami no ko), 三人 (sannin)'),
  section: T('The noun'),
  bibleRef: ['JHN.6.9', 'JHN.8.12', 'LUK.15.11'],
  body: C(`A Japanese noun has no gender and no article, and usually does not change in the plural. {人} (hito) can be "a person", "the person" or "people".

## {の} (no) links two nouns

{の} (no) works like the 's in "God's child": first the owner, then the thing. {神の子} (Kami no ko) is "child of God"; {世の光} (yo no hikari) is "light of the world".

## Plural for people

When it is needed, {たち} (tachi) is added to people: {弟子たち} (deshitachi) "disciples".

## Counting needs a counter

To count, the number takes a counter, a small word that says what kind of thing is being counted. People take {人} (nin), with two exceptions: {一人} (hitori) "one person" and {二人} (futari) "two people". Then comes {三人} (sannin) "three people". Small animals take {匹} (hiki).

## The general counter

From one to nine, things in general take {つ} (tsu): {一つ} (hitotsu), {二つ} (futatsu), {三つ} (mittsu).

## Where it goes

The number can come after the noun: {パン五つ} (pan itsutsu) "five loaves".`),
  vocab: [
    V('の', 'の', 'no, of, \'s'),
    V('世', '世', 'yo, world'),
    V('弟子', '弟子', 'deshi, disciple'),
    V('子供', '子供', 'kodomo, child'),
    V('本', '本', 'hon, book'),
    V('先生', '先生', 'sensei, teacher'),
    V('一人', '一人', 'hitori, one person'),
    V('二人', '二人', 'futari, two people'),
    V('魚', '魚', 'sakana, fish'),
  ],
  rules: [
    { n: '1', text: T('Owner + {の} (no) + thing: {神の子} (Kami no ko).') },
    { n: '2', text: T('The noun usually does not change in the plural.') },
    { n: '3', text: T('To count: number + counter.') },
  ],
  notes: [
    { label: T('The sound of the counter changes'), text: T('{匹} (hiki) adapts to the number: {一匹} (ippiki), {二匹} (nihiki), {三匹} (sanbiki). Learn each pair as a whole.') },
  ],
  examples: [
    { text: 'パン五つと、さかな二ひき', translit: 'Pan itsutsu to, sakana nihiki.', gloss: T('Five loaves and two fish.') },
    { text: 'わたしは世の光である', translit: 'Watashi wa yo no hikari de aru.', gloss: T('I am the light of the world.') },
    { text: '先生の本', translit: 'Sensei no hon.', gloss: T('The teacher\'s book.') },
  ],
  tables: [
    { caption: T('Counting people, things and animals'), head: [T('Number'), T('People'), T('Things'), T('Small animals')], rows: [['1', '一人 (hitori)', '一つ (hitotsu)', '一匹 (ippiki)'], ['2', '二人 (futari)', '二つ (futatsu)', '二匹 (nihiki)'], ['3', '三人 (sannin)', '三つ (mittsu)', '三匹 (sanbiki)'], ['5', '五人 (gonin)', '五つ (itsutsu)', '五匹 (gohiki)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the teacher\'s book"?'), options: [T('本の先生 (hon no sensei)'), T('先生本の (sensei hon no)'), T('先生の本 (sensei no hon)')], answer: 2, explanation: T('The owner comes first, then {の} (no), then the thing.') },
  exercises: [
    { kind: 'fill', prompt: T('"Child of God": {神} (kami) ___ {子} (ko). One hiragana letter.'), answer: 'の', hint: T('It is the particle that links two nouns.'), explanation: T('{の} (no) links the owner, {神} (kami), to the next word, {子} (ko).') },
    { kind: 'choose', prompt: T('How do you say "two people"?'), options: [T('二つ (futatsu)'), T('二匹 (nihiki)'), T('二人 (futari)')], answer: 2, explanation: T('{二つ} (futatsu) counts things and {二匹} (nihiki) counts small animals.') },
    { kind: 'match', prompt: T('Match the count with what is counted.'), pairs: [{ a: '三人 (sannin)', b: T('three people') }, { a: '三つ (mittsu)', b: T('three things') }, { a: '三匹 (sanbiki)', b: T('three small animals') }], answer: [0, 1, 2], explanation: T('The counter says what kind of thing is counted.') },
  ],
};
