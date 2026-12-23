import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Reading: John 1:1-5, 14'),
  subtitle: T('В начале было Слово'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5', 'JHN.1.14'],
  body: C(`The opening of John uses short sentences and common words. It is a good place to bring together what you know.

## Verses 1 and 2

{В начале} is the prepositional of {начало}: it gives the time. {было} is neuter because {Слово} is neuter. {у Бога} "with God" has the genitive after {у}. In {Слово было Бог}, {Бог} is in the nominative. Verse 2 picks up {Слово} with {Оно}.

## Verse 3

{чрез Него} is accusative, with {чрез} for {через}. {начало быть} is "began to be": here {начало} is the neuter past of {начать} "to begin", not the noun "beginning". The two are spelled alike and differ in the stress: {нача́ло} is the noun, {на́чало} is the verb.

## Verses 4 and 5

{была} agrees with {жизнь}, feminine. {светит} "shines" is in the present, and {не объяла} in the perfective past: the light goes on shining, and the darkness did not enclose it. {его} refers to {свет}.

## Verse 14

{стало плотию}: {стать} with the instrumental. {обитало с нами} "dwelt with us" is imperfective, and {нами} is instrumental after {с}.`),
  vocab: [
    V('начать', 'начать', 'to begin'),
    V('светить', 'светить', 'to shine'),
    V('объять', 'объять', 'to embrace, enclose'),
    V('обитать', 'обитать', 'to dwell'),
    V('слава', 'слава', 'glory'),
    V('благодать', 'благодать', 'grace'),
    V('человеков', 'человек', 'of men (old form)'),
    V('единородный', 'единородный', 'only-begotten'),
  ],
  rules: [
    { n: '1', text: T('The past agrees with the subject: {Слово было}, {жизнь была}.') },
    { n: '2', text: T('{у} + genitive: "with, by". {чрез} + accusative: "through".') },
    { n: '3', text: T('{стать} takes the instrumental: {стало плотию}.') },
  ],
  notes: [
    { label: T('An old genitive'), text: T('In verse 4, {свет человеков} is "the light of men": {человеков} is an old genitive plural. Today one says {людей}.') },
  ],
  examples: [
    { text: 'В начале было Слово, и Слово было у Бога, и Слово было Бог.', translit: 'V nachale bɨlo Slovo, i Slovo bɨlo u Boga, i Slovo bɨlo Bog.', gloss: T('In the beginning was the Word, and the Word was with God, and the Word was God.') },
    { text: 'В Нем была жизнь, и жизнь была свет человеков.', translit: 'V Nem bɨla zhizn’, i zhizn’ bɨla svet chelovekov.', gloss: T('In him was life, and the life was the light of men.') },
    { text: 'И свет во тьме светит, и тьма не объяла его.', translit: 'I svet vo t’me svetit, i t’ma ne ob”yala yego.', gloss: T('And the light shines in the darkness, and the darkness did not enclose it.') },
    { text: 'И Слово стало плотию, и обитало с нами', translit: 'I Slovo stalo plotiyu, i obitalo s nami', gloss: T('And the Word became flesh and dwelt with us.') },
  ],
  tables: [
    { caption: T('Forms in the text'), head: [T('Text'), T('Form'), T('Comes from')], rows: [['в начале', T('prepositional singular'), 'начало'], ['у Бога', T('genitive singular'), 'Бог'], ['была', T('feminine past'), 'быть'], ['во тьме', T('prepositional singular'), 'тьма'], ['светит', T('present, "he, it"'), 'светить'], ['не объяла', T('perfective feminine past'), 'объять'], ['с нами', T('instrumental plural'), 'мы']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does the text say {было Слово} and not {был}?'), options: [T('{Слово} is plural'), T('the verb is in the future'), T('{Слово} is neuter')], answer: 2, explanation: T('The past agrees in gender: {-о} for the neuter.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in verse 5 with {тьма}: "И свет во ___ светит".'), answer: 'тьме', hint: T('Place after {во}: which case?'), explanation: T('{в} or {во} for place takes the prepositional: {-е}.') },
    { kind: 'choose', prompt: T('In {начало быть}, in verse 3, {начало} is:'), options: [T('the noun "beginning"'), T('a short adjective'), T('the past of {начать}')], answer: 2, explanation: T('It is followed by the infinitive {быть}: "began to be".') },
    { kind: 'match', prompt: T('Match the phrase with the case of its noun or pronoun.'), pairs: [{ a: 'у Бога', b: T('genitive') }, { a: 'чрез Него', b: T('accusative') }, { a: 'во тьме', b: T('prepositional') }, { a: 'с нами', b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('The preposition announces the case: {у}, {чрез}, {во}, {с}.') },
  ],
};
