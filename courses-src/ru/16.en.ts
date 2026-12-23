import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Essential verbs'),
  subtitle: T('был, иду, хочу, могу, ем'),
  section: T('The verb: present and aspect'),
  bibleRef: ['ACT.3.6', 'JHN.15.5', 'MAT.16.24'],
  body: C(`These verbs turn up all the time and have forms of their own. They are worth memorizing whole.

## {быть}, "to be"

In the present it is hardly used, except for the single form {есть}. In the past it is {был}, {была}, {было}, {были}, according to gender: {Слово было} "the Word was".

## Having

Russian says "by me there is": {у меня есть брат} "I have a brother". For "not have" it uses {нет} with the genitive: {у меня нет брата} "I have no brother".

## Going, wanting, being able

{идти} "to go on foot" has {иду}, {идёшь}. {хотеть} "to want" mixes the conjugations: {хочу}, {хочешь}, {хочет}, but {хотим}, {хотите}, {хотят}. {мочь} "can" alternates {г} and {ж}: {могу}, {можешь}, {могут}.

After {хотеть} and {мочь} comes the infinitive: {я хочу читать} "I want to read".

## Eating

{есть} "to eat" is spelled like "there is", but conjugates differently: {ем}, {ешь}, {ест}, {едим}, {едите}, {едят}. The context tells them apart.`),
  vocab: [
    V('быть', 'быть', 'to be'),
    V('идти', 'идти', 'to go (on foot)'),
    V('хотеть', 'хотеть', 'to want'),
    V('мочь', 'мочь', 'can, to be able'),
    V('есть', 'есть', 'to eat; there is'),
    V('нет', 'нет', 'no; there is not'),
    V('у', 'у', 'by, at'),
    V('ничего', 'ничто', 'nothing'),
    V('если', 'если', 'if'),
    V('золото', 'золото', 'gold'),
  ],
  rules: [
    { n: '1', text: T('To have: {у} + genitive + {есть}.') },
    { n: '2', text: T('Not to have: {у} + genitive + {нет} + genitive of the thing.') },
    { n: '3', text: T('After {хотеть} and {мочь}, the second verb stays in the infinitive.') },
  ],
  notes: [
    { label: T('What about {иметь}?'), text: T('There is also {иметь} "to have", with the accusative. In present-day Russian it appears mostly with ideas, but the Synodal Bible uses it often: {имел жизнь вечную} "might have eternal life".') },
  ],
  examples: [
    { text: 'серебра и золота нет у меня', translit: 'serebra i zolota net u menya', gloss: T('Silver and gold I do not have.') },
    { text: 'без Меня не можете делать ничего', translit: 'bez Menya ne mozhete delat’ nichego', gloss: T('Without me you can do nothing.') },
    { text: 'если кто хочет идти за Мною', translit: 'yesli kto khochet idti za Mnoyu', gloss: T('If anyone wants to follow me.') },
  ],
  tables: [
    { caption: T('The present of the essential verbs'), head: [T('Person'), 'идти', 'хотеть', 'мочь', T('есть "to eat"')], rows: [['я', 'иду', 'хочу', 'могу', 'ем'], ['ты', 'идёшь', 'хочешь', 'можешь', 'ешь'], ['он, она', 'идёт', 'хочет', 'может', 'ест'], ['мы', 'идём', 'хотим', 'можем', 'едим'], ['вы', 'идёте', 'хотите', 'можете', 'едите'], ['они', 'идут', 'хотят', 'могут', 'едят']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I have a sister" is:'), options: [T('Я есть сестра.'), T('У меня есть сестра.'), T('У меня нет сестры.')], answer: 1, explanation: T('The owner goes in the genitive after {у}; what is owned stays in the nominative.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {мочь}: "я ___ читать" ("I can read").'), answer: 'могу', hint: T('"I" ends in {-у}.'), explanation: T('In "I" and "they" the {г} appears: {могу}, {могут}.') },
    { kind: 'choose', prompt: T('"We want" is:'), options: [T('мы хочем'), T('мы хотим'), T('мы хотят')], answer: 1, explanation: T('In the plural, {хотеть} follows the second conjugation: {хотим}.') },
    { kind: 'match', prompt: T('Match the infinitive with the "I" form.'), pairs: [{ a: 'идти', b: 'иду' }, { a: 'хотеть', b: 'хочу' }, { a: 'мочь', b: 'могу' }, { a: 'есть', b: 'ем' }], answer: [0, 1, 2, 3], explanation: T('These are irregular forms: memorize them with the infinitive.') },
  ],
};
