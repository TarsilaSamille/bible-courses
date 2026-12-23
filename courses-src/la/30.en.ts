import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('How to read a long sentence'),
  subtitle: T('cum, ut, quia, qui: finding the main verb'),
  section: T('Pronouns and linked clauses'),
  bibleRef: ['LUK.15.20', 'JHN.3.16', 'MAT.7.7'],
  body: C(`A long sentence is made of short parts. The work is to separate them and find the one that stands on its own.

## Three types

A simple sentence has one conjugated verb: {Dominus venit}. A coordinate one joins two equals with {et}, {sed} or another link: {venit et vidit}. A subordinate clause depends on another and begins with a warning word: {cum}, {ut}, {quia}, {si}, {qui}.

## The method

First, mark the conjugated verbs. Then mark the warning words. The verb that depends on none of them is the main one.

## An example

In {Cum autem adhuc longe esset, vidit illum pater ipsius}, there are two verbs. {esset} depends on {cum}. The main one is {vidit}, and its subject is {pater ipsius}: "when he was still far off, his father saw him".

## Words with two uses

{cum} with an ablative is "with", and with a verb is "when". {quod} can be "which, that" or "because". {ut} can be "so that" or "as". What follows decides.`),
  vocab: [
    V('longe', 'longe', 'far off'),
    V('dum', 'dum', 'while'),
    V('postquam', 'postquam', 'after'),
    V('antequam', 'antequam', 'before'),
    V('etsi', 'etsi', 'even if, although'),
    V('pereo', 'pereo', 'to perish, to be lost (inf. perire)'),
    V('peto', 'peto', 'to ask for (inf. petere)'),
    V('unigenitus', 'unigenitus', 'only, only-begotten'),
    V('æternus', 'æternus', 'eternal'),
  ],
  rules: [
    { n: '1', text: T('First find the conjugated verbs.') },
    { n: '2', text: T('The main verb does not depend on {cum}, {ut}, {quia}, {si} or {qui}.') },
    { n: '3', text: T('Infinitives and participles do not count as the main verb.') },
  ],
  notes: [
    { label: T('One clause inside another'), text: T('In {omnis qui credit in eum, non pereat}, the clause {qui credit in eum} sits in the middle. Skip it and read the rest: {omnis non pereat}. Then go back to it.') },
  ],
  examples: [
    { text: 'Petite, et dabitur vobis', gloss: T('Ask, and it will be given to you.') },
    { text: 'Cum autem adhuc longe esset, vidit illum pater ipsius', gloss: T('While he was still far off, his father saw him.') },
    { text: 'ut omnis qui credit in eum, non pereat, sed habeat vitam æternam', gloss: T('So that everyone who believes in him may not perish but have eternal life.') },
  ],
  tables: [
    { caption: T('Words that open a subordinate clause'), head: [T('Word'), T('Meaning'), T('Example')], rows: [['cum', T('when, since'), 'cum esset'], ['ut', T('so that'), 'ut habeat'], ['quia', T('because, that'), 'quia venit'], ['si', T('if'), 'si credis'], ['dum', T('while'), 'dum loquitur'], ['postquam', T('after'), 'postquam venit'], ['qui', T('who, which'), 'qui credit']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Cum Petrus venisset, Maria surrexit}, which is the main verb?'), options: [T('surrexit'), T('venisset'), T('both')], answer: 0, explanation: T('{venisset} depends on {cum}. {surrexit} stands on its own: "Mary got up".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the warning word: "Venio ___ te videam" ("I come to see you").'), answer: 'ut', hint: T('It shows purpose and comes with the subjunctive.'), explanation: T('{ut} with the subjunctive {videam} says why one comes.') },
    { kind: 'choose', prompt: T('In {cum Petro venit}, {cum} is:'), options: [T('with'), T('when'), T('since')], answer: 0, explanation: T('An ablative follows it, {Petro}. It is the preposition.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'dum', b: T('while') }, { a: 'postquam', b: T('after') }, { a: 'antequam', b: T('before') }, { a: 'etsi', b: T('even if') }], answer: [0, 1, 2, 3], explanation: T('The first three speak of time, and {etsi} of something that does not prevent the rest.') },
  ],
};
