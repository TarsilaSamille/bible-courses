import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Gender and the sentence without "to be"'),
  subtitle: T('путь, жизнь, слово, имя'),
  section: T('Gender, number and adjective'),
  bibleRef: ['MAT.5.14', 'JHN.11.25', '1JN.4.16'],
  body: C(`A Russian noun can be masculine, feminine or neuter. Gender belongs to the word, also for things: a house is "he", a word is "it".

## The ending shows the gender

A consonant or {й} at the end: masculine, like {дом} (dom) "house". {-а} or {-я}: feminine, like {вера} (vera) "faith" and {земля} (zemlya) "earth". {-о} or {-е}: neuter, like {слово} (slovo) "word" and {море} (more) "sea".

Nouns in {-ь} can be masculine or feminine: {путь} (put’) "way" and {день} (den’) "day" are masculine; {жизнь} (zhizn’) "life" and {любовь} (lyubov’) "love" are feminine. The ten nouns in {-мя} are neuter: {имя} (imya) "name", {время} (vremya) "time".

## My

The word that goes with the noun changes with it: {мой дом} (moy dom) "my house", {моя вера} (moya vera) "my faith", {моё слово} (moyo slovo) "my word".

## No verb "to be"

In the present, Russian usually leaves out "is" and "are": {Он мой отец} (On moy otets) "He is my father". Between two nouns a dash is written: {Бог — любовь} (Bog — lyubov’) "God is love". The Synodal Bible often writes the old, solemn form: {есть} (yest’) "is" and {есмь} (yesm’) "am".`),
  vocab: [
    V('дом', 'дом', 'house'),
    V('отец', 'отец', 'father'),
    V('мать', 'мать', 'mother'),
    V('день', 'день', 'day'),
    V('любовь', 'любовь', 'love'),
    V('имя', 'имя', 'name'),
    V('время', 'время', 'time'),
    V('истина', 'истина', 'truth'),
    V('воскресение', 'воскресение', 'resurrection'),
    V('есмь', 'быть', 'am (old form)'),
  ],
  rules: [
    { n: '1', text: T('Consonant: masculine. {-а}, {-я}: feminine. {-о}, {-е}, {-мя}: neuter.') },
    { n: '2', text: T('Noun in {-ь}: memorize the gender with the word.') },
    { n: '3', text: T('"To be" in the present is usually left without a word.') },
  ],
  notes: [
    { label: T('Men in {-а}'), text: T('Some nouns in {-а} and {-я} refer to men and are masculine: {мужчина} (muzhchina) "man", {судья} (sud’ya) "judge". You say {мой судья} (moy sud’ya) "my judge".') },
  ],
  examples: [
    { text: 'Вы — свет мира', translit: 'Vɨ — svet mira', gloss: T('You are the light of the world.') },
    { text: 'Я есмь воскресение и жизнь', translit: 'Ya yesm’ voskreseniye i zhizn’', gloss: T('I am the resurrection and the life.') },
    { text: 'Бог есть любовь', translit: 'Bog yest’ lyubov’', gloss: T('God is love.') },
  ],
  tables: [
    { caption: T('The three genders'), head: [T('Gender'), T('Ending'), T('Examples')], rows: [[T('masculine'), T('consonant, -й, -ь'), 'дом, путь'], [T('feminine'), '-а, -я, -ь', 'вера, земля, жизнь'], [T('neuter'), '-о, -е, -мя', 'слово, море, имя']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these nouns is neuter?'), options: [T('земля'), T('путь'), T('время')], answer: 2, explanation: T('Nouns in {-мя} are neuter. {земля} is feminine and {путь} is masculine.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the right form of {мой}: "___ жизнь" ("my life").'), answer: 'моя', hint: T('{жизнь} ends in {-ь}: remember its gender.'), explanation: T('{жизнь} is feminine, so it takes {моя}.') },
    { kind: 'choose', prompt: T('How do you say "She is my mother" in present-day Russian?'), options: [T('Она мой мать.'), T('Она есмь моя мать.'), T('Она моя мать.')], answer: 2, explanation: T('The verb is left out, and {мать} is feminine: {моя}. {есмь} was only for "I".') },
    { kind: 'match', prompt: T('Match the noun with its gender.'), pairs: [{ a: 'дом', b: T('masculine, because it ends in a consonant') }, { a: 'вера', b: T('feminine, because it ends in -а') }, { a: 'море', b: T('neuter, because it ends in -е') }, { a: 'имя', b: T('neuter, because it ends in -мя') }], answer: [0, 1, 2, 3], explanation: T('The end of the word shows the gender in most nouns.') },
  ],
};
