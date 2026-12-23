import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Phrase, clause and sentence'),
  subtitle: T('Paz na terra! Jesus chorou.'),
  section: T('The sentence'),
  bibleRef: ['JHN.10.11', 'MAT.7.7', 'JHN.14.2'],
  body: C(`To analyse a text, the first step is to divide it. Three names help. They do not match the English ones exactly.

## Frase

It is any utterance with a complete meaning in its situation. It may have no verb: {Paz na terra!} "Peace on earth!", {Silêncio!} "Silence!". That is a nominal phrase.

## Oração

It is a clause, an utterance built around a verb. {Jesus chorou} "Jesus wept" is one clause. Without a verb, written or understood, there is no clause.

## Período

It is a sentence made of one or more clauses. It runs from the capital letter to the full stop, question mark or exclamation mark. With one clause it is simple: {Deus é amor} "God is love". With two or more it is compound: {Ele chamou e nós ouvimos} "He called and we heard".

## How to count

Count the verbs: each one forms a clause. A verb phrase, an auxiliary with an infinitive, gerund or participle, counts as one: {vou preparar} "I am going to prepare", {está orando} "is praying", {foi enviado} "was sent". The imperative counts too. In {E disse Jesus: Vinde a mim} "And Jesus said: Come to me" there are two verbs, {disse} and {vinde}, and two clauses.`),
  vocab: [
    V('frase', 'frase', 'phrase, utterance'),
    V('período', 'período', 'sentence'),
    V('composto', 'composto', 'compound'),
    V('locução', 'locução', 'set phrase'),
    V('paz', 'paz', 'peace'),
    V('vinde', 'vir', 'come!'),
    V('preparar', 'preparar', 'to prepare'),
    V('buscai', 'buscar', 'seek'),
  ],
  rules: [
    { n: '1', text: T('Each verb or verb phrase corresponds to one clause.') },
    { n: '2', text: T('One clause: simple sentence. Two or more: compound sentence.') },
    { n: '3', text: T('An utterance with no verb is not a clause.') },
  ],
  notes: [
    { label: T('The understood verb'), text: T('In {eu sou a videira, vós, as varas} "I am the vine, you the branches", the second part is also a clause. The verb {sois} "are" is not written, but it is understood.') },
  ],
  examples: [
    { text: 'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas', gloss: T('I am the good Shepherd; the good Shepherd gives his life for the sheep. Two verbs, "sou" and "dá": compound sentence.') },
    { text: 'buscai e encontrareis', gloss: T('Seek and you will find. Two verbs, one imperative and one future: two clauses.') },
    { text: 'vou preparar-vos lugar', gloss: T('I am going to prepare a place for you. "Vou preparar" is a verb phrase: a single clause.') },
  ],
  tables: [
    { caption: T('Counting clauses'), head: [T('Utterance'), T('Verbs'), T('Name')], rows: [['Glória a Deus!', T('none'), T('nominal phrase')], ['Jesus chorou.', 'chorou', T('simple sentence')], ['Ele vai voltar.', 'vai voltar', T('simple sentence')], ['Pedi e recebereis.', 'pedi, recebereis', T('compound sentence')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How many clauses are there in {Vigiai e orai} "Watch and pray"?'), options: [T('one'), T('none'), T('two')], answer: 2, explanation: T('There are two verbs in the imperative, {vigiai} and {orai}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the number in Portuguese: in {Ele está orando e vai voltar} "He is praying and is going to return" there are ___ clauses.'), answer: 'duas', hint: T('Each verb phrase counts as a single verb. The numeral is feminine.'), explanation: T('{está orando} is one, and {vai voltar} is the other.') },
    { kind: 'choose', prompt: T('Which of these is an utterance but not a clause?'), options: [T('Jesus chorou.'), T('Vinde a mim.'), T('Paz na terra!')], answer: 2, explanation: T('It has a complete meaning but no verb.') },
    { kind: 'match', prompt: T('Match the utterance with its name.'), pairs: [{ a: 'Glória a Deus!', b: T('phrase without a verb') }, { a: 'Deus é amor.', b: T('simple sentence') }, { a: 'Vinde e vede.', b: T('compound sentence') }], answer: [0, 1, 2], explanation: T('Count the verbs: none, one and two.') },
  ],
};
