import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Números e quantidades'),
  subtitle: T('two thousand, the third day, all of them'),
  section: T('Conjunções e números'),
  bibleRef: ['MAT.18.22', 'JHN.6.9', 'GEN.1.5'],
  body: C(`Os números respondem «quantos» e «em que ordem». Outras palavras falam do grupo todo ou de uma parte dele.

## Contar

{one}, {two}, {three} … {twelve}. De 13 a 19, {-teen}: {thirteen}. As dezenas, {-ty}: {thirty}. A força ajuda a distinguir: thirTEEN, THIRty. De 21 a 99 vai hífen: {twenty-one}.

{hundred} «cem» e {thousand} «mil» ficam no singular depois de número: {two thousand people} «duas mil pessoas». Sem número exato, ganham {-s} e {of}: {thousands of people} «milhares de pessoas».

## A ordem

{first}, {second}, {third}; depois, em geral, {-th}: {fourth}, {sixth}. Fica {fifth} para {five} e {twelfth} para {twelve}. O dia do mês usa o ordinal: {on May 3rd}.

## Vezes

{once} «uma vez», {twice} «duas vezes»; depois, {three times}.

## Partes de um grupo

{both} «ambos» é para dois e pede plural: {both are here}. {each} e {every} «cada» pedem singular: {every day is new}.

Com {all of}, {some of} e {none of}, o verbo olha para o nome que vem depois: {all of the water is good}, {all of the men are here}. Com {none of} + plural aceitam-se o singular, mais formal, e o plural: {none of them is here}, {none of them are here}.`),
  vocab: [
    V('hundred', 'hundred', 'cem, cento'),
    V('thousand', 'thousand', 'mil'),
    V('second', 'second', 'segundo'),
    V('third', 'third', 'terceiro'),
    V('once', 'once', 'uma vez'),
    V('twice', 'twice', 'duas vezes'),
    V('both', 'both', 'ambos'),
    V('each', 'each', 'cada (um)'),
    V('every', 'every', 'cada, todo'),
    V('none', 'none', 'nenhum'),
    V('half', 'half', 'metade'),
  ],
  rules: [
    { n: '1', text: T('{two hundred}, {two thousand}, sem {-s}; {hundreds of}, {thousands of}, com {-s}.') },
    { n: '2', text: T('{each} e {every} + singular; {both} + plural.') },
    { n: '3', text: T('Com {all of} e {some of}, o verbo concorda com o nome que segue.') },
  ],
  notes: [
    { label: T('Números na KJV'), text: T('{twain} é «dois», {thrice} é «três vezes», {ninety and nine} é {ninety-nine}. Em {seventy times seven} «setenta vezes sete», {times} já está no plural.') },
  ],
  examples: [
    { text: 'I say not unto thee, Until seven times: but, Until seventy times seven', gloss: T('Não te digo até sete vezes, mas até setenta vezes sete.') },
    { text: 'There is a lad here, which hath five barley loaves, and two small fishes', gloss: T('Está aqui um rapaz que tem cinco pães de cevada e dois peixinhos.') },
    { text: 'And the evening and the morning were the first day', gloss: T('E a tarde e a manhã foram o primeiro dia.') },
    { text: 'Every house has a door.', gloss: T('Toda casa tem uma porta.') },
  ],
  tables: [
    { caption: T('Cardinais e ordinais'), head: [T('Número'), T('Contar'), T('Ordem')], rows: [['1', 'one', 'first'], ['2', 'two', 'second'], ['3', 'three', 'third'], ['5', 'five', 'fifth'], ['12', 'twelve', 'twelfth'], ['20', 'twenty', 'twentieth']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz 2.000 pessoas?'), options: [T('two thousands people'), T('two thousands of people'), T('two thousand people')], answer: 2, explanation: T('Depois de número exato, {thousand} fica no singular e sem {of}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o ordinal de {three}: «the ___ day» («o terceiro dia»).'), answer: 'third', hint: T('É irregular: não basta juntar -th.'), explanation: T('Os três primeiros são próprios: {first}, {second}, {third}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('All of the water are good.'), T('All of the men is good.'), T('All of the water is good.')], answer: 2, explanation: T('O verbo concorda com o nome: {water} pede singular, {men} pede plural.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'once', b: T('uma vez') }, { a: 'twice', b: T('duas vezes') }, { a: 'both', b: T('os dois') }, { a: 'half', b: T('metade') }], answer: [0, 1, 2, 3], explanation: T('{twice} conta vezes, e {both} fala de duas pessoas ou coisas juntas.') },
  ],
};
