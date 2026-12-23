import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Negation'),
  subtitle: T('não, nunca, ninguém, nada, nem'),
  section: T('Adjective and adverb'),
  bibleRef: ['LUK.15.16', 'JHN.1.18', 'MAT.6.15', 'REV.21.4'],
  body: C(`{não} comes before the verb: {não temo} "I do not fear". If there is a small pronoun, it stands between the two: {não o viu} "did not see him".

## The negative words

{ninguém} "no one", {nada} "nothing", {nunca} "never", {nenhum} "no, none". Before the verb they are enough: {ninguém lhe dava nada} "no one gave him anything". After the verb they need {não} in front: {não vi ninguém} "I saw no one", {não disse nada} "he said nothing". Unlike standard English, the two negatives do not cancel out; they reinforce each other.

## nem

{nem} is "nor": {nem pranto, nem clamor, nem dor} "nor weeping, nor crying, nor pain". It also means "not even": {nem Pedro entendeu} "not even Peter understood".

## sem and senão

{sem} is "without": {sem ele} "without him". {senão} is "except": {ninguém vem senão por mim} "no one comes except through me". Written apart, {se não} is a condition: {se não vier} "if he does not come".

## algum after the noun

{mal algum} means "no evil". Before the noun, {algum mal} is positive: "some evil".

## The older Almeida

Sometimes the pronoun comes before {não}: {vos não perdoará} instead of {não vos perdoará} "will not forgive you". It is an old order with the same meaning.

## In speech

In Brazil one hears {não vou não} "I'm not going". The second {não} reinforces.`),
  vocab: [
    V('não', 'não', 'no, not'),
    V('nenhum', 'nenhum', 'no, none'),
    V('nem', 'nem', 'nor, not even'),
    V('dor', 'dor', 'pain'),
    V('pranto', 'pranto', 'weeping'),
    V('clamor', 'clamor', 'crying'),
    V('morte', 'morte', 'death'),
    V('ofensas', 'ofensa', 'offences'),
    V('visto', 'ver', 'seen'),
    V('entender', 'entender', 'to understand'),
  ],
  rules: [
    { n: '1', text: T('{não} + pronoun + verb.') },
    { n: '2', text: T('A negative word after the verb needs {não} in front.') },
    { n: '3', text: T('{nem} links negatives: {nem} … {nem} …') },
  ],
  notes: [
    { label: T('Alguém in John 1:18'), text: T('{Deus nunca foi visto por alguém} "no one has ever seen God" uses {alguém} after the negation, as in older Portuguese. Today one says {por ninguém}.') },
  ],
  examples: [
    { text: 'ninguém lhe dava nada', gloss: T('No one gave him anything.') },
    { text: 'Deus nunca foi visto por alguém.', gloss: T('No one has ever seen God.') },
    { text: 'não haverá mais morte, nem pranto, nem clamor, nem dor', gloss: T('There will be no more death, nor weeping, nor crying, nor pain.') },
    { text: 'também vosso Pai vos não perdoará as vossas ofensas', gloss: T('Your Father will not forgive your offences either.') },
  ],
  tables: [
    { caption: T('Before or after the verb'), head: [T('Before'), T('After'), T('Meaning')], rows: [['Ninguém veio.', 'Não veio ninguém.', T('no one came')], ['Nada faltou.', 'Não faltou nada.', T('nothing was missing')], ['Nunca menti.', 'Não menti nunca.', T('I never lied')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Vi ninguém.'), T('Vi não ninguém.'), T('Não vi ninguém.')], answer: 2, explanation: T('{ninguém} is after the verb, so {não} comes before it.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with "no one": "___ conhece o futuro".'), answer: 'ninguém', hint: T('It is the opposite of {alguém}.'), explanation: T('Before the verb, {ninguém} is enough to negate.') },
    { kind: 'choose', prompt: T('{não temo mal algum} means:'), options: [T('I fear a certain evil'), T('I do not fear all evils, only some'), T('I fear no evil')], answer: 2, explanation: T('After the noun, {algum} is negative.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'nem', b: T('nor') }, { a: 'sem', b: T('without') }, { a: 'senão', b: T('except') }, { a: 'se não', b: T('if not') }], answer: [0, 1, 2, 3], explanation: T('{senão}, one word, is an exception; {se não}, two words, is a condition.') },
  ],
};
