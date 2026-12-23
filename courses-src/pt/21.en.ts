import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Numbers'),
  subtitle: T('dois, duas, doze, duzentos, primeiro'),
  section: T('Article and number'),
  bibleRef: ['LUK.15.4', 'JHN.21.11', 'MRK.6.44', 'GEN.1.5'],
  body: C(`Numbers that count are cardinals; numbers that put in order are ordinals.

## Those with a feminine

{um}, {uma} "one"; {dois}, {duas} "two"; and the hundreds from two hundred to nine hundred: {duzentos}, {duzentas}. {dois filhos} "two sons", {duas ovelhas} "two sheep". From {três} to {cem} and in {mil} there is one form, except when it ends in {um} or {dois}: {vinte e duas casas} "twenty-two houses".

## cem and cento

{cem} is the round number: {cem ovelhas} "a hundred sheep". With something more, {cento e}: {cento e um} "a hundred and one".

## The linking e

Put {e} "and" between hundreds, tens and units: {cento e cinquenta e três} "a hundred and fifty-three". Portuguese repeats the {e}.

## mil and milhão

{mil} "thousand" does not change: {cinco mil homens} "five thousand men". {milhão} "million" is a noun, has a plural and takes {de}: {dois milhões de pessoas} "two million people".

## The ordinals

{primeiro}, {segundo}, {terceiro}, {quarto}, {quinto}, {sexto}, {sétimo}, {oitavo}, {nono}, {décimo}: "first" to "tenth". They agree with the noun: {terceira vez} "third time". They usually come before it; in Genesis they come after, {o dia primeiro} "the first day".

## Groups

{uma dúzia} is a dozen. {ambos} is "both": {ambos vieram} "both came".`),
  vocab: [
    V('dois', 'dois', 'two'),
    V('cinco', 'cinco', 'five'),
    V('doze', 'doze', 'twelve'),
    V('cem', 'cem', 'a hundred'),
    V('mil', 'mil', 'thousand'),
    V('milhão', 'milhão', 'million'),
    V('primeiro', 'primeiro', 'first'),
    V('terceira', 'terceiro', 'third (feminine)'),
    V('dúzia', 'dúzia', 'dozen'),
    V('ambos', 'ambos', 'both'),
    V('vez', 'vez', 'time, occasion'),
  ],
  rules: [
    { n: '1', text: T('{dois}, {duas} and {duzentos}, {duzentas} agree with the noun.') },
    { n: '2', text: T('{e} between hundreds, tens and units.') },
    { n: '3', text: T('{milhão} takes {de} before the noun; {mil} does not.') },
  ],
  notes: [
    { label: T('Dezesseis and bilhão'), text: T('Brazil writes {dezesseis} "16", {dezessete} "17", {dezenove} "19"; Portugal writes {dezasseis}, {dezassete}, {dezanove}. {bilhão} in Brazil is a thousand million.') },
  ],
  examples: [
    { text: 'tendo cem ovelhas e perdendo uma delas', gloss: T('Having a hundred sheep and losing one of them.') },
    { text: 'cento e cinquenta e três grandes peixes', gloss: T('A hundred and fifty-three large fish.') },
    { text: 'eram quase cinco mil homens', gloss: T('They were almost five thousand men.') },
    { text: 'E foi a tarde e a manhã: o dia primeiro.', gloss: T('And there was evening and morning: the first day.') },
  ],
  tables: [
    { caption: T('Useful numbers'), head: [T('Number'), 'Cardinal', 'Ordinal'], rows: [['1', 'um, uma', 'primeiro'], ['2', 'dois, duas', 'segundo'], ['3', 'três', 'terceiro'], ['7', 'sete', 'sétimo'], ['10', 'dez', 'décimo'], ['12', 'doze', 'décimo segundo'], ['40', 'quarenta', 'quadragésimo'], ['100', 'cem', 'centésimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('"200 sheep" is read:'), options: [T('duzentas ovelhas'), T('duzentos ovelhas'), T('dois cem ovelhas')], answer: 0, explanation: T('The hundreds agree with the noun, and {ovelhas} is feminine.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the number 2: "___ mulheres vieram".'), answer: 'duas', hint: T('{mulheres} is feminine.'), explanation: T('The number 2 has a feminine in Portuguese: {dois homens}, {duas mulheres}.') },
    { kind: 'choose', prompt: T('Which one is right?'), options: [T('três milhões de homens'), T('três milhões homens'), T('três milhão de homens')], answer: 0, explanation: T('{milhão} is a noun: it goes to the plural and takes {de}.') },
    { kind: 'match', prompt: T('Match the cardinal with the ordinal.'), pairs: [{ a: 'três', b: 'terceiro' }, { a: 'cinco', b: 'quinto' }, { a: 'sete', b: 'sétimo' }, { a: 'nove', b: 'nono' }], answer: [0, 1, 2, 3], explanation: T('The ordinals up to ten are words of their own and are memorized.') },
  ],
};
