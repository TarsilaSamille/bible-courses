import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Nomes contáveis e não contáveis'),
  subtitle: T('a loaf, much bread, some advice'),
  section: T('O nome e o artigo'),
  bibleRef: ['MRK.8.5', 'JHN.15.5', 'JAS.1.5'],
  body: C(`Alguns nomes se contam: {one loaf} «um pão», {two loaves} «dois pães». Outros são vistos como massa: {bread} «pão», {water} «água». Esses não têm plural nem levam {a}.

## Os que surpreendem

Em inglês não se contam {advice} «conselho», {information} «informação», {news} «notícia» e {furniture} «mobília». O verbo fica no singular: {the news is good} «as notícias são boas».

Para contar, usa-se {a piece of}: {a piece of advice} «um conselho», {two pieces of advice}.

## Muito e pouco

{many} vai com o que se conta: {many people} «muitas pessoas». {much} vai com o que não se conta: {much water}. Na conversa, {much} aparece mais em perguntas e negações; na afirmação se prefere {a lot of}, que serve para os dois.

«Pouco» é {few} com contáveis e {little} com não contáveis. Com {a}, o sentido é positivo: {a few friends} «alguns amigos», {a little time} «um pouco de tempo».

## some e any

{some} «algum, um pouco de» é comum na afirmação e ao oferecer: {I have some bread}. {any} é comum na pergunta e na negação: {Do you have any bread?}, {I do not have any books} «não tenho nenhum livro».`),
  vocab: [
    V('bread', 'bread', 'pão'),
    V('loaf', 'loaf', 'pão inteiro'),
    V('water', 'water', 'água'),
    V('advice', 'advice', 'conselho'),
    V('information', 'information', 'informação'),
    V('news', 'news', 'notícia'),
    V('furniture', 'furniture', 'mobília'),
    V('fruit', 'fruit', 'fruto, fruta'),
    V('wisdom', 'wisdom', 'sabedoria'),
    V('people', 'people', 'pessoas, povo'),
  ],
  rules: [
    { n: '1', text: T('Não contável: sem {a}, sem plural, verbo no singular.') },
    { n: '2', text: T('{many} e {few} com contáveis; {much} e {little} com não contáveis.') },
    { n: '3', text: T('Pergunta e negação: em geral {any}. Afirmação e oferta: em geral {some}.') },
  ],
  notes: [
    { label: T('people é plural'), text: T('{people} «pessoas» pede verbo no plural: {the people are here}. No singular se diz {one person} «uma pessoa».') },
  ],
  examples: [
    { text: 'How many loaves have ye?', gloss: T('Quantos pães tendes?') },
    { text: 'the same bringeth forth much fruit', gloss: T('Esse dá muito fruto.') },
    { text: 'If any of you lack wisdom, let him ask of God', gloss: T('Se algum de vós tem falta de sabedoria, peça a Deus.') },
    { text: 'She gave me some good advice.', gloss: T('Ela me deu bons conselhos.') },
  ],
  tables: [
    { caption: T('Quantidades'), head: [T('Sentido'), T('Contável'), T('Não contável')], rows: [[T('muito'), 'many books', 'much water'], [T('muito (comum)'), 'a lot of books', 'a lot of water'], [T('alguns, um pouco'), 'a few books', 'a little water'], [T('quase nenhum'), 'few books', 'little water']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('I need an information.'), T('I need some informations.'), T('I need some information.')], answer: 2, explanation: T('{information} não se conta: sem {an} e sem plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «How ___ people came?» («Quantas pessoas vieram?»).'), answer: 'many', hint: T('{people} se conta.'), explanation: T('Com nome contável no plural, a pergunta é {how many}.') },
    { kind: 'choose', prompt: T('{I have a few friends} diz que a pessoa:'), options: [T('não tem amigos'), T('tem muitíssimos amigos'), T('tem alguns amigos')], answer: 2, explanation: T('{a few} é positivo: «alguns». Sem {a}, {few} seria «quase nenhum».') },
    { kind: 'match', prompt: T('Ligue o começo ao nome que combina.'), pairs: [{ a: 'a', b: 'letter' }, { a: 'many', b: 'letters' }, { a: 'much', b: 'water' }, { a: 'an', b: 'angel' }], answer: [0, 1, 2, 3], explanation: T('{a} e {an} pedem singular contável, {many} pede plural, e {much} pede nome não contável.') },
  ],
};
