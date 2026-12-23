import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('O sentido das palavras'),
  subtitle: T('luz e trevas, cela e sela'),
  section: T('O sentido e as orações subordinadas'),
  bibleRef: ['LUK.15.12', 'LUK.1.35', 'JHN.1.5'],
  body: C(`A semântica estuda o sentido. As palavras se relacionam pelo que significam e também pelo som.

## Pelo sentido

Sinônimos têm sentido próximo: {alegria}, {júbilo}. Antônimos têm sentido oposto: {luz}, {trevas}. Um nome geral inclui os particulares: {animal} inclui {ovelha}.

## Pelo som e pela escrita

Homônimos têm som igual e sentidos diferentes. {são} pode ser verbo, «santo» ou «sadio». {cela} e {sela} soam igual, mas se escrevem de outro modo. Parônimos são só parecidos: {comprimento} é medida, {cumprimento} é saudação.

## Uma palavra, vários sentidos

Isso é polissemia. {casa} é edifício, mas em {casa de Davi} é família.

## A ambiguidade

Uma frase é ambígua quando aceita duas leituras. Em {Pedro viu o irmão no seu barco}, de quem é o barco? Para resolver, diga {no barco do irmão}.`),
  vocab: [
    V('sinônimo', 'sinônimo', 'palavra de sentido próximo'),
    V('antônimo', 'antônimo', 'palavra de sentido oposto'),
    V('júbilo', 'júbilo', 'grande alegria'),
    V('alegria', 'alegria', 'contentamento'),
    V('fazenda', 'fazenda', 'bens, posses; hoje, propriedade rural'),
    V('virtude', 'virtude', 'poder; hoje, qualidade moral'),
    V('varão', 'varão', 'homem'),
    V('ovelha', 'ovelha', 'fêmea do carneiro'),
    V('cumprimento', 'cumprimento', 'saudação; ato de cumprir'),
  ],
  rules: [
    { n: '1', text: T('Sinônimo aproxima, antônimo opõe.') },
    { n: '2', text: T('Homônimo soa igual; parônimo soa parecido.') },
    { n: '3', text: T('Em texto antigo, confira se o sentido da palavra mudou.') },
  ],
  notes: [
    { label: T('Sentido próprio e figurado'), text: T('O sentido próprio é o básico: {a porta da casa}. O figurado nasce do contexto: {a porta da salvação}. A escola chama o primeiro de denotação e o segundo de conotação.') },
  ],
  examples: [
    { text: 'dá-me a parte da fazenda que me pertence', gloss: T('Aqui «fazenda» são os bens da família, não uma propriedade rural.') },
    { text: 'a virtude do Altíssimo te cobrirá com a sua sombra', gloss: T('«Virtude» tem aqui o sentido antigo de poder.') },
    { text: 'a luz resplandece nas trevas', gloss: T('«Luz» e «trevas» são antônimos.') },
  ],
  tables: [
    { caption: T('Relações entre palavras'), head: [T('Relação'), T('Exemplo')], rows: [[T('sinônimos'), 'alegria, júbilo'], [T('antônimos'), 'luz, trevas'], [T('homônimos'), 'cela, sela'], [T('parônimos'), 'comprimento, cumprimento'], [T('geral e particular'), 'animal, ovelha']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em Lucas 15.12, o filho pede a sua parte da {fazenda}. O que é?'), options: [T('um tecido'), T('o governo da casa'), T('os bens da família')], answer: 2, explanation: T('É o sentido antigo, de posses. Hoje a palavra lembra uma propriedade rural.') },
  exercises: [
    { kind: 'fill', prompt: T('Em João 1.5, o antônimo de {luz} é ___.'), answer: 'trevas', hint: T('Costuma ser usado no plural.'), explanation: T('O versículo opõe as duas palavras: {a luz resplandece nas trevas}.') },
    { kind: 'choose', prompt: T('Qual frase é ambígua?'), options: [T('Ana falou com Rute sobre a filha de Rute.'), T('Ana falou com Rute sobre a colheita do trigo.'), T('Ana falou com Rute sobre a sua filha.')], answer: 2, explanation: T('{sua} pode indicar Ana ou Rute, e a frase não diz qual.') },
    { kind: 'match', prompt: T('Ligue o par à relação.'), pairs: [{ a: 'noite e dia', b: T('antônimos') }, { a: 'alegria e júbilo', b: T('sinônimos') }, { a: 'cela e sela', b: T('homônimos') }, { a: 'cumprimento e comprimento', b: T('parônimos') }], answer: [0, 1, 2, 3], explanation: T('As duas primeiras relações são de sentido; as duas últimas, de som e escrita.') },
  ],
};
