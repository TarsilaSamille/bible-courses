import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Tenses and moods'),
  subtitle: T('amei, amava, amarei, se me amardes'),
  section: T('Inflection and agreement'),
  bibleRef: ['JHN.14.15', 'PSA.23.4', 'JHN.3.16'],
  body: C(`Mood shows the speaker's attitude; tense places the event in time.

## The indicative

It presents the event as certain. The present is {amo} "I love". The {pretérito perfeito} is a finished past, {amei} "I loved". The imperfect is a past in progress or repeated, {amava} "I was loving, used to love". The pluperfect comes before another past, {amara} or {tinha amado} "I had loved". The future is {amarei} "I will love". The conditional, {amaria} "I would love", often depends on a condition. Brazilian grammar places it in the indicative.

## The subjunctive

It presents the event as a wish, a doubt or a possibility. The present is {que eu ame} "that I love", the imperfect is {se eu amasse} "if I loved" and the future is {se eu amar} "if I love", {quando eu amar} "when I love".

## The imperative

It gives an order or makes a request: {ama}, {amai} "love!", to one person or to several.

## The non-finite forms

They are the infinitive, {amar}; the gerund, {amando}; and the participle, {amado}. Alone, they do not show tense.`),
  vocab: [
    V('tempo', 'tempo', 'tense'),
    V('modo', 'modo', 'mood'),
    V('indicativo', 'indicativo', 'indicative'),
    V('subjuntivo', 'subjuntivo', 'subjunctive'),
    V('guardareis', 'guardar', 'you will keep'),
    V('mandamentos', 'mandamento', 'commandments'),
    V('temeria', 'temer', 'I would fear'),
    V('mal', 'mal', 'evil'),
  ],
  rules: [
    { n: '1', text: T('Perfeito: finished event. Imperfect: ongoing or habitual event in the past.') },
    { n: '2', text: T('After {se} and {quando}, with a future idea, use the future subjunctive.') },
    { n: '3', text: T('{se} + imperfect subjunctive goes with the conditional: {se eu amasse, guardaria}.') },
  ],
  notes: [
    { label: T('{amar}, two readings'), text: T('In regular verbs the future subjunctive looks the same as the personal infinitive: {amar}, {amares}, {amarmos}, {amardes}, {amarem}. The word before it decides: {se me amardes} "if you love me" is future subjunctive; {para amardes} "for you to love" is infinitive.') },
  ],
  examples: [
    { text: 'Se me amardes, guardareis os meus mandamentos', gloss: T('If you love me, you will keep my commandments. "Amardes" is future subjunctive; "guardareis" is future indicative.') },
    { text: 'não temeria mal algum', gloss: T('I would fear no evil. "Temeria" is conditional, first person singular.') },
    { text: 'Deus amou o mundo', gloss: T('God loved the world. "Amou" is pretérito perfeito: a finished event.') },
  ],
  tables: [
    { caption: T('{amar} with "I"'), head: [T('Tense'), T('Indicative'), T('Subjunctive')], rows: [[T('present'), 'amo', 'que eu ame'], ['pretérito perfeito', 'amei', '–'], [T('imperfect'), 'amava', 'se eu amasse'], [T('pluperfect'), 'amara', '–'], [T('future'), 'amarei', '–'], [T('conditional'), 'amaria', '–'], [T('future subjunctive'), '–', 'se eu amar']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {se me amardes}, {amardes} is:'), options: [T('future subjunctive'), T('future indicative'), T('imperfect subjunctive')], answer: 0, explanation: T('It follows {se} and speaks of a future condition. The imperfect would be {amásseis}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete with the present subjunctive of {amar}: "Deus quer que eu ___ o próximo" ("God wants me to love my neighbour").'), answer: 'ame', hint: T('Verbs in {-ar} change the theme vowel to {-e} in this tense.'), explanation: T('{querer que} requires the subjunctive because it expresses a wish.') },
    { kind: 'choose', prompt: T('{Ele estava com Deus} "He was with God": what tense is {estava}?'), options: [T('imperfect'), T('pretérito perfeito'), T('pluperfect')], answer: 0, explanation: T('The ending {-ava} belongs to the imperfect: a state that lasts in the past.') },
    { kind: 'match', prompt: T('Match the form with its tense.'), pairs: [{ a: 'amei', b: 'pretérito perfeito' }, { a: 'amava', b: T('imperfect') }, { a: 'amarei', b: T('future') }, { a: 'amaria', b: T('conditional') }], answer: [0, 1, 2, 3], explanation: T('{-va-} belongs to the imperfect, and {-ria} to the conditional.') },
  ],
};
