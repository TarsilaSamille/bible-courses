import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Por and para'),
  subtitle: T('por nosotros, para todo el pueblo'),
  section: T('Prepositions'),
  bibleRef: ['ROM.5.8', 'LUK.2.10', 'JHN.14.6'],
  body: C(`Both can be "for" in English, so it helps to have one picture: {por} looks back, to the cause or the path; {para} looks ahead, to the target.

## para

Purpose: {vive para servir} "he lives to serve". Recipient: {el pan es para ti} "the bread is for you". Deadline: {para mañana} "by tomorrow". Opinion: {para mí, es verdad} "to me, it is true".

## por

Cause: {por amor} "out of love". Means and passage: {por el camino} "along the road". On behalf of someone: {orar por los enfermos} "to pray for the sick". The doer in the passive: {hecho por él} "made by him". Exchange and price: {ojo por ojo} "an eye for an eye".

## Time

Parts of the day go with {por}: {por la mañana} "in the morning", {por la noche} "at night".

## No contraction

{por} never merges with the article: {por el}, {por la}.

## Two questions

Both can be "why". {¿por qué?} asks for the cause. {¿para qué?} asks for the purpose, "what for".`),
  vocab: [
    V('por', 'por', 'for, by, through'),
    V('para', 'para', 'for, in order to'),
    V('ojo', 'ojo', 'eye'),
    V('pecador', 'pecador', 'sinner'),
    V('causa', 'causa', 'cause'),
    V('precio', 'precio', 'price'),
    V('ayudar', 'ayudar', 'to help'),
    V('noticia', 'noticia', 'news'),
    V('salvador', 'salvador', 'savior'),
    V('pagar', 'pagar', 'to pay'),
  ],
  rules: [
    { n: '1', text: T('{para}: target, recipient, deadline, opinion.') },
    { n: '2', text: T('{por}: cause, means, passage, exchange, on behalf of.') },
    { n: '3', text: T('{por qué} asks the cause; {para qué}, the purpose.') },
  ],
  notes: [
    { label: T('Four similar forms'), text: T('{¿por qué?} asks "why". {porque} answers "because". {el porqué} is a noun, "the reason". {por que} is rare and means "for which".') },
  ],
  examples: [
    { text: 'Cristo murió por nosotros', gloss: T('Christ died for us.') },
    { text: 'nuevas de gran gozo, que será para todo el pueblo', gloss: T('news of great joy, which will be for all the people') },
    { text: 'nadie viene al Padre, sino por mí', gloss: T('No one comes to the Father except through me.') },
  ],
  tables: [
    { caption: T('por or para'), head: [T('Idea'), T('Word'), T('Example')], rows: [[T('cause'), 'por', 'por amor'], [T('passage'), 'por', 'por la puerta'], [T('on behalf of'), 'por', 'orar por el pueblo'], [T('purpose'), 'para', 'vive para servir'], [T('recipient'), 'para', 'un libro para ti'], [T('deadline'), 'para', 'para mañana']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Este libro es para ti} shows:'), options: [T('who receives the book'), T('who wrote the book'), T('the price of the book')], answer: 0, explanation: T('{para} points to the recipient. The writer would be {escrito por ti}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {por} or {para}: "Come ___ vivir" (purpose).'), answer: 'para', hint: T('Living is the target.'), explanation: T('The target of an action takes {para} + infinitive.') },
    { kind: 'choose', prompt: T('Fill in: {El libro fue escrito ___ Pablo}. Paul is the author.'), options: [T('por'), T('para'), T('al')], answer: 0, explanation: T('In the passive, the doer comes with {por}. {para Pablo} would be the recipient.') },
    { kind: 'match', prompt: T('Match the phrase with the idea.'), pairs: [{ a: 'por amor', b: T('cause') }, { a: 'por la noche', b: T('part of the day') }, { a: 'para mañana', b: T('deadline') }, { a: 'para mí, es verdad', b: T('opinion') }], answer: [0, 1, 2, 3], explanation: T('{por} gives the reason and the time of day; {para} gives the limit and the point of view.') },
  ],
};
