import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('The most common irregular verbs'),
  subtitle: T('sou, fui, vim, fiz, disse'),
  section: T('Inflection and agreement'),
  bibleRef: ['JHN.14.3', 'JHN.1.14', 'GEN.1.3'],
  body: C(`Very common verbs tend to be irregular: the root or the ending departs from the model.

## {ser} and {ir}

In the present they differ: {sou} "I am", {vou} "I go". In the past they are the same: {fui}, {foste}, {foi}, {fomos}, {fostes}, {foram}. The context decides: {foi rei} "he was king" is from {ser}; {foi ao templo} "he went to the temple" is from {ir}.

## {vir} and {ver}

{vir} "to come" has {venho} in the present and {vim}, {veio}, {viemos} in the past. {ver} "to see" has {vejo}, and in the past {vi}, {viu}, {vimos}. The form {vimos} serves both: it is the present of {vir}, "we come", and the past of {ver}, "we saw".

## The future subjunctive

Take the "they" form of the past and remove {-am}: {fizeram} "they did" gives {fizer}; {disseram} "they said" gives {disser}; {vieram} "they came" gives {vier}; {foram} gives {for}. From {viram} "they saw" comes {vir}: {se eu vir} "if I see" is from {ver}.

## {haver}

In the sense of "there is", it is used in the singular: {há}, {havia}, {houve}, {haja}.`),
  vocab: [
    V('ser', 'ser', 'to be'),
    V('estar', 'estar', 'to be'),
    V('ter', 'ter', 'to have'),
    V('haver', 'haver', 'there to be'),
    V('ir', 'ir', 'to go'),
    V('vir', 'vir', 'to come'),
    V('ver', 'ver', 'to see'),
    V('fazer', 'fazer', 'to do, to make'),
    V('for', 'ir', 'go'),
  ],
  rules: [
    { n: '1', text: T('{fui}, {foi}, {foram} belong to both {ser} and {ir}: let the context decide.') },
    { n: '2', text: T('Future subjunctive: the "they" form of the past without {-am}.') },
    { n: '3', text: T('{vier} is from {vir}; {vir}, after {se} or {quando}, is from {ver}.') },
  ],
  notes: [
    { label: T('Compounds follow the model'), text: T('{deter} "to detain", {manter} "to keep" and {conter} "to contain" go like {ter}: {ele deteve}. {intervir} "to intervene" goes like {vir}: {ele interveio}. {refazer} "to redo" goes like {fazer}: {ele refez}.') },
  ],
  examples: [
    { text: 'se eu for e vos preparar lugar, virei outra vez', gloss: T('If I go and prepare a place for you, I will come again. "For" is the future subjunctive of "ir"; "virei" is the future of "vir".') },
    { text: 'vimos a sua glória', gloss: T('We saw his glory. Here "vimos" is the past of "ver".') },
    { text: 'E disse Deus: Haja luz. E houve luz.', gloss: T('And God said: Let there be light. And there was light. "Haja" and "houve" are from "haver"; "disse" is from "dizer".') },
  ],
  tables: [
    { caption: T('Three forms that teach the rest'), head: [T('Verb'), T('I, present'), T('they, past'), T('if I…')], rows: [['ser', 'sou', 'foram', 'for'], ['estar', 'estou', 'estiveram', 'estiver'], ['ter', 'tenho', 'tiveram', 'tiver'], ['ir', 'vou', 'foram', 'for'], ['vir', 'venho', 'vieram', 'vier'], ['ver', 'vejo', 'viram', 'vir'], ['fazer', 'faço', 'fizeram', 'fizer'], ['dizer', 'digo', 'disseram', 'disser']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {se eu for e vos preparar lugar}, {for} is from the verb:'), options: [T('ser'), T('ir'), T('fazer')], answer: 1, explanation: T('The sense is going somewhere to prepare a place.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete with {vir} in the future subjunctive: "Quando ele ___, falaremos" ("When he comes, we will talk").'), answer: 'vier', hint: T('Start from the "they" form of the past: {vieram}.'), explanation: T('Without {-am}, {vieram} gives the form needed. {quando ele vir} would be from {ver}.') },
    { kind: 'choose', prompt: T('{Nós vimos a sua glória} "We saw his glory": {vimos} here is:'), options: [T('present of {vir}'), T('past of {ver}'), T('past of {ir}')], answer: 1, explanation: T('It has a direct object, {a sua glória}: the sense is seeing, not coming.') },
    { kind: 'match', prompt: T('Match the verb with its "I" form in the past.'), pairs: [{ a: 'fazer', b: 'fiz' }, { a: 'dizer', b: 'disse' }, { a: 'ter', b: 'tive' }, { a: 'vir', b: 'vim' }], answer: [0, 1, 2, 3], explanation: T('These forms have their own root and do not follow the regular model.') },
  ],
};
