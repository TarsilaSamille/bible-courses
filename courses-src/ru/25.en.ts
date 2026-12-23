import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Verbs in -ся'),
  subtitle: T('молиться, бояться, родиться'),
  section: T('The verb: prefixes and derived forms'),
  bibleRef: ['1TH.5.16-17', 'LUK.2.11', 'MAT.6.9'],
  body: C(`Many Russian verbs carry the particle {-ся} at the end. It grew out of an old form of "oneself".

## The form

{-ся} comes after all the other endings. After a consonant it is {-ся}; after a vowel it is {-сь}: {он молится} "he prays", {я молюсь} "I pray", {он родился} "he was born", {она родилась} "she was born".

## The meanings

Action on oneself: {мыться} "to wash oneself". Mutual action: {встречаться} "to meet each other". A change that happens or an action undergone: {открыть} "to open something", {открыться} "to open, be opened".

Some verbs exist only with {-ся}: {бояться} "to fear", {надеяться} "to hope", {смеяться} "to laugh".

## No direct object

A verb in {-ся} generally has no object in the accusative. What completes it goes in another case or with a preposition: {бояться зла}, with the genitive; {молиться Богу} "to pray to God", with the dative; {надеяться на Бога} "to trust in God", where {на} takes the accusative.`),
  vocab: [
    V('молиться', 'молиться', 'to pray'),
    V('радоваться', 'радоваться', 'to rejoice'),
    V('родиться', 'родиться', 'to be born'),
    V('надеяться', 'надеяться', 'to hope, trust'),
    V('открыться', 'открыться', 'to open, be opened'),
    V('святиться', 'святиться', 'to be hallowed'),
    V('спаситель', 'спаситель', 'saviour'),
    V('город', 'город', 'city, town'),
    V('ныне', 'ныне', 'today, now (old)'),
    V('всегда', 'всегда', 'always'),
  ],
  rules: [
    { n: '1', text: T('{-ся} after a consonant, {-сь} after a vowel; participles keep {-ся} in every form.') },
    { n: '2', text: T('The verb endings stay before {-ся}.') },
    { n: '3', text: T('{молиться} takes the dative, {бояться} takes the genitive.') },
  ],
  notes: [
    { label: T('The sound of {-тся}'), text: T('{молится} "he prays" and {молиться} "to pray" differ only in the {ь} and the stress: {мо́лится}, {моли́ться}. In both the ending sounds "tsa", with a long ts.') },
  ],
  examples: [
    { text: 'Всегда радуйтесь. Непрестанно молитесь.', translit: 'Vsegda raduytes’. Neprestanno molites’.', gloss: T('Rejoice always. Pray without ceasing.') },
    { text: 'ныне родился вам в городе Давидовом Спаситель', translit: 'nɨne rodilsya vam v gorode Davidovom Spasitel’', gloss: T('Today in the city of David a Saviour has been born to you.') },
    { text: 'да святится имя Твое', translit: 'da svyatitsya imya Tvoye', gloss: T('Hallowed be your name.') },
  ],
  tables: [
    { caption: T('молиться and бояться in the present'), head: [T('Person'), 'молиться', 'бояться'], rows: [['я', 'молюсь', 'боюсь'], ['ты', 'молишься', 'боишься'], ['он, она', 'молится', 'боится'], ['мы', 'молимся', 'боимся'], ['вы', 'молитесь', 'боитесь'], ['они', 'молятся', 'боятся']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I pray" is:'), options: [T('я молюся'), T('я молюсь'), T('я молится')], answer: 1, explanation: T('{молю} ends in a vowel, so {-сь}. {молится} is "he prays".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {родиться} in the past: "Она ___ в городе" ("She was born in the city").'), answer: 'родилась', hint: T('Feminine, and the ending is a vowel.'), explanation: T('Feminine past {-ла} plus {-сь} after a vowel.') },
    { kind: 'choose', prompt: T('Which complement is right?'), options: [T('молиться Бога'), T('молиться Богу'), T('молиться Богом')], answer: 1, explanation: T('{молиться} takes the dative, the one to whom one prays.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'бояться', b: T('to fear') }, { a: 'радоваться', b: T('to rejoice') }, { a: 'надеяться', b: T('to hope') }, { a: 'родиться', b: T('to be born') }], answer: [0, 1, 2, 3], explanation: T('All carry {-ся}, even when the translation has no "oneself".') },
  ],
};
