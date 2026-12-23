import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Os números'),
  subtitle: T('dois, duas, doze, duzentos, primeiro'),
  section: T('O artigo e o número'),
  bibleRef: ['LUK.15.4', 'JHN.21.11', 'MRK.6.44', 'GEN.1.5'],
  body: C(`Os números que contam são cardinais; os que põem em ordem são ordinais.

## Os que têm feminino

{um}, {uma}; {dois}, {duas}; e as centenas de duzentos a novecentos: {duzentos}, {duzentas}. {dois filhos}, {duas ovelhas}. De {três} a {cem} e em {mil}, a forma é uma só, salvo quando acaba em {um} ou {dois}: {vinte e duas casas}.

## cem e cento

{cem} é o número redondo: {cem ovelhas}. Com algo a mais, {cento e}: {cento e um}.

## O e que liga

Põe-se {e} entre centena, dezena e unidade: {cento e cinquenta e três}. O português repete o {e}.

## mil e milhão

{mil} não muda: {cinco mil homens}. {milhão} é nome, tem plural e pede {de}: {dois milhões de pessoas}.

## Os ordinais

{primeiro}, {segundo}, {terceiro}, {quarto}, {quinto}, {sexto}, {sétimo}, {oitavo}, {nono}, {décimo}. Combinam com o nome: {terceira vez}. Costumam vir antes; em Gênesis vêm depois, {o dia primeiro}.

## Grupos

{uma dúzia} são doze. {ambos} é «os dois»: {ambos vieram}.`),
  vocab: [
    V('dois', 'dois', '2'),
    V('cinco', 'cinco', '5'),
    V('doze', 'doze', '12'),
    V('cem', 'cem', '100'),
    V('mil', 'mil', '1.000'),
    V('milhão', 'milhão', 'mil vezes mil'),
    V('primeiro', 'primeiro', 'que vem antes de todos'),
    V('terceira', 'terceiro', 'que vem depois da segunda'),
    V('dúzia', 'dúzia', 'grupo de doze'),
    V('ambos', 'ambos', 'os dois'),
    V('vez', 'vez', 'ocasião'),
  ],
  rules: [
    { n: '1', text: T('{dois}, {duas} e {duzentos}, {duzentas} combinam com o nome.') },
    { n: '2', text: T('{e} entre centena, dezena e unidade.') },
    { n: '3', text: T('{milhão} pede {de} antes do nome; {mil} não pede.') },
  ],
  notes: [
    { label: T('Dezesseis e bilhão'), text: T('No Brasil escreve-se {dezesseis}, {dezessete}, {dezenove}; em Portugal, {dezasseis}, {dezassete}, {dezanove}. {bilhão} no Brasil são mil milhões.') },
  ],
  examples: [
    { text: 'tendo cem ovelhas e perdendo uma delas', gloss: T('Se tem 100 ovelhas e perde 1.') },
    { text: 'cento e cinquenta e três grandes peixes', gloss: T('153 peixes grandes.') },
    { text: 'eram quase cinco mil homens', gloss: T('Perto de 5.000 homens.') },
    { text: 'E foi a tarde e a manhã: o dia primeiro.', gloss: T('Houve tarde e manhã, o primeiro dia.') },
  ],
  tables: [
    { caption: T('Números úteis'), head: [T('Número'), 'Cardinal', 'Ordinal'], rows: [['1', 'um, uma', 'primeiro'], ['2', 'dois, duas', 'segundo'], ['3', 'três', 'terceiro'], ['7', 'sete', 'sétimo'], ['10', 'dez', 'décimo'], ['12', 'doze', 'décimo segundo'], ['40', 'quarenta', 'quadragésimo'], ['100', 'cem', 'centésimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('«200 ovelhas» se lê:'), options: [T('duzentas ovelhas'), T('duzentos ovelhas'), T('dois cem ovelhas')], answer: 0, explanation: T('As centenas combinam com o nome, e {ovelhas} é feminino.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o número 2: «___ mulheres vieram».'), answer: 'duas', hint: T('{mulheres} é feminino.'), explanation: T('O número 2 tem feminino em português: {dois homens}, {duas mulheres}.') },
    { kind: 'choose', prompt: T('Qual está certo?'), options: [T('três milhões de homens'), T('três milhões homens'), T('três milhão de homens')], answer: 0, explanation: T('{milhão} é nome: vai ao plural e pede {de}.') },
    { kind: 'match', prompt: T('Ligue o cardinal ao ordinal.'), pairs: [{ a: 'três', b: 'terceiro' }, { a: 'cinco', b: 'quinto' }, { a: 'sete', b: 'sétimo' }, { a: 'nove', b: 'nono' }], answer: [0, 1, 2, 3], explanation: T('Os ordinais até dez são palavras próprias e se decoram.') },
  ],
};
