import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('How words are born'),
  subtitle: T('pescador, misericordioso, barquinho, desobedecer'),
  section: T('The noun'),
  bibleRef: ['MAT.4.19', 'MAT.5.7', 'MRK.4.36', 'LUK.15.17'],
  body: C(`A word can produce others with a piece at the end, the suffix, or at the start, the prefix. Knowing a few of them lets you understand new words without a dictionary.

## The doer

{-dor}: {pescar} "to fish", {pescador} "fisherman"; {trabalhar} "to work", {trabalhador} "worker"; {salvar} "to save", {salvador} "saviour". {-eiro}: {carpinteiro} "carpenter", {pedreiro} "bricklayer", from {pedra} "stone".

## The name of the action

{-ção}: {salvar}, {salvação} "salvation"; {criar} "create", {criação} "creation". {-mento}: {mandar} "command", {mandamento} "commandment"; {nascer} "be born", {nascimento} "birth".

## The name of the quality

{-dade}: {bom} "good", {bondade} "goodness"; {santo} "holy", {santidade} "holiness". {-eza}: {triste} "sad", {tristeza}; {pobre} "poor", {pobreza}.

## Adjectives

{-oso} is "full of": {misericordioso} "merciful", {poderoso} "mighty". {-vel} is "-able": {amar}, {amável} "lovable, kind"; {crer}, {crível} "believable".

## Small

{-inho}: {barco} "boat", {barquinho} "little boat"; {filho}, {filhinho} "little son". It shows size and also affection.

## At the start

{des-} and {in-} negate: {desobedecer} "disobey", {injusto} "unjust". {in-} changes with the next letter: {impuro} "impure", {imortal} "immortal", {ilegal}, {irregular}. {re-} repeats or brings back: {reviver} "live again", {renascer} "be reborn".`),
  vocab: [
    V('pescador', 'pescador', 'fisherman'),
    V('trabalhador', 'trabalhador', 'worker'),
    V('salvação', 'salvação', 'salvation'),
    V('misericordioso', 'misericordioso', 'merciful'),
    V('barquinho', 'barco', 'little boat'),
    V('pobreza', 'pobreza', 'poverty'),
    V('santidade', 'santidade', 'holiness'),
    V('desobedecer', 'desobedecer', 'to disobey'),
    V('injusto', 'injusto', 'unjust'),
    V('reviver', 'reviver', 'to live again'),
  ],
  rules: [
    { n: '1', text: T('{-dor} and {-eiro}: the doer.') },
    { n: '2', text: T('{-oso}: full of. {-vel}: that can be.') },
    { n: '3', text: T('{in-} becomes {im-} before {p} and {b}, and {i-} before {l}, {m} and {r}.') },
  ],
  notes: [
    { label: T('Not every re- repeats'), text: T('In {receber} "receive" and {responder} "answer", the opening {re-} does not mean "again" in today\'s Portuguese. Learn the word whole.') },
  ],
  examples: [
    { text: 'eu vos farei pescadores de homens', gloss: T('I will make you fishers of men.') },
    { text: 'bem-aventurados os misericordiosos', gloss: T('Blessed are the merciful.') },
    { text: 'havia também com ele outros barquinhos', gloss: T('There were other little boats with him too.') },
  ],
  tables: [
    { caption: T('Useful suffixes'), head: [T('Suffix'), T('Meaning'), 'Base', T('Result')], rows: [['-dor', T('the doer'), 'semear', 'semeador'], ['-ção', T('action'), 'criar', 'criação'], ['-dade', T('quality'), 'santo', 'santidade'], ['-eza', T('quality'), 'puro', 'pureza'], ['-oso', T('full of'), 'poder', 'poderoso'], ['-inho', T('small, dear'), 'barco', 'barquinho']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is a {semeador}?'), options: [T('the act of sowing'), T('one who sows'), T('a small field')], answer: 1, explanation: T('{-dor} marks the one who does the action of the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the opposite of {justo}: "Isso é ___".'), answer: 'injusto', hint: T('Use a negative prefix.'), explanation: T('Before {j} the prefix stays {in-}.') },
    { kind: 'choose', prompt: T('Which word is well formed?'), options: [T('inpuro'), T('impuro'), T('ipuro')], answer: 1, explanation: T('Before {p}, {in-} is written {im-}.') },
    { kind: 'match', prompt: T('Match the base with the word born from it.'), pairs: [{ a: 'pobre', b: 'pobreza' }, { a: 'salvar', b: 'salvação' }, { a: 'poder', b: 'poderoso' }, { a: 'nascer', b: 'nascimento' }], answer: [0, 1, 2, 3], explanation: T('Two name an action, one names a quality and one is an adjective.') },
  ],
};
