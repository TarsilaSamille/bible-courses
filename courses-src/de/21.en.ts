import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Prefixes that never come off'),
  subtitle: T('verstehen: ich verstehe'),
  section: T('Verbs'),
  bibleRef: ['MAT.6.13', '1CO.13.7', 'MAT.5.7'],
  body: C(`Eight prefixes always stay attached to the verb: {be-}, {emp-}, {ent-}, {er-}, {ge-}, {miss-}, {ver-} and {zer-}. {verstehen} "to understand" gives {ich verstehe dich} "I understand you", with nothing at the end of the sentence.

## The stress falls on the root

Say verSTEhen, beSUchen "to visit", erKLÄren "to explain". With separable verbs it is the other way round: AUFstehen.

## What the prefixes suggest

The meaning cannot always be guessed, but there are tendencies. {zer-} suggests breaking into pieces: {zerbrechen} "to shatter". {ent-} suggests getting away: {entkommen} "to escape". {er-} often shows a result: {erkennen} "to recognize", from {kennen}. {ver-} sometimes shows loss or error: {verlieren} "to lose", {verführen} "to lead astray".

## be- and the direct object

{be-} often gives the verb a direct object: {auf die Frage antworten} "to reply to the question" is the same as {die Frage beantworten} "to answer the question", with the accusative.`),
  vocab: [
    V('verstehen', 'verstehen', 'to understand'),
    V('besuchen', 'besuchen', 'to visit'),
    V('erklären', 'erklären', 'to explain'),
    V('bekommen', 'bekommen', 'to get, receive'),
    V('erkennen', 'erkennen', 'to recognize'),
    V('verlieren', 'verlieren', 'to lose'),
    V('erlösen', 'erlösen', 'to redeem, deliver'),
    V('vergeben', 'vergeben', 'to forgive'),
    V('antworten', 'antworten', 'to answer'),
    V('die Frage', 'Frage', 'question'),
  ],
  rules: [
    { n: '1', text: T('{be-}, {emp-}, {ent-}, {er-}, {ge-}, {miss-}, {ver-}, {zer-} do not separate.') },
    { n: '2', text: T('As a rule the stress falls on the root: verSTEhen.') },
    { n: '3', text: T('The prefix changes the meaning; learn the whole verb.') },
  ],
  notes: [
    { label: T('A false friend'), text: T('{bekommen} is "to get, receive": {Ich bekomme einen Brief} "I get a letter". It does not mean "become", which in German is {werden}.') },
  ],
  examples: [
    { text: 'sondern erlöse uns von dem Übel', gloss: T('But deliver us from evil.') },
    { text: 'sie verträgt alles', gloss: T('It bears everything (love).') },
    { text: 'denn sie werden Barmherzigkeit erlangen', gloss: T('For they will obtain mercy.') },
    { text: 'Ich verstehe die Frage nicht.', gloss: T('I do not understand the question.') },
  ],
  tables: [
    { caption: T('Same root, other prefixes'), head: [T('Verb'), T('Separates?'), T('Example'), T('Meaning')], rows: [['ankommen', T('yes'), 'er kommt an', T('he arrives')], ['bekommen', T('no'), 'er bekommt', T('he receives')], ['aufstehen', T('yes'), 'er steht auf', T('he gets up')], ['verstehen', T('no'), 'er versteht', T('he understands')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I understand you" is:'), options: [T('Ich verstehe dich.'), T('Ich stehe dich ver.'), T('Ich stehe ver dich.')], answer: 0, explanation: T('{ver-} stays attached to the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {besuchen}: "Er ___ seine Mutter" ("He visits his mother").'), answer: 'besucht', hint: T('Present, third person; the prefix does not move.'), explanation: T('{be-} does not separate: only the ending changes.') },
    { kind: 'choose', prompt: T('Which of these verbs does not separate?'), options: [T('bekommen'), T('ankommen'), T('mitkommen')], answer: 0, explanation: T('{be-} is a fixed prefix; {an} and {mit} come loose in the present.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'bekommen', b: T('to get') }, { a: 'erklären', b: T('to explain') }, { a: 'verlieren', b: T('to lose') }, { a: 'vergeben', b: T('to forgive') }], answer: [0, 1, 2, 3], explanation: T('{vergeben} contains {geben} "to give", just as "forgive" contains "give".') },
  ],
};
