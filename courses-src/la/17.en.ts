import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Infinitives and the accusative clause'),
  subtitle: T('Dico Petrum venire; scio quia venit'),
  section: T('Pronouns and linked clauses'),
  bibleRef: ['MAT.16.13', 'JHN.4.19', 'JHN.3.7'],
  body: C(`Latin has more infinitives than we use: there are forms for both voices and for three tenses.

## The forms

Present: {amare} "to love", {amari} "to be loved". Perfect: {amavisse} "to have loved", {amatus esse} "to have been loved". Future: {amaturus esse} "to be about to love". In the third conjugation the present passive is short: {mittere} "to send", {mitti} "to be sent".

## Saying that

After "say", "know" and "believe", classical Latin does not use "that". The subject goes in the accusative and the verb in the infinitive: {Dico Petrum venire} "I say that Peter is coming". English has something similar in "I believe him to be good".

## The time

The infinitive is measured from the main verb. {venire} is at the same time, {venisse} is before, {venturum esse} is after. The participle agrees with the accusative: {Mariam venturam esse}.

## The way of the Vulgate

It uses this construction, but often prefers {quia}, {quod} or {quoniam} "that" with a conjugated verb: {scio quia venit} "I know that he is coming".

## Oportet

{oportet} "it is necessary" also takes accusative and infinitive: {oportet me ire} "I must go".`),
  vocab: [
    V('esse', 'sum', 'to be'),
    V('venisse', 'venio', 'to have come'),
    V('oportet', 'oportet', 'it is necessary'),
    V('quia', 'quia', 'that, because'),
    V('quod', 'quod', 'that, because'),
    V('quoniam', 'quoniam', 'that, because, since'),
    V('puto', 'puto', 'to think (inf. putare)'),
    V('denuo', 'denuo', 'again, anew'),
    V('renascor', 'renascor', 'to be born again (inf. renasci)'),
  ],
  rules: [
    { n: '1', text: T('Say, know, believe + accusative + infinitive.') },
    { n: '2', text: T('Present: at the same time. Perfect: before. Future: after.') },
    { n: '3', text: T('In the Vulgate, {quia}, {quod} and {quoniam} also introduce "that".') },
  ],
  notes: [
    { label: T('Because or that'), text: T('{quia} is "because" in many places and "that" after verbs of saying and knowing. Look at the verb before it: {scimus quia} is "we know that".') },
  ],
  examples: [
    { text: 'Quem dicunt homines esse Filium hominis?', gloss: T('Who do people say that the Son of man is?') },
    { text: 'Domine, video quia propheta es tu.', gloss: T('Lord, I see that you are a prophet.') },
    { text: 'oportet vos nasci denuo', gloss: T('You must be born again.') },
  ],
  tables: [
    { caption: T('The infinitives'), head: [T('Tense'), T('Active'), T('Passive'), T('Active'), T('Passive')], rows: [[T('Present'), 'amare', 'amari', 'mittere', 'mitti'], [T('Perfect'), 'amavisse', 'amatus esse', 'misisse', 'missus esse'], [T('Future'), 'amaturus esse', T('(rare)'), 'missurus esse', T('(rare)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Dicit Mariam venisse} is:'), options: [T('he says that Mary will come'), T('Mary says that she came'), T('he says that Mary came')], answer: 2, explanation: T('{Mariam} is accusative, the subject of the infinitive. {venisse} is perfect: it happened before.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Scio Deum bonum ___" ("I know that God is good"; use {sum}).'), answer: 'esse', hint: T('Present infinitive.'), explanation: T('After {scio}, with {Deum} in the accusative, the verb goes in the infinitive.') },
    { kind: 'choose', prompt: T('"I say that Peter is coming", the classical way, is:'), options: [T('Dico Petrus venire'), T('Dico Petrum venit'), T('Dico Petrum venire')], answer: 2, explanation: T('In this construction the subject goes in the accusative and the verb in the infinitive.') },
    { kind: 'match', prompt: T('Match the infinitive with its meaning.'), pairs: [{ a: 'mittere', b: T('to send') }, { a: 'mitti', b: T('to be sent') }, { a: 'misisse', b: T('to have sent') }, { a: 'missus esse', b: T('to have been sent') }], answer: [0, 1, 2, 3], explanation: T('The present passive of the third conjugation ends in just {-i}. The perfect active ends in {-isse}.') },
  ],
};
