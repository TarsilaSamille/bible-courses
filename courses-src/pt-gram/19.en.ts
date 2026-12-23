import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbs that change their pattern'),
  subtitle: T('aspirar o ar, aspirar à paz'),
  section: T('Government, crasis and pronouns'),
  bibleRef: ['MAT.6.12', 'MAT.6.14', 'JHN.14.1'],
  body: C(`Some verbs change meaning when they change preposition. Others take one construction for people and another for things.

## The preposition changes the meaning

{aspirar o ar} is "to breathe in the air"; {aspirar à paz} is "to long for peace". {assistir ao culto} is "to attend the service"; {assistir o doente} is "to help the sick person". {querer o pão} is "to want the bread"; {querer ao filho} is "to be fond of one's son".

## The person and the thing

With {perdoar} "to forgive", {pagar} "to pay" and {agradecer} "to thank", the thing is the direct object and the person is the indirect object: {perdoar a dívida ao devedor} "to forgive the debtor his debt". Hence {perdoar-lhe} "to forgive him".

## {preferir}

It takes two objects, with {a}: {prefiro a paz à guerra} "I prefer peace to war". Formal usage avoids {mais} and {do que}.

## {ir} and {chegar}

With a place, writing uses {a}: {ir à cidade} "to go to the city", {chegar ao templo} "to arrive at the temple".

## Brazilian speech

In conversation {assistir o culto} and {chegar em casa} "to get home" are common. In formal writing, follow the standard pattern.`),
  vocab: [
    V('aspirar', 'aspirar', 'to breathe in; to long for'),
    V('assistir', 'assistir', 'to attend; to help'),
    V('perdoar', 'perdoar', 'to forgive'),
    V('pagar', 'pagar', 'to pay'),
    V('preferir', 'preferir', 'to prefer'),
    V('dívidas', 'dívida', 'debts'),
    V('ofensas', 'ofensa', 'offences'),
    V('guerra', 'guerra', 'war'),
    V('chegar', 'chegar', 'to arrive'),
  ],
  rules: [
    { n: '1', text: T('{perdoar}, {pagar}, {agradecer}: thing without a preposition, person with {a}.') },
    { n: '2', text: T('{preferir} one thing {a} another.') },
    { n: '3', text: T('{assistir a} is to watch or attend; {aspirar a} is to long for.') },
  ],
  notes: [
    { label: T('{esquecer} and {esquecer-se}'), text: T('Without the pronoun, no preposition: {esqueci a promessa} "I forgot the promise". With the pronoun, {de}: {esqueci-me da promessa}. {lembrar} "to remember" works the same way: {lembro a promessa}, {lembro-me da promessa}.') },
  ],
  examples: [
    { text: 'Perdoa-nos as nossas dívidas', gloss: T('Forgive us our debts. "As nossas dívidas" is the direct object; "nos", the person, is the indirect object.') },
    { text: 'se perdoardes aos homens as suas ofensas', gloss: T('If you forgive people their offences. "Aos homens" is the indirect object; "as suas ofensas", the direct object.') },
    { text: 'credes em Deus, crede também em mim', gloss: T('You believe in God, believe also in me. "Crer" repeats the preposition "em" in both clauses.') },
  ],
  tables: [
    { caption: T('One verb, two meanings'), head: [T('Construction'), T('Meaning')], rows: [['aspirar o perfume', T('to breathe in')], ['aspirar ao Reino', T('to long for')], ['assistir ao culto', T('to attend')], ['assistir os pobres', T('to help')], ['querer a paz', T('to want')], ['querer aos pais', T('to be fond of')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete in formal usage: "Prefiro a paz ___ guerra" ("I prefer peace to war").'), options: [T('do que a'), T('à'), T('que a')], answer: 1, explanation: T('{preferir} requires {a}, which merges with the article of {guerra}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete in formal usage, meaning "attended": "Assistimos ___ culto" ("We attended the service").'), answer: 'ao', hint: T('The preposition merges with the article {o}.'), explanation: T('In this sense {assistir} requires the preposition {a}.') },
    { kind: 'choose', prompt: T('In {Perdoa-nos as nossas dívidas}, {nos} is:'), options: [T('direct object'), T('indirect object'), T('subject')], answer: 1, explanation: T('In Portuguese a debt is forgiven "to" someone: the person is the indirect object.') },
    { kind: 'match', prompt: T('Match the construction with its meaning.'), pairs: [{ a: 'aspirar o ar', b: T('to breathe in') }, { a: 'aspirar à paz', b: T('to long for') }, { a: 'assistir ao culto', b: T('to attend') }, { a: 'assistir o doente', b: T('to help') }], answer: [0, 1, 2, 3], explanation: T('The preposition {a} separates the two meanings of each verb.') },
  ],
};
