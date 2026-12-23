import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('The past before the past and the action in progress'),
  subtitle: T('dissera, tinha dito, estava dormindo'),
  section: T('The verb: form and tense'),
  bibleRef: ['MAT.26.75', 'MRK.5.33', 'MAT.8.24', 'MAT.28.20'],
  body: C(`Besides {falou} and {falava}, there are forms that place one action in relation to another.

## The pluperfect

It is the past before another past: {tinha acontecido} "had happened". It is made with {tinha} or {havia} + participle, which does not change here: {ela tinha falado} "she had spoken".

## The one-word form

The Almeida also uses {dissera} "had said", {fizera} "had done", {mandara} "had ordered". Take the {-m} off the "they" form of the perfect: {disseram}, {dissera}. Today it lives in writing; in speech one says {tinha dito}.

## estar + -ndo

The gerund, in {-ando}, {-endo}, {-indo}, shows the action in progress: {estava dormindo} "was sleeping". On its own it links two actions: {E ele, despertando, repreendeu o vento} "and he, waking up, rebuked the wind".

## tenho falado

{tenho} + participle looks like English "I have spoken", but in today's Portuguese it tells what keeps happening up to now: {tenho orado} "I have been praying lately". A single event takes {falei}. In the Almeida the use is wider: {eu vos tenho mandado} is "I have commanded you".`),
  vocab: [
    V('dissera', 'dizer', 'had said'),
    V('fizera', 'fazer', 'had done, had made'),
    V('acontecer', 'acontecer', 'to happen'),
    V('dormir', 'dormir', 'to sleep'),
    V('despertar', 'despertar', 'to wake up'),
    V('guardar', 'guardar', 'to keep'),
    V('mandar', 'mandar', 'to command; to send'),
    V('lembrar', 'lembrar', 'to remember, to remind'),
    V('chorar', 'chorar', 'to weep'),
    V('galo', 'galo', 'rooster'),
  ],
  rules: [
    { n: '1', text: T('Past before another past: {tinha} + participle, or {-ra}.') },
    { n: '2', text: T('After {ter}, the participle does not change.') },
    { n: '3', text: T('{estar} + {-ndo}: action in progress.') },
  ],
  notes: [
    { label: T('Disseram: which one?'), text: T('In "they", the perfect and the one-word form are the same: {disseram} may be "they said" or "they had said". The context decides.') },
  ],
  examples: [
    { text: 'E lembrou-se Pedro das palavras de Jesus, que lhe dissera', gloss: T('And Peter remembered the words of Jesus, who had said to him.') },
    { text: 'a mulher, que sabia o que lhe tinha acontecido', gloss: T('The woman, who knew what had happened to her.') },
    { text: 'ele, porém, estava dormindo', gloss: T('But he was sleeping.') },
  ],
  tables: [
    { caption: T('Four views of the past'), head: [T('Form'), T('What it shows')], rows: [['ele falou', T('complete event')], ['ele falava', T('habit or background')], ['ele tinha falado, falara', T('before another past')], ['ele estava falando', T('in progress at that moment')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Ele viu que a mãe saíra}, what happened first?'), options: [T('he saw'), T('both at once'), T('the mother left')], answer: 2, explanation: T('{saíra} is "had left", earlier than {viu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {dissera} with two words: "ele tinha ___".'), answer: 'dito', hint: T('It is the irregular participle of the verb.'), explanation: T('{dissera} and {tinha dito} say the same; {dizer} makes {dito}.') },
    { kind: 'choose', prompt: T('In today\'s Portuguese, {tenho lido o livro} says:'), options: [T('I read it once, yesterday'), T('I will read it tomorrow'), T('I have been reading it, several times up to now')], answer: 2, explanation: T('{tenho} + participle marks repetition up to the present.') },
    { kind: 'match', prompt: T('Match the one-word form with the two-word form.'), pairs: [{ a: 'fizera', b: 'tinha feito' }, { a: 'vira', b: 'tinha visto' }, { a: 'viera', b: 'tinha vindo' }, { a: 'mandara', b: 'tinha mandado' }], answer: [0, 1, 2, 3], explanation: T('Both say "before another past".') },
  ],
};
