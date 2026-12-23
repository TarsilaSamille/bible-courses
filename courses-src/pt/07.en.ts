import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The subjunctive and the future subjunctive'),
  subtitle: T('que ele venha, quando ele vier'),
  section: T('The moods of the verb'),
  bibleRef: ['JHN.3.16', 'JHN.14.3', 'MAT.16.24'],
  body: C(`The indicative states a fact: {ele vem} "he comes". The subjunctive speaks of wish, doubt or purpose: {quero que ele venha} "I want him to come".

## The present subjunctive

Start from the "I" form and switch the vowel: {amo}, {ame}; {recebo}, {receba}; {parto}, {parta}. Irregular stems carry over: {tenho}, {tenha}; {faço}, {faça}; {digo}, {diga}; {venho}, {venha}. These go their own way: {seja}, {esteja}, {vá}, {haja}, {saiba}, {dê}, {queira}.

## Where it appears

After {que} "that" with a wish or command, and after {para que} "so that": {para que todo aquele que nele crê não pereça} "so that everyone who believes in him may not perish".

## The future subjunctive

Portuguese has a form of its own for a condition or a time still to come. Take {-am} off the "they" form of the perfect: {falaram}, {falar}; {vieram}, {vier}; {fizeram}, {fizer}; {foram}, {for}; {tiveram}, {tiver}; {quiseram}, {quiser}.

Use it after {se} "if", {quando} "when", {onde} "where" and {quem} "whoever", with future meaning: {se eu for} "if I go", {quando orares} "when you pray", {onde eu estiver} "where I am". English uses the plain present here. The form is alive: {se Deus quiser} "God willing" is everyday Brazilian speech.

In regular verbs, the future subjunctive {falar} looks like the infinitive.`),
  vocab: [
    V('pereça', 'perecer', 'may perish'),
    V('para que', 'para que', 'so that'),
    V('se', 'se', 'if'),
    V('onde', 'onde', 'where'),
    V('quem', 'quem', 'who, whoever'),
    V('querer', 'querer', 'to want'),
    V('preparar', 'preparar', 'to prepare'),
    V('lugar', 'lugar', 'place'),
    V('eterna', 'eterno', 'eternal (feminine)'),
    V('orar', 'orar', 'to pray'),
  ],
  rules: [
    { n: '1', text: T('{para que} takes the subjunctive.') },
    { n: '2', text: T('Future condition or time after {se} and {quando}: future subjunctive.') },
    { n: '3', text: T('Future subjunctive: the "they" perfect without {-am}.') },
  ],
  notes: [
    { label: T('for: ser and ir'), text: T('Since {foram} belongs to {ser} and {ir}, so does {for}: {se eu for} "if I go" in John 14:3; {se for bom} "if it is good".') },
  ],
  examples: [
    { text: 'não pereça, mas tenha a vida eterna', gloss: T('May not perish but have eternal life.') },
    { text: 'se eu for e vos preparar lugar, virei outra vez', gloss: T('If I go and prepare a place for you, I will come again.') },
    { text: 'Se alguém quiser vir após mim', gloss: T('If anyone wants to come after me.') },
  ],
  tables: [
    { caption: T('The two forms'), head: [T('Person'), T('vir, present subjunctive'), T('vir, future subjunctive'), T('falar, future subjunctive')], rows: [['eu', 'venha', 'vier', 'falar'], ['tu', 'venhas', 'vieres', 'falares'], ['ele, você', 'venha', 'vier', 'falar'], ['nós', 'venhamos', 'viermos', 'falarmos'], ['vós', 'venhais', 'vierdes', 'falardes'], ['eles, vocês', 'venham', 'vierem', 'falarem']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Quando ele vem, falaremos.'), T('Quando ele vier, falaremos.'), T('Quando ele venha, falaremos.')], answer: 1, explanation: T('A future time after {quando} takes the future subjunctive.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Se Deus ___, partiremos amanhã" (querer: "God willing, we will leave tomorrow").'), answer: 'quiser', hint: T('Start from the "they" form of the perfect.'), explanation: T('Take {-am} off {quiseram} and {quiser} remains.') },
    { kind: 'choose', prompt: T('{para que tenhais paz} says:'), options: [T('a question'), T('a purpose'), T('a past event')], answer: 1, explanation: T('{para que} introduces the intended goal, with the verb in the subjunctive.') },
    { kind: 'match', prompt: T('Match the "they" perfect with the future subjunctive.'), pairs: [{ a: 'fizeram', b: 'fizer' }, { a: 'foram', b: 'for' }, { a: 'tiveram', b: 'tiver' }, { a: 'disseram', b: 'disser' }], answer: [0, 1, 2, 3], explanation: T('There is one rule: {-am} goes away.') },
  ],
};
