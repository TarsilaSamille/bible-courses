import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('When there is no article'),
  subtitle: T('go to church, by night, at home'),
  section: T('Noun and article'),
  bibleRef: ['JHN.13.30', 'MAT.4.4', '1CO.13.13'],
  body: C(`Some everyday expressions have no article, even when we know which place is meant.

## Places by their purpose

{go to school} is going there to study, {go to church} is going there to worship, {in prison} is being there as a prisoner, {in bed} is being there to sleep or rest. What counts is the purpose, not the building. If someone just visits the building, the article comes back: {he went to the prison to see his brother}.

{home} has no article and, with a verb of movement, no {to} either: {go home}.

## Transport, meals and times

{by boat}, {by car}: the means of travel. {have dinner}: the evening meal. {at night}, {by day}: the part of the day. But {in the morning} takes {the}.

## Proper names and languages

{John}, {Rome}, {Egypt} and {Greek} have no article. Countries with a plural name or with a word like {states} take {the}: {the United States}.

## A job takes a

To say what someone does in life, English needs the article: {he is a teacher}, {she was a prophet}. Without it, the sentence sounds incomplete.`),
  vocab: [
    V('school', 'school', 'place of learning'),
    V('prison', 'prison', 'place where people are locked up'),
    V('bed', 'bed', 'furniture for sleeping'),
    V('home', 'home', 'place where one lives'),
    V('boat', 'boat', 'small ship'),
    V('dinner', 'dinner', 'evening meal'),
    V('morning', 'morning', 'first part of the day'),
    V('teacher', 'teacher', 'person who teaches'),
    V('alone', 'alone', 'with nothing or no one else'),
    V('hope', 'hope', 'trust that good will come'),
  ],
  rules: [
    { n: '1', text: T('Place by its purpose, no article: {go to church}, {in prison}.') },
    { n: '2', text: T('{home} without {the}; after {go}, without {to} as well.') },
    { n: '3', text: T('A job with {a} or {an}: {he is a teacher}.') },
  ],
  notes: [
    { label: T('Days of the week and months'), text: T('They have no article and take a capital letter: {on Sunday}, {in May}.') },
  ],
  examples: [
    { text: 'went immediately out: and it was night', gloss: T('He left at once, and outside it was dark.') },
    { text: 'Man shall not live by bread alone', gloss: T('People need more than food to live.') },
    { text: 'And now abideth faith, hope, charity, these three', gloss: T('Three things last: faith, hope and love.') },
    { text: 'My brother is a teacher, and he goes home by boat.', gloss: T('He teaches, and a boat takes him home.') },
  ],
  tables: [
    { caption: T('With or without an article'), head: [T('No article'), T('With an article')], rows: [['at night', 'in the morning'], [T('in prison (as a prisoner)'), T('in the prison (as a visitor)')], ['in Egypt', 'in the United States'], ['go home', 'go to the house']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('She is teacher.'), T('She is the teacher of profession.'), T('She is a teacher.')], answer: 2, explanation: T('A job takes {a} or {an} in English.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with one word: "He works at ___ and sleeps by day" (he works in the dark hours).'), answer: 'night', hint: T('The opposite of {day}, with no article.'), explanation: T('{at night} has no {the}, unlike {in the morning}.') },
    { kind: 'choose', prompt: T('To return to the place where you live is to:'), options: [T('go to home'), T('go the home'), T('go home')], answer: 2, explanation: T('{home} after {go} has no {to} and no {the}.') },
    { kind: 'match', prompt: T('Match the beginning with the end.'), pairs: [{ a: 'at', b: 'night' }, { a: 'in the', b: 'morning' }, { a: 'in', b: 'May' }, { a: 'on', b: 'Sunday' }], answer: [0, 1, 2, 3], explanation: T('These are fixed expressions: {at night}, {in the morning}, {in May}, {on Sunday}.') },
  ],
};
