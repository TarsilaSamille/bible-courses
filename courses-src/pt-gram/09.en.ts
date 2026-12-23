import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Verbs and their prepositions'),
  subtitle: T('obedecer ao pai, crer em Deus'),
  section: T('Government, crasis and pronouns'),
  bibleRef: ['MRK.4.41', 'JHN.1.14', 'GEN.1.28'],
  body: C(`Government is the relation between a word and the part that completes it. The question is: with a preposition or without? And which one?

## The verb

An intransitive verb needs no complement: {Jesus chorou} "Jesus wept". A direct transitive verb takes an object without a preposition: {ouvir a voz} "to hear the voice". An indirect transitive verb requires one: {crer em Deus} "to believe in God", {obedecer ao pai} "to obey the father", {precisar de ajuda} "to need help". The match with English is not exact: "obey" and "need" take no preposition. Some verbs take both objects: {dar o pão aos pobres} "to give the bread to the poor".

## The pronoun changes too

The third person direct object is {o}, {a}: {ouço-o} "I hear him". The indirect one with {a} is usually {lhe}: {obedeço-lhe} "I obey him". With other prepositions use {ele}: {creio nele} "I believe in him", {preciso dele} "I need him". The preposition merges with the pronoun; in writing {em ele} is not used.

## The noun

Nouns and adjectives also have their prepositions: {obediência a} "obedience to", {confiança em} "trust in", {cheio de} "full of", {fiel a} "faithful to". Many follow the verb of the same family: {obedecer a}, {obediência a}.`),
  vocab: [
    V('regência', 'regência', 'government'),
    V('obedecer', 'obedecer', 'to obey'),
    V('crer', 'crer', 'to believe'),
    V('precisar', 'precisar', 'to need'),
    V('confiança', 'confiança', 'trust'),
    V('cheio', 'cheio', 'full'),
    V('fiel', 'fiel', 'faithful'),
    V('graça', 'graça', 'grace'),
    V('abençoou', 'abençoar', 'blessed'),
  ],
  rules: [
    { n: '1', text: T('Direct transitive: no preposition, pronoun {o}, {a}.') },
    { n: '2', text: T('Indirect transitive with {a}: usually the pronoun {lhe}.') },
    { n: '3', text: T('{em} + {ele} gives {nele}; {de} + {ele} gives {dele}.') },
  ],
  notes: [
    { label: T('{amar a Deus}'), text: T('{amar} is a direct transitive verb: {amar o próximo} "to love one\'s neighbour". With {Deus}, however, {a} often appears: {amar a Deus} "to love God". The verb has not changed; it is a direct object with a preposition, used for reverence or clarity.') },
  ],
  examples: [
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Even the wind and the sea obey him. In Portuguese one obeys "to" someone, hence "lhe", indirect object.') },
    { text: 'Deus os abençoou', gloss: T('God blessed them. "Abençoar" is a direct transitive verb, hence "os".') },
    { text: 'cheio de graça e de verdade', gloss: T('Full of grace and truth. The adjective "cheio" requires "de".') },
  ],
  tables: [
    { caption: T('Common patterns'), head: [T('Word'), T('Preposition'), T('Example')], rows: [['ouvir', T('none'), 'ouvir a voz'], ['obedecer', 'a', 'obedecer ao Senhor'], ['crer', 'em', 'crer nele'], ['precisar', 'de', 'precisar de paz'], ['cheio', 'de', 'cheio de alegria'], ['fiel', 'a', 'fiel à promessa']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: "Os filhos obedecem ___ pais" ("The children obey their parents").'), options: [T('aos'), T('dos'), T('nos')], answer: 0, explanation: T('{obedecer} requires {a}, and {a} + {os} gives {aos}.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {em} + {ele}: "Conheço Jesus e creio ___" ("I know Jesus and believe in him").'), answer: 'nele', hint: T('It is the masculine of {nela}.'), explanation: T('In writing, {em} merges with the pronoun {ele}.') },
    { kind: 'choose', prompt: T('Complete: "cheio ___ graça" ("full of grace").'), options: [T('de'), T('em'), T('a')], answer: 0, explanation: T('The preposition {cheio} requires is {de}.') },
    { kind: 'match', prompt: T('Match the verb with its usual pattern.'), pairs: [{ a: 'ouvir', b: T('no preposition') }, { a: 'obedecer', b: T('with "a"') }, { a: 'crer', b: T('with "em"') }, { a: 'precisar', b: T('with "de"') }], answer: [0, 1, 2, 3], explanation: T('Each verb takes its complement in its own way; it is best to learn both together.') },
  ],
};
