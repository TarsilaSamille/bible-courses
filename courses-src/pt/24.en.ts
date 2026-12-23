import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('The future and the hypothesis'),
  subtitle: T('se ele vier, virei; se eu soubesse, diria'),
  section: T('The moods of the verb'),
  bibleRef: ['JHN.11.21', 'PSA.23.4', 'MAT.12.7', 'REV.1.8'],
  body: C(`We have seen {se} with the future subjunctive. What remains is the unreal hypothesis, about what is not or was not so.

## The imperfect subjunctive

Take {-ram} off the "they" form of the perfect and add {-sse}: {falaram}, {falasse}; {souberam}, {soubesse}; {tiveram}, {tivesse}; {foram}, {fosse}. With {nós} and {vós}: {falássemos}, {falásseis}.

## Three kinds of hypothesis

Possible in the future: {Se ele vier, falarei com ele} "if he comes, I will speak with him". Future subjunctive and future.

Unreal now: {Se eu soubesse, diria} "if I knew, I would say". Verb in {-sse} and conditional. I do not know, so I do not say.

Unreal in the past: {se tu estivesses aqui, meu irmão não teria morrido} "if you had been here, my brother would not have died". The second verb is {teria} + participle: things already happened otherwise.

## ainda que

"Even if" also takes the subjunctive: {Ainda que eu andasse pelo vale} "even if I walked through the valley", {não temeria} "I would not fear". One imagines the worst case, and the answer is the conditional.

## haver de

{há de vir} is "is to come, shall come", with a tone of certainty. {hei de cantar} is "I shall surely sing".

## como se

It compares with something unreal: {falava como se fosse rei} "he spoke as if he were king".`),
  vocab: [
    V('soubesse', 'saber', 'knew (subjunctive)'),
    V('fosse', 'ser', 'were (subjunctive)'),
    V('andar', 'andar', 'to walk'),
    V('sombra', 'sombra', 'shadow'),
    V('ainda que', 'ainda que', 'even if, though'),
    V('morrer', 'morrer', 'to die'),
    V('condenar', 'condenar', 'to condemn'),
    V('inocente', 'inocente', 'innocent'),
    V('como se', 'como se', 'as if'),
    V('talvez', 'talvez', 'perhaps'),
  ],
  rules: [
    { n: '1', text: T('Possible future: {se} + future subjunctive + future.') },
    { n: '2', text: T('Unreal now: {se} + {-sse} + conditional.') },
    { n: '3', text: T('Unreal in the past: {teria} + participle in the answer.') },
  ],
  notes: [
    { label: T('Se tivesse estado'), text: T('Today the unreal past hypothesis prefers {tivesse} + participle after {se} too: {se tu tivesses estado aqui}. The Almeida says {se tu estivesses aqui} with the same meaning in John 11:21.') },
  ],
  examples: [
    { text: 'se tu estivesses aqui, meu irmão não teria morrido', gloss: T('If you had been here, my brother would not have died.') },
    { text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum', gloss: T('Even if I walked through the valley of the shadow of death, I would fear no evil.') },
    { text: 'que é, e que era, e que há de vir', gloss: T('Who is, and who was, and who is to come.') },
  ],
  tables: [
    { caption: T('The three hypotheses'), head: [T('Type'), T('After se'), T('Answer')], rows: [[T('possible in the future'), 'se ele vier', 'falarei'], [T('unreal now'), 'se eu soubesse', 'diria'], [T('unreal in the past'), 'se eu tivesse sabido', 'teria dito']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Se eu fosse rei, daria pão a todos} says that:'), options: [T('I am not a king'), T('I was a king'), T('I will be king tomorrow')], answer: 0, explanation: T('{-sse} with the conditional speaks of what is not real now.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Se ele ___ a verdade, falaria" (saber: "if he knew the truth, he would speak").'), answer: 'soubesse', hint: T('Start from the "they" perfect and add {-sse}.'), explanation: T('{souberam} without {-ram}, with {-sse}, gives {soubesse}.') },
    { kind: 'choose', prompt: T('Which sentence speaks of something still possible?'), options: [T('Se ele vier, ficaremos.'), T('Se ele viesse, ficaríamos.'), T('Se ele tivesse vindo, teríamos ficado.')], answer: 0, explanation: T('The future subjunctive leaves the matter open; the other forms imagine what is not expected or did not happen.') },
    { kind: 'match', prompt: T('Match the beginning with the end.'), pairs: [{ a: 'Se tu vieres amanhã,', b: 'eu te verei' }, { a: 'Se tu viesses hoje,', b: 'eu te veria' }, { a: 'Se tu tivesses vindo ontem,', b: 'eu te teria visto' }], answer: [0, 1, 2], explanation: T('Each kind of hypothesis has its pair of tenses.') },
  ],
};
