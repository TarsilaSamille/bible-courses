import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Reported speech'),
  subtitle: T('disse che sarebbe venuto'),
  section: T('Sentence and noun'),
  bibleRef: ['LUK.15.18-20'],
  body: C(`Telling what someone said shifts the tenses when the verb of saying is in the past.

## If "says" is in the present

Nothing changes: {dice che viene} "he says he is coming".

## If it is in the past

The present becomes {imperfetto}: "{vengo}" → {disse che veniva}. The past becomes {trapassato}, with {avevo} or {ero}: "{ho peccato}" → {disse che aveva peccato}. The future becomes compound {condizionale}: "{verrò}" → {disse che sarebbe venuto}.

English says "he said he would come". Italian says, word for word, "would have come": {sarebbe venuto}.

## Commands

Use {di} + infinitive: {gli disse di venire} "he told him to come".

## Questions

With {se}: {chiese se era vero} "he asked whether it was true". The others keep their question word: {dove}, {chi}, {perché}.

## The other words

{io} becomes {lui} or {lei}, {oggi} becomes {quel giorno}, {domani} becomes {il giorno dopo}.`),
  vocab: [
    V('disse', 'dire', 'said'),
    V('chiese', 'chiedere', 'asked'),
    V('rispondere', 'rispondere', 'to answer'),
    V('peccare', 'peccare', 'to sin'),
    V('contro', 'contro', 'against'),
    V('oggi', 'oggi', 'today'),
    V('giorno', 'giorno', 'day'),
    V('dopo', 'dopo', 'after'),
    V('degno', 'degno', 'worthy'),
    V('tornare', 'tornare', 'to return'),
  ],
  rules: [
    { n: '1', text: T('Present → {imperfetto}; past → {trapassato}.') },
    { n: '2', text: T('Future → compound {condizionale}: {sarebbe venuto}, {avrebbe detto}.') },
    { n: '3', text: T('Command → {di} + infinitive.') },
  ],
  notes: [
    { label: T('The trapassato'), text: T('It is the past of the past: {avevo parlato} "I had spoken", {era venuto} "he had come". The auxiliary goes into the {imperfetto}.') },
  ],
  examples: [
    { text: 'Io mi alzerò e andrò da mio padre', gloss: T('I will get up and go to my father.') },
    { text: 'Disse che sarebbe andato da suo padre.', gloss: T('He said he would go to his father.') },
    { text: 'padre, ho peccato contro il cielo e contro di te', gloss: T('Father, I have sinned against heaven and against you.') },
  ],
  tables: [
    { caption: T('From direct to reported'), head: [T('He said…'), 'Disse che…'], rows: [['«Vengo»', 'veniva'], ['«Sono venuto»', 'era venuto'], ['«Verrò»', 'sarebbe venuto'], ['«Vieni!»', 'di venire']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Verrò" after {disse che} becomes:'), options: [T('sarebbe venuto'), T('è venuto'), T('venne')], answer: 0, explanation: T('The future seen from the past is compound {condizionale}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Gesù disse a Pietro ___ seguirlo" ("Jesus told Peter to follow him").'), answer: 'di', hint: T('A reported command, with the infinitive.'), explanation: T('A reported command uses {di} + infinitive.') },
    { kind: 'choose', prompt: T('In {chiese se era vero}, {se} is:'), options: [T('"whether"'), T('"himself"'), T('"yes"')], answer: 0, explanation: T('After {chiedere}, {se} brings in a yes-or-no question.') },
    { kind: 'match', prompt: T('Match what was said with how it is reported.'), pairs: [{ a: 'ho peccato', b: 'aveva peccato' }, { a: 'pecco', b: 'peccava' }, { a: 'peccherò', b: 'avrebbe peccato' }], answer: [0, 1, 2], explanation: T('Each tense takes one step back.') },
  ],
};
