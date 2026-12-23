import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Words of time'),
  subtitle: T('aujourd’hui, toujours, jamais, depuis'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['JHN.8.35', 'MAT.6.11', 'LUK.15.20', '1CO.13.8'],
  body: C(`These words place the action: on what day, how often, for how long.

## The day

{hier} "yesterday", {aujourd’hui} "today", {demain} "tomorrow", {maintenant} "now", {bientôt} "soon". {aujourd’hui} has an apostrophe in the middle and is a single word.

## How often

{toujours} "always", {souvent} "often", {parfois} "sometimes". They usually come after the verb: {il prie souvent} "he often prays". {toujours} can also mean "still".

## Never and no longer

{ne} … {jamais} is "never"; {ne} … {plus} is "no longer". The two parts surround the verb: {il ne dort jamais} "he never sleeps", {il n’est plus ici} "he is no longer here".

{déjà} is "already"; {encore} is "still" or "again".

## For how long

{depuis} + present says the action is still going on: {j’habite ici depuis deux ans} "I have lived here for two years". English uses "have lived"; French uses the present. {il y a} marks a finished moment: {il y a deux ans} "two years ago".`),
  vocab: [
    V('aujourd’hui', 'aujourd’hui', 'today'),
    V('hier', 'hier', 'yesterday'),
    V('demain', 'demain', 'tomorrow'),
    V('maintenant', 'maintenant', 'now'),
    V('toujours', 'toujours', 'always; still'),
    V('souvent', 'souvent', 'often'),
    V('jamais', 'jamais', 'never'),
    V('déjà', 'déjà', 'already'),
    V('encore', 'encore', 'still; again'),
    V('depuis', 'depuis', 'since, for'),
    V('an', 'an', 'year'),
  ],
  rules: [
    { n: '1', text: T('{ne} … {jamais} and {ne} … {plus} surround the conjugated verb.') },
    { n: '2', text: T('Action still going on: present + {depuis}.') },
    { n: '3', text: T('Finished moment: {il y a} + time.') },
  ],
  notes: [
    { label: T('The two uses of plus'), text: T('{plus} is "more" in a comparison and "no longer" with {ne}: {il est plus sage} "he is wiser", {il n’est plus sage} "he is no longer wise". Look for the {ne}.') },
  ],
  examples: [
    { text: 'le fils y demeure toujours', gloss: T('The son remains there always.') },
    { text: 'Donne-nous aujourd’hui notre pain quotidien', gloss: T('Give us today our daily bread.') },
    { text: 'Comme il était encore loin', gloss: T('While he was still far away.') },
    { text: 'La charité ne périt jamais', gloss: T('Love never perishes.') },
  ],
  tables: [
    { caption: T('Frequency'), head: [T('Word'), T('Meaning'), T('Example')], rows: [['toujours', T('always'), 'il prie toujours'], ['souvent', T('often'), 'il prie souvent'], ['parfois', T('sometimes'), 'il prie parfois'], ['ne … plus', T('no longer'), 'il ne prie plus'], ['ne … jamais', T('never'), 'il ne prie jamais']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I have lived here for two years" is:'), options: [T('J’habite ici il y a deux ans'), T('J’habite ici encore deux ans'), T('J’habite ici depuis deux ans')], answer: 2, explanation: T('The person still lives there: present + {depuis}. {il y a} speaks of something finished.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Il ne dort ___" ("he never sleeps").'), answer: 'jamais', hint: T('The opposite of {toujours}.'), explanation: T('{ne} comes before the verb and {jamais} after it.') },
    { kind: 'choose', prompt: T('{Il n’est plus ici} means:'), options: [T('he is still here'), T('he was never here'), T('he is no longer here')], answer: 2, explanation: T('With {ne}, {plus} is "no longer": he was, and now he is not.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'hier', b: T('yesterday') }, { a: 'demain', b: T('tomorrow') }, { a: 'maintenant', b: T('now') }, { a: 'souvent', b: T('often') }], answer: [0, 1, 2, 3], explanation: T('The first three say when; {souvent} says how often.') },
  ],
};
