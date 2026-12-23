import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The perfect'),
  subtitle: T('amavi, feci, dixi, scripsi'),
  section: T('Verb tenses and moods'),
  bibleRef: ['GEN.1.1', 'JHN.19.22', 'JHN.1.14'],
  body: C(`The perfect tells what happened and was completed. It covers "I loved" and also "I have loved".

## The endings

As a set they mark this tense and serve all four conjugations: {-i}, {-isti}, {-it}, {-imus}, {-istis}, {-erunt}. So: {amavi} "I loved", {amavisti} "you loved", {amaverunt} "they loved".

## The stem

The perfect stem cannot always be guessed from the present. The first conjugation usually has {-av-}: {amo}, {amavi}. The fourth, {-iv-}: {audio}, {audivi}. Many of the second have {-u-}: {habeo}, {habui}. The others are learned one by one: {facio}, {feci}; {dico}, {dixi}; {mitto}, {misi}; {video}, {vidi}; {do}, {dedi}.

## The parts of the verb

That is why the dictionary gives four forms: {amo, amare, amavi, amatum}. The third is the perfect.

## Two neighbouring tenses

The same stem forms the pluperfect, in {-eram}: {amaveram} "I had loved", and the future perfect, in {-ero}: {amavero} "I will have loved".`),
  vocab: [
    V('creo', 'creo', 'to create (perf. creavi)'),
    V('do', 'do', 'to give (perf. dedi)'),
    V('video', 'video', 'to see (perf. vidi)'),
    V('scribo', 'scribo', 'to write (perf. scripsi)'),
    V('habito', 'habito', 'to dwell (perf. habitavi)'),
    V('diligo', 'diligo', 'to love (perf. dilexi)'),
    V('misi', 'mitto', 'I sent'),
    V('fui', 'sum', 'I was, I have been'),
    V('feci', 'facio', 'I made, I did'),
    V('dixi', 'dico', 'I said'),
  ],
  rules: [
    { n: '1', text: T('Perfect endings: {-i}, {-isti}, {-it}, {-imus}, {-istis}, {-erunt}.') },
    { n: '2', text: T('The third part of the verb in the dictionary is the perfect.') },
    { n: '3', text: T('Same stem: {-eram} "had", {-ero} "will have".') },
  ],
  notes: [
    { label: T('Perfect and imperfect side by side'), text: T('{vocavit} "he called" tells one act. {vocabat} "he was calling, he used to call" shows a habit or an act in progress. Watch the {v} and the {b}.') },
  ],
  examples: [
    { text: 'In principio creavit Deus', gloss: T('In the beginning God created.') },
    { text: 'Quod scripsi, scripsi.', gloss: T('What I have written, I have written.') },
    { text: 'et habitavit in nobis: et vidimus gloriam ejus', gloss: T('And he dwelt among us, and we saw his glory.') },
  ],
  tables: [
    { caption: T('The perfect'), head: [T('Person'), 'amo', 'facio', 'dico', 'sum'], rows: [[T('I'), 'amavi', 'feci', 'dixi', 'fui'], [T('you (one)'), 'amavisti', 'fecisti', 'dixisti', 'fuisti'], [T('he, she, it'), 'amavit', 'fecit', 'dixit', 'fuit'], [T('we'), 'amavimus', 'fecimus', 'diximus', 'fuimus'], [T('you (several)'), 'amavistis', 'fecistis', 'dixistis', 'fuistis'], [T('they'), 'amaverunt', 'fecerunt', 'dixerunt', 'fuerunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('{viderat} is:'), options: [T('he saw'), T('he had seen'), T('he will have seen')], answer: 1, explanation: T('The perfect stem {vid-} with {-erat} forms the pluperfect.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Deus hominem ___" ("God made man"; use {facio}).'), answer: 'fecit', hint: T('Perfect, third person singular; the vowel of the stem changes.'), explanation: T('The perfect of {facio} has the stem {fec-}, and "he" ends in {-it}.') },
    { kind: 'choose', prompt: T('"You said", to one person, is:'), options: [T('dixistis'), T('dixisti'), T('dixit')], answer: 1, explanation: T('{-isti} is "you" for one person, and {-istis} for several.') },
    { kind: 'match', prompt: T('Match the present with the perfect.'), pairs: [{ a: 'mitto', b: 'misi' }, { a: 'do', b: 'dedi' }, { a: 'sum', b: 'fui' }, { a: 'scribo', b: 'scripsi' }], answer: [0, 1, 2, 3], explanation: T('These perfects do not follow the {amavi} model and are learned one by one.') },
  ],
};
