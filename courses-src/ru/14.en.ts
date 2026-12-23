import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Numbers in the cases and in order'),
  subtitle: T('двум господам, в третий день, двое или трое'),
  section: T('Pronouns and numerals'),
  bibleRef: ['MAT.6.24', 'MAT.18.20', '1CO.15.4'],
  body: C(`Numbers change their case too. And there are two other kinds: those that put things in order and those that count a group.

## Two, three, five in the cases

{два} gives {двух} in the genitive, {двум} in the dative and {двумя} in the instrumental. {три} gives {трёх}, {трём}, {тремя}. {пять} follows the feminine nouns in {-ь}: {пяти}, {пятью}.

In these cases the noun goes into the same case as the number, in the plural: {двум братьям} "to two brothers", {с пятью хлебами} "with five loaves".

## First, second

Ordinals are adjectives: {первый день} "first day", {вторая книга} "second book", {пятое слово} "fifth word". {третий} "third" is special: {третья}, {третье}, {третьи}.

To say on which day something happens, Russian uses {в} with the accusative: {в первый день} "on the first day".

## Two together

{двое}, {трое} and {четверо} count people as a group, often with no noun beside them: {двое или трое} "two or three". With a noun they take the genitive plural: {двое детей} "two children".`),
  vocab: [
    V('первый', 'первый', 'first'),
    V('второй', 'второй', 'second'),
    V('третий', 'третий', 'third'),
    V('двое', 'двое', 'two (together)'),
    V('трое', 'трое', 'three (together)'),
    V('никто', 'никто', 'nobody'),
    V('господин', 'господин', 'master, lord'),
    V('собраны', 'собрать', 'gathered'),
    V('воскреснуть', 'воскреснуть', 'to rise from the dead'),
    V('дети', 'ребёнок', 'children'),
  ],
  rules: [
    { n: '1', text: T('Outside the nominative and accusative, number and noun go in the same case.') },
    { n: '2', text: T('Ordinals agree with the noun like adjectives.') },
    { n: '3', text: T('"On such a day": {в} + accusative, {в третий день}.') },
  ],
  notes: [
    { label: T('The accusative of two and three'), text: T('With people, {два}, {три} and {четыре} follow the rule of living beings: {я вижу двух братьев} "I see two brothers". With things they stay the same: {я вижу два дома}.') },
  ],
  examples: [
    { text: 'Никто не может служить двум господам', translit: 'Nikto ne mozhet sluzhit’ dvum gospodam', gloss: T('No one can serve two masters.') },
    { text: 'где двое или трое собраны во имя Мое', translit: 'gde dvoye ili troye sobranɨ vo imya Moye', gloss: T('Where two or three are gathered in my name.') },
    { text: 'воскрес в третий день', translit: 'voskres v tretiy den’', gloss: T('He rose on the third day.') },
  ],
  tables: [
    { caption: T('Two, three and five in the cases'), head: [T('Case'), 'два', 'три', 'пять'], rows: [[T('nominative'), 'два, две', 'три', 'пять'], [T('genitive'), 'двух', 'трёх', 'пяти'], [T('dative'), 'двум', 'трём', 'пяти'], ['instrumental', 'двумя', 'тремя', 'пятью'], [T('prepositional'), 'двух', 'трёх', 'пяти']] },
  ],
  exercise: { kind: 'choose', prompt: T('"To serve two kings" is:'), options: [T('служить двух царей'), T('служить два царя'), T('служить двум царям')], answer: 2, explanation: T('{служить} takes the dative, and number and noun go together: {двум царям}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {пять} in the genitive: "без ___ дней" ("without five days").'), answer: 'пяти', hint: T('It declines like {жизнь}.'), explanation: T('{пять} changes {-ь} to {-и}, like {жизни}.') },
    { kind: 'choose', prompt: T('What does {в третий день} mean?'), options: [T('for three days'), T('three times a day'), T('on the third day')], answer: 2, explanation: T('{третий} is an ordinal, and {в} with the accusative marks the day.') },
    { kind: 'match', prompt: T('Match the number with its ordinal.'), pairs: [{ a: 'один', b: 'первый' }, { a: 'два', b: 'второй' }, { a: 'три', b: 'третий' }, { a: 'пять', b: 'пятый' }], answer: [0, 1, 2, 3], explanation: T('The first two have a different root; the others resemble the number.') },
  ],
};
