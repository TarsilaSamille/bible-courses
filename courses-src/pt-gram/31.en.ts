import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: the storm in Mark 4:37-41'),
  subtitle: T('houve grande bonança'),
  section: T('Meaning and subordinate clauses'),
  bibleRef: ['MRK.4.37-41'],
  body: C(`To analyse a long passage, count the verbs, separate the clauses and classify them one by one.

## Verse 37

There are three clauses. {levantou-se grande temporal de vento} "a great windstorm arose": the subject comes after the verb. {e subiam as ondas por cima do barco} "and the waves came up over the boat" is coordinate, additive. {de maneira que já se enchia de água} "so that it was already filling with water" is a result clause.

## Verse 38

{estava … dormindo} "was sleeping" is a verb phrase: one clause. {dizendo-lhe} "saying to him" has no connector and its verb is a gerund: it is a reduced clause. In {não te importa que pereçamos?} "do you not care that we are perishing?", {que pereçamos} is a subject clause.

## Verse 39

{repreendeu o vento} "he rebuked the wind" has a direct object; {disse ao mar} "he said to the sea" has an indirect object. {Cala-te, aquieta-te} "be silent, be still" are two coordinate commands. {houve grande bonança} "there was a great calm" has no subject: {haver} means "there is".

## Verses 40 and 41

{Por que sois tão tímidos?} "Why are you so fearful?": {tímidos} is the subject complement, and the understood subject is {vós}. In {o vento e o mar lhe obedecem} "the wind and the sea obey him", the subject is compound, and {lhe} is the indirect object.`),
  vocab: [
    V('temporal', 'temporal', 'storm'),
    V('vento', 'vento', 'wind'),
    V('ondas', 'onda', 'waves'),
    V('popa', 'popa', 'stern'),
    V('almofada', 'almofada', 'cushion'),
    V('repreendeu', 'repreender', 'rebuked'),
    V('bonança', 'bonança', 'calm'),
    V('tímidos', 'tímido', 'fearful'),
    V('mar', 'mar', 'sea'),
  ],
  rules: [
    { n: '1', text: T('First count the verbs; a verb phrase counts as one.') },
    { n: '2', text: T('Reduced clause: no conjunction or relative pronoun, with an infinitive, gerund or participle.') },
    { n: '3', text: T('Classify each clause by its relation to the others.') },
  ],
  notes: [
    { label: T('Expanding the reduced clause'), text: T('To find the value of a reduced clause, add a connector. {despertando, repreendeu o vento} "waking, he rebuked the wind" becomes {quando despertou, repreendeu o vento} "when he woke, he rebuked the wind": the value is time.') },
  ],
  examples: [
    { text: 'de maneira que já se enchia de água', gloss: T('So that it was already filling with water. Result clause: the outcome of the waves over the boat.') },
    { text: 'repreendeu o vento e disse ao mar: Cala-te, aquieta-te', gloss: T('He rebuked the wind and said to the sea: Be silent, be still. Four verbs, four clauses: "repreendeu", "disse", "cala-te", "aquieta-te".') },
    { text: 'e houve grande bonança', gloss: T('And there was a great calm. Additive coordinate clause with no subject; "grande bonança" is the direct object.') },
  ],
  tables: [
    { caption: T('Mark 4 clause by clause'), head: [T('Clause'), T('Classification')], rows: [['e subiam as ondas', T('coordinate, additive')], ['de maneira que já se enchia de água', T('adverbial, result')], ['dizendo-lhe', T('reduced, with a gerund')], ['que pereçamos', T('noun clause, subject')], ['e houve grande bonança', T('coordinate, additive, no subject')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the subject of {houve grande bonança}?'), options: [T('grande bonança'), T('there is no subject'), T('understood: he')], answer: 1, explanation: T('{houve} means "there was" and is impersonal. {grande bonança} is the direct object.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {o vento} with a pronoun: {repreendeu o vento}, "repreendeu-___" ("he rebuked it").'), answer: 'o', hint: T('Direct object, masculine, singular.'), explanation: T('{repreender} is a direct transitive verb; {lhe} would suit {disse ao mar}.') },
    { kind: 'choose', prompt: T('How many clauses are there in {repreendeu o vento e disse ao mar}?'), options: [T('just one'), T('two, coordinate'), T('two, one of them relative')], answer: 1, explanation: T('There are two verbs, {repreendeu} and {disse}, joined by {e}.') },
    { kind: 'match', prompt: T('Match the clause with its classification.'), pairs: [{ a: 'de maneira que já se enchia de água', b: T('adverbial, result') }, { a: 'que pereçamos', b: T('noun clause, subject') }, { a: 'dizendo-lhe', b: T('reduced, with a gerund') }, { a: 'e disse ao mar', b: T('coordinate, additive') }], answer: [0, 1, 2, 3], explanation: T('Look at the connector; if there is none, look at the form of the verb.') },
  ],
};
