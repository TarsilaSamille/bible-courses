import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Word order'),
  subtitle: T('Perto está o Senhor'),
  section: T('The sentence'),
  bibleRef: ['GEN.1.1', 'JHN.14.6', 'PHP.4.5', 'MAT.6.11'],
  body: C(`The most common order is subject, verb, object: {O pastor guia as ovelhas} "the shepherd guides the sheep". The verb ending allows other orders, and the Bible uses them a lot.

## Verb before subject

It is frequent with verbs of saying and appearing: {Disse-lhe Jesus} "Jesus said to him", {veio um homem} "a man came", {subiam as ondas} "the waves were rising". In narrative too: {criou Deus os céus} "God created the heavens". To find the subject, ask who acts and see what the verb agrees with.

## Starting with what matters

Place, time or quality can open the sentence: {Perto está o Senhor} "near is the Lord". So can the object: {O pão nosso de cada dia dá-nos hoje} "our daily bread give us today". The beginning gains weight.

## The end

New information usually goes last. {O livro está na mesa} answers "where is the book?". {Na mesa está o livro} answers "what is on the table?".

## é que, foi quem

To highlight one part, the language uses {ser}: {Foi Pedro quem falou} "it was Peter who spoke". In a question, {é que} reinforces: {Onde é que ele está?} "where is he?".

## The comma

No comma goes between subject and verb, even if the subject is long.`),
  vocab: [
    V('perto', 'perto', 'near'),
    V('criar', 'criar', 'to create'),
    V('terra', 'terra', 'earth, land'),
    V('guiar', 'guiar', 'to guide'),
    V('onda', 'onda', 'wave'),
    V('subir', 'subir', 'to go up'),
    V('cair', 'cair', 'to fall'),
    V('responder', 'responder', 'to answer'),
    V('perguntar', 'perguntar', 'to ask (a question)'),
    V('ficar', 'ficar', 'to stay; to become'),
  ],
  rules: [
    { n: '1', text: T('Common order: subject, verb, object.') },
    { n: '2', text: T('The verb agrees with the subject, wherever it stands.') },
    { n: '3', text: T('{Foi} … {quem} highlights a person.') },
  ],
  notes: [
    { label: T('The subject at the end'), text: T('With the subject at the end it is easy to forget the plural. The standard asks for {Vieram dois homens} "two men came", not {Veio dois homens}, though the second is heard in speech.') },
  ],
  examples: [
    { text: 'No princípio, criou Deus os céus e a terra.', gloss: T('In the beginning God created the heavens and the earth.') },
    { text: 'Perto está o Senhor.', gloss: T('The Lord is near.') },
    { text: 'Disse-lhe Jesus: Eu sou o caminho', gloss: T('Jesus said to him: I am the way.') },
  ],
  tables: [
    { caption: T('The same idea, another emphasis'), head: [T('Sentence'), T('What stands out')], rows: [['Deus criou a terra.', T('common order')], ['No princípio, criou Deus a terra.', T('the time')], ['Foi Deus quem criou a terra.', T('who acted')], ['Foi a terra que Deus criou.', T('what was created')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the subject of {Chamou o rei os servos}?'), options: [T('os servos'), T('o rei'), T('chamou')], answer: 1, explanation: T('{Chamou} is singular and agrees with {o rei}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {vir} in the perfect: "Ontem ___ três homens".'), answer: 'vieram', hint: T('The subject is at the end.'), explanation: T('The verb agrees with {três homens}, even when it comes first.') },
    { kind: 'choose', prompt: T('Which sentence highlights who acted?'), options: [T('Foi ontem que Maria viu Jesus.'), T('Foi Maria quem viu Jesus.'), T('Maria viu Jesus ontem.')], answer: 1, explanation: T('{Foi} brings out what comes right after it: {Maria}.') },
    { kind: 'match', prompt: T('Match the question with the natural answer.'), pairs: [{ a: 'Onde está o rei?', b: 'O rei está no templo.' }, { a: 'Quem chegou?', b: 'Chegou o pastor.' }, { a: 'Quando veio o rei?', b: 'O rei veio ontem.' }], answer: [0, 1, 2], explanation: T('The information asked for usually stands at the end of the answer.') },
  ],
};
