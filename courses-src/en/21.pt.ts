import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Comparar'),
  subtitle: T('greater than, the greatest, as good as'),
  section: T('O advérbio'),
  bibleRef: ['1CO 13:13', 'JHN 14:28', 'PSA 19:10', 'ACT 26:5'],
  body: C(`Para comparar dois, usa-se o comparativo. Para destacar um entre muitos, o superlativo.

## Adjetivos curtos: -er, -est

{old}, {older}, {the oldest} «velho, mais velho, o mais velho». «Do que» é {than}: {he is older than I am}. Se termina em uma vogal + uma consoante, a consoante dobra: {big}, {bigger}. Consoante + {y} vira {i}: {happy}, {happier}, {the happiest}.

## Adjetivos longos: more, most

{beautiful}, {more beautiful}, {the most beautiful}. Advérbios em {-ly} também: {more quickly}. Não se juntam as duas marcas: {more older} está errado.

## Irregulares

{good}, {better}, {the best}; {bad}, {worse}, {the worst}; {far}, {farther} «mais longe»; {much} e {many}, {more}, {the most}; {little}, {less}, {the least}.

## Igual ou menos

{as} + adjetivo + {as} diz que são iguais: {as white as snow} «branco como a neve». {not as} … {as} e {less} … {than} dizem que é menos: {less important than}.

## O superlativo e the

O adjetivo no superlativo costuma levar {the}, mas não depois de possessivo: {my best friend} «meu melhor amigo». O lugar vai com {in}, o grupo com {of}: {the oldest city in the world}, {the greatest of these}.`),
  vocab: [
    V('than', 'than', 'do que'),
    V('greater', 'great', 'maior'),
    V('better', 'good', 'melhor'),
    V('best', 'good', 'o melhor'),
    V('worse', 'bad', 'pior'),
    V('old', 'old', 'velho, antigo'),
    V('big', 'big', 'grande'),
    V('beautiful', 'beautiful', 'bonito, belo'),
    V('less', 'less', 'menos'),
    V('sweet', 'sweet', 'doce'),
    V('snow', 'snow', 'neve'),
  ],
  rules: [
    { n: '1', text: T('Curto: {-er than}, {the} + {-est}. Longo: {more} … {than}, {the most}.') },
    { n: '2', text: T('Uma marca só: {older} ou {more}, não as duas juntas.') },
    { n: '3', text: T('Igualdade: {as} + adjetivo + {as}.') },
  ],
  notes: [
    { label: T('Dois ou mais de dois'), text: T('Em 1 Coríntios 13:13 há três coisas, por isso {the greatest of these}. Em João 14:28 há dois, por isso {greater than}. No inglês antigo apareciam marcas duplas, como {most straitest} em Atos 26:5; hoje isso é erro.') },
  ],
  examples: [
    { text: 'but the greatest of these is charity', gloss: T('Mas o maior destes é o amor.') },
    { text: 'for my Father is greater than I', gloss: T('Pois meu Pai é maior do que eu.') },
    { text: 'sweeter also than honey and the honeycomb', gloss: T('Mais doces também do que o mel e o favo.') },
    { text: 'This road is not as long as that one.', gloss: T('Esta estrada não é tão longa quanto aquela.') },
  ],
  tables: [
    { caption: T('Comparativo e superlativo'), head: [T('Adjetivo'), T('Comparativo'), T('Superlativo')], rows: [['old', 'older', 'the oldest'], ['big', 'bigger', 'the biggest'], ['happy', 'happier', 'the happiest'], ['beautiful', 'more beautiful', 'the most beautiful'], ['good', 'better', 'the best'], ['bad', 'worse', 'the worst']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('This house is older than that one.'), T('This house is more older than that one.'), T('This house is older that that one.')], answer: 0, explanation: T('Basta {-er}, e a comparação continua com {than}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {good}: «Your idea is ___ than mine» («Sua ideia é melhor do que a minha»).'), answer: 'better', hint: T('É irregular e não usa {more}.'), explanation: T('O comparativo de {good} é {better}.') },
    { kind: 'choose', prompt: T('{He is as old as John} quer dizer que ele e John:'), options: [T('têm a mesma idade'), T('têm idades diferentes'), T('são os mais velhos de todos')], answer: 0, explanation: T('{as} … {as} marca igualdade.') },
    { kind: 'match', prompt: T('Ligue o adjetivo ao superlativo.'), pairs: [{ a: 'good', b: 'the best' }, { a: 'bad', b: 'the worst' }, { a: 'little', b: 'the least' }, { a: 'much', b: 'the most' }], answer: [0, 1, 2, 3], explanation: T('Os quatro são irregulares e trocam de raiz ou de forma.') },
  ],
};
