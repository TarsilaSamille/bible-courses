import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('The adverb: its place in the sentence'),
  subtitle: T('já não existe, só Pedro, agora conheço'),
  section: T('Adjective and adverb'),
  bibleRef: ['REV.21.1', 'MRK.4.41', 'LUK.15.21', '1CO.13.12'],
  body: C(`The adverb has more freedom than other words, but its place changes the emphasis and sometimes the meaning.

## Time at the start or the end

{Ontem ele chegou}, {Ele chegou ontem} "he arrived yesterday". At the start, the time becomes the setting. The Almeida sets it off with commas: {agora, conheço em parte} "now I know in part".

## Manner after the verb

The "how" usually comes right after the verb: {falou claramente} "he spoke clearly", {guia-me mansamente} "he gently leads me".

## sempre, nunca, já, ainda

They usually come before the verb: {nunca morrerá} "will never die", {ainda estava longe} "was still far off". {já} is "already" or "now": {já chegou} "he has already arrived".

## já não and não mais

{já não existe} "no longer exists". Brazilian speech prefers {não existe mais}. Both say that something is over.

## só and até

They stand next to the word they highlight. {Só Pedro viu Jesus} "only Peter saw Jesus": no one else saw him. {Pedro viu só Jesus} "Peter saw only Jesus": he saw no one else. {até} is "even": {até o vento e o mar lhe obedecem} "even the wind and the sea obey him".

## muito

It comes before the adjective and after the verb: {muito bom} "very good", {chorou muito} "wept a lot".`),
  vocab: [
    V('já', 'já', 'already; now'),
    V('ainda', 'ainda', 'still, yet'),
    V('só', 'só', 'only'),
    V('até', 'até', 'even; until'),
    V('longe', 'longe', 'far'),
    V('parte', 'parte', 'part'),
    V('digno', 'digno', 'worthy'),
    V('chegar', 'chegar', 'to arrive'),
    V('existir', 'existir', 'to exist'),
    V('vento', 'vento', 'wind'),
    V('mar', 'mar', 'sea'),
  ],
  rules: [
    { n: '1', text: T('{só} and {até} stand next to the highlighted word.') },
    { n: '2', text: T('{já não} + verb says the same as {não} + verb + {mais}.') },
    { n: '3', text: T('{muito} before the adjective, after the verb.') },
  ],
  notes: [
    { label: T('The adjective só'), text: T('{só} is also an adjective, "alone", and then has a plural: {eles estão sós} "they are alone". The adverb "only" does not change: {só eles vieram} "only they came".') },
  ],
  examples: [
    { text: 'o mar já não existe', gloss: T('The sea no longer exists.') },
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Even the wind and the sea obey him.') },
    { text: 'já não sou digno de ser chamado teu filho', gloss: T('I am no longer worthy to be called your son.') },
    { text: 'agora, conheço em parte', gloss: T('Now I know in part.') },
  ],
  tables: [
    { caption: T('The usual place'), head: [T('Type'), T('Place'), T('Example')], rows: [[T('time'), T('start or end'), 'Hoje ele veio.'], [T('manner'), T('after the verb'), 'Falou bem.'], [T('frequency'), T('before the verb'), 'Ele sempre ora.'], [T('emphasis'), T('next to the word'), 'Só Deus sabe.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence says that no one else prayed?'), options: [T('Maria só orou.'), T('Só Maria orou.'), T('Maria orou só ontem.')], answer: 1, explanation: T('{só} before {Maria} limits the person. Before {orou} it limits the action.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the meaning "even": "___ os reis vieram".'), answer: 'até', hint: T('It has three letters and an accent.'), explanation: T('{até} next to {os reis} shows that they came too, beyond expectation.') },
    { kind: 'choose', prompt: T('{Ele já não mora aqui} means:'), options: [T('he never lived here'), T('he used to live here and stopped'), T('he will live here soon')], answer: 1, explanation: T('{já não} marks that something has ended.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'já não chora', b: 'não chora mais' }, { a: 'ainda não chora', b: 'não chora por enquanto' }, { a: 'nunca chora', b: 'não chora em tempo nenhum' }, { a: 'só chora', b: 'não faz outra coisa' }], answer: [0, 1, 2, 3], explanation: T('The adverb before the verb changes the whole meaning.') },
  ],
};
