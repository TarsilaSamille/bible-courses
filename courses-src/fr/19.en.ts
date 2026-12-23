import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('The conditional'),
  subtitle: T('je voudrais, il viendrait, je l’aurais dit'),
  section: T('Verbs'),
  bibleRef: ['JHN.14.2', 'JHN.14.7', 'JHN.4.10', 'JHN.11.32'],
  body: C(`The conditional corresponds to English "would": a wish, a polite request or something that depends on a condition.

## The form

Future root + imperfect endings: {je parlerais}, {tu parlerais}, {il parlerait}, {nous parlerions}, {vous parleriez}, {ils parleraient}. Irregular verbs use the same root as in the future: {je serais}, {j’aurais}, {j’irais}.

## The polite request

{je voudrais de l’eau} "I would like some water". {je veux} sounds blunt.

## With si

{si} + imperfect, and in the other part the conditional: {si j’avais le temps, je lirais} "if I had time, I would read". No conditional is used after this {si}.

## The past conditional

{avoir} or {être} in the conditional + participle: {je l’aurais dit} "I would have said it", {il serait venu} "he would have come". It speaks of what did not happen.

## The future seen from the past

{il a dit qu’il viendrait} "he said he would come".`),
  vocab: [
    V('si', 'si', 'if'),
    V('temps', 'temps', 'time'),
    V('don', 'don', 'gift'),
    V('peut-être', 'peut-être', 'perhaps'),
    V('aider', 'aider', 'to help'),
    V('chemin', 'chemin', 'way, path'),
    V('mort', 'mort', 'dead; death'),
    V('souhaiter', 'souhaiter', 'to wish'),
    V('cela', 'cela', 'that'),
    V('aussi', 'aussi', 'also'),
  ],
  rules: [
    { n: '1', text: T('Future root + imperfect endings.') },
    { n: '2', text: T('{si} + imperfect, … conditional.') },
    { n: '3', text: T('Past conditional: {aurais} or {serais} + participle.') },
  ],
  notes: [
    { label: T('An old form in John 11'), text: T('Mary says {si tu eusses été ici} "if you had been here". It is literary; today one says {si tu avais été ici}. The other part is in the past conditional: {mon frère ne serait pas mort}.') },
  ],
  examples: [
    { text: 'Si vous me connaissiez, vous connaîtriez aussi mon Père', gloss: T('If you knew me, you would also know my Father.') },
    { text: 'Si cela n’était pas, je vous l’aurais dit', gloss: T('If it were not so, I would have told you.') },
    { text: 'mon frère ne serait pas mort', gloss: T('My brother would not have died.') },
  ],
  tables: [
    { caption: T('Three endings, three tenses'), head: [T('Person'), T('Imperfect'), T('Future'), T('Conditional')], rows: [['je', 'parlais', 'parlerai', 'parlerais'], ['tu', 'parlais', 'parleras', 'parlerais'], ['il, elle', 'parlait', 'parlera', 'parlerait'], ['nous', 'parlions', 'parlerons', 'parlerions'], ['vous', 'parliez', 'parlerez', 'parleriez'], ['ils, elles', 'parlaient', 'parleront', 'parleraient']] },
  ],
  exercise: { kind: 'choose', prompt: T('"If I had time, I would read" is:'), options: [T('Si j’aurais le temps, je lirais'), T('Si j’avais le temps, je lirais'), T('Si j’ai le temps, je lirais')], answer: 1, explanation: T('{si} takes the imperfect, and the conditional goes in the other part.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Je ___ de l’eau" (vouloir, conditional).'), answer: 'voudrais', hint: T('Polite request. The root is that of the future.'), explanation: T('Root {voudr-} plus the ending {-ais}.') },
    { kind: 'choose', prompt: T('{il serait venu} means:'), options: [T('he will come'), T('he would have come'), T('he had come')], answer: 1, explanation: T('{serait} is the conditional of {être}, and with the participle it makes the past conditional.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'tu parles', b: T('you speak') }, { a: 'tu parlais', b: T('you were speaking') }, { a: 'tu parleras', b: T('you will speak') }, { a: 'tu parlerais', b: T('you would speak') }], answer: [0, 1, 2, 3], explanation: T('The {r} before the ending marks future and conditional; {-ais} marks imperfect and conditional.') },
  ],
};
