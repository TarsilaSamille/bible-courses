import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O perfeito'),
  subtitle: T('amavi, feci, dixi, scripsi'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['GEN.1.1', 'JHN.19.22', 'JHN.1.14'],
  body: C(`O perfeito conta o que aconteceu e se completou. Ele cobre «amei» e também «já amei».

## Os finais

Em conjunto, marcam este tempo e servem às quatro conjugações: {-i}, {-isti}, {-it}, {-imus}, {-istis}, {-erunt}. Assim: {amavi} «amei», {amavisti} «amaste», {amaverunt} «amaram».

## A base

A base do perfeito não se adivinha sempre pelo presente. A primeira conjugação costuma ter {-av-}: {amo}, {amavi}. A quarta, {-iv-}: {audio}, {audivi}. Muitos da segunda têm {-u-}: {habeo}, {habui}. Os outros se aprendem um a um: {facio}, {feci}; {dico}, {dixi}; {mitto}, {misi}; {video}, {vidi}; {do}, {dedi}.

## As partes do verbo

Por isso o dicionário dá quatro formas: {amo, amare, amavi, amatum}. A terceira é o perfeito.

## Dois tempos vizinhos

Com a mesma base se formam o mais-que-perfeito, em {-eram}: {amaveram} «eu tinha amado», e o futuro perfeito, em {-ero}: {amavero} «terei amado».`),
  vocab: [
    V('creo', 'creo', 'criar (perf. creavi)'),
    V('do', 'do', 'dar (perf. dedi)'),
    V('video', 'video', 'ver (perf. vidi)'),
    V('scribo', 'scribo', 'escrever (perf. scripsi)'),
    V('habito', 'habito', 'habitar (perf. habitavi)'),
    V('diligo', 'diligo', 'amar (perf. dilexi)'),
    V('misi', 'mitto', 'enviei'),
    V('fui', 'sum', 'fui, estive'),
    V('feci', 'facio', 'fiz'),
    V('dixi', 'dico', 'disse'),
  ],
  rules: [
    { n: '1', text: T('Finais do perfeito: {-i}, {-isti}, {-it}, {-imus}, {-istis}, {-erunt}.') },
    { n: '2', text: T('A terceira parte do verbo no dicionário é o perfeito.') },
    { n: '3', text: T('Mesma base: {-eram} «tinha», {-ero} «terei».') },
  ],
  notes: [
    { label: T('Perfeito e imperfeito lado a lado'), text: T('{vocavit} «chamou» conta um ato. {vocabat} «chamava» mostra um hábito ou um ato em andamento. Repare no {v} e no {b}.') },
  ],
  examples: [
    { text: 'In principio creavit Deus', gloss: T('No princípio Deus criou.') },
    { text: 'Quod scripsi, scripsi.', gloss: T('O que escrevi, escrevi.') },
    { text: 'et habitavit in nobis: et vidimus gloriam ejus', gloss: T('E habitou entre nós, e vimos a sua glória.') },
  ],
  tables: [
    { caption: T('O perfeito'), head: [T('Pessoa'), 'amo', 'facio', 'dico', 'sum'], rows: [[T('eu'), 'amavi', 'feci', 'dixi', 'fui'], [T('tu'), 'amavisti', 'fecisti', 'dixisti', 'fuisti'], [T('ele, ela'), 'amavit', 'fecit', 'dixit', 'fuit'], [T('nós'), 'amavimus', 'fecimus', 'diximus', 'fuimus'], [T('vós, vocês'), 'amavistis', 'fecistis', 'dixistis', 'fuistis'], [T('eles, elas'), 'amaverunt', 'fecerunt', 'dixerunt', 'fuerunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('{viderat} é:'), options: [T('viu'), T('tinha visto'), T('terá visto')], answer: 1, explanation: T('Base do perfeito {vid-} com {-erat} forma o mais-que-perfeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Deus hominem ___» («Deus fez o homem»; use {facio}).'), answer: 'fecit', hint: T('Perfeito, terceira pessoa do singular; a vogal da base muda.'), explanation: T('O perfeito de {facio} tem a base {fec-}, e «ele» termina em {-it}.') },
    { kind: 'choose', prompt: T('«Disseste» é:'), options: [T('dixistis'), T('dixisti'), T('dixit')], answer: 1, explanation: T('{-isti} é «tu», e {-istis} é «vós».') },
    { kind: 'match', prompt: T('Ligue o presente ao perfeito.'), pairs: [{ a: 'mitto', b: 'misi' }, { a: 'do', b: 'dedi' }, { a: 'sum', b: 'fui' }, { a: 'scribo', b: 'scripsi' }], answer: [0, 1, 2, 3], explanation: T('Estes perfeitos não seguem o modelo {amavi} e se aprendem um a um.') },
  ],
};
