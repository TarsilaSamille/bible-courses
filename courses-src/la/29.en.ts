import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('The question inside a sentence'),
  subtitle: T('nescio quid faciat; interrogavit quid hæc essent'),
  section: T('Pronouns and linked clauses'),
  bibleRef: ['JHN.15.15', 'LUK.15.26', 'JHN.12.35', 'JHN.14.5'],
  body: C(`"Who is he?" is a direct question. "I do not know who he is" keeps the same question inside another sentence: it is the indirect question.

## The mood

In classical Latin the verb of the indirect question goes in the subjunctive: {Quis est?} "who is it?", but {nescio quis sit} "I do not know who it is". English does not change the mood; it changes the word order.

## The question words

{quis} "who", {quid} "what", {ubi} "where", {quo} "where to", {unde} "where from", {quando} "when", {quomodo} "how", {quare} "why". {num} and {an} can be "whether": {nescio an veniat} "I do not know whether he is coming".

## Choosing the tense

It depends on the main verb. With present or future: {scio quid faciat} "I know what he is doing", {scio quid fecerit} "I know what he did". With a past: {sciebam quid faceret} "I knew what he was doing", {sciebam quid fecisset} "I knew what he had done".

## The rule in one line

Same time: present or imperfect. Earlier: perfect or pluperfect.`),
  vocab: [
    V('nescio', 'nescio', 'not to know (inf. nescire)'),
    V('interrogo', 'interrogo', 'to ask (inf. interrogare)'),
    V('quid', 'quis', 'what'),
    V('quando', 'quando', 'when'),
    V('quomodo', 'quomodo', 'how'),
    V('an', 'an', 'whether, or'),
    V('qualis', 'qualis', 'of what kind'),
    V('ambulo', 'ambulo', 'to walk (inf. ambulare)'),
    V('amicus', 'amicus', 'friend (m.)'),
  ],
  rules: [
    { n: '1', text: T('Classical indirect question: verb in the subjunctive.') },
    { n: '2', text: T('Main verb present: {faciat}, {fecerit}.') },
    { n: '3', text: T('Main verb past: {faceret}, {fecisset}.') },
  ],
  notes: [
    { label: T('The Vulgate alternates'), text: T('John 12:35 has {nescit quo vadat}, with the subjunctive. John 14:5 has {nescimus quo vadis}, with the indicative. Both uses appear in the Latin Bible, with the same meaning.') },
  ],
  examples: [
    { text: 'servus nescit quid faciat dominus ejus', gloss: T('The servant does not know what his master is doing.') },
    { text: 'et interrogavit quid hæc essent', gloss: T('And he asked what these things were.') },
    { text: 'et qui ambulat in tenebris, nescit quo vadat', gloss: T('And whoever walks in darkness does not know where he is going.') },
    { text: 'Domine, nescimus quo vadis', gloss: T('Lord, we do not know where you are going.') },
  ],
  tables: [
    { caption: T('The sequence of tenses'), head: [T('Main verb'), T('Same time'), T('Earlier')], rows: [[T('scio (present)'), 'quid faciat', 'quid fecerit'], [T('sciam (future)'), 'quid faciat', 'quid fecerit'], [T('sciebam (imperfect)'), 'quid faceret', 'quid fecisset'], [T('interrogavi (perfect)'), 'quid faceret', 'quid fecisset']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete in the classical way: {Interrogavit quid Petrus …} ("he asked what Peter was doing").'), options: [T('faciat'), T('fecerit'), T('faceret')], answer: 2, explanation: T('The main verb is past and the actions are simultaneous, which calls for the imperfect subjunctive.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in, the classical way: "Nescio quis ___" ("I do not know who he is"; use {sum}).'), answer: 'sit', hint: T('Present subjunctive, third person.'), explanation: T('{nescio} is present and the question speaks of the same moment: present subjunctive.') },
    { kind: 'choose', prompt: T('{Scio quid feceris} is:'), options: [T('I know what you are doing'), T('I knew what you were doing'), T('I know what you did')], answer: 2, explanation: T('{feceris} is perfect subjunctive: the action came before {scio}.') },
    { kind: 'match', prompt: T('Match the question word with its meaning.'), pairs: [{ a: 'quis', b: T('who') }, { a: 'quando', b: T('when') }, { a: 'quomodo', b: T('how') }, { a: 'quare', b: T('why') }], answer: [0, 1, 2, 3], explanation: T('The same words serve direct and indirect questions.') },
  ],
};
