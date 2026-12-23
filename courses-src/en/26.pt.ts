import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Verbos que se separam'),
  subtitle: T('turn off the light, turn it off'),
  section: T('O verbo'),
  bibleRef: ['JHN.11.39', 'JHN.2.19', 'JHN.10.18'],
  body: C(`Alguns pares de verbo + partícula deixam o objeto entrar no meio. Outros não.

## Os separáveis

Se o objeto é um nome, há duas ordens: {turn off the light} ou {turn the light off} «apagar a luz».

Se o objeto é um pronome, ele vai no meio: {turn it off} «apague-a». A ordem {turn off it} está errada.

São assim {put on}, {take off}, {pick up}, {take away} «levar embora», {give back} «devolver», {throw away} «jogar fora», {write down} «anotar».

## Os que não se separam

Em {look for}, {look after} e {get into}, a segunda palavra é preposição e o objeto vem depois dela, mesmo sendo pronome: {look after them} «cuide deles», {look for it}.

## Sem objeto

{get up}, {go on} e {sit down} não têm objeto: {he sat down} «ele se sentou».

## Três palavras

{look forward to} «aguardar com alegria», {put up with} «suportar», {get along with} «dar-se bem com». O objeto vai no fim: {we put up with it}. Em {look forward to}, o verbo seguinte vai em {-ing}: {I look forward to seeing you}.`),
  vocab: [
    V('turn off', 'turn off', 'apagar, desligar'),
    V('turn on', 'turn on', 'acender, ligar'),
    V('take away', 'take away', 'levar embora, tirar'),
    V('pick up', 'pick up', 'apanhar'),
    V('give back', 'give back', 'devolver'),
    V('throw away', 'throw away', 'jogar fora'),
    V('write down', 'write down', 'anotar'),
    V('raise up', 'raise up', 'levantar, erguer'),
    V('look forward to', 'look forward to', 'aguardar com alegria'),
    V('stone', 'stone', 'pedra'),
  ],
  rules: [
    { n: '1', text: T('Nome: antes ou depois da partícula. Pronome: no meio.') },
    { n: '2', text: T('{look for} e {look after} não se separam: {look after them}.') },
    { n: '3', text: T('Três palavras: o objeto vai no fim.') },
  ],
  notes: [
    { label: T('Na KJV também'), text: T('Em João 2:19 lemos {I will raise it up}: o pronome {it} está no meio, como hoje. Em João 11:39, {Take ye away the stone}, o nome vem depois da partícula, e {ye} é o sujeito da ordem.') },
  ],
  examples: [
    { text: 'Take ye away the stone', gloss: T('Tirai a pedra.') },
    { text: 'Destroy this temple, and in three days I will raise it up', gloss: T('Destruí este templo, e em três dias eu o levantarei.') },
    { text: 'but I lay it down of myself', gloss: T('Mas eu a dou por mim mesmo.') },
    { text: 'Your coat is on the floor; pick it up.', gloss: T('Seu casaco está no chão; apanhe-o.') },
  ],
  tables: [
    { caption: T('Onde fica o objeto'), head: [T('Tipo'), T('Com nome'), T('Com pronome')], rows: [[T('separável'), 'turn off the light, turn the light off', 'turn it off'], [T('não separável'), 'look after the children', 'look after them'], [T('três palavras'), 'put up with the noise', 'put up with it']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Apague-a» (a luz) é:'), options: [T('Turn off it.'), T('Turn off the it.'), T('Turn it off.')], answer: 2, explanation: T('O pronome fica entre o verbo e a partícula.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Take your coat ___» («Tire o casaco»; contrário de {put on}).'), answer: 'off', hint: T('A partícula que indica retirar.'), explanation: T('{take off} é separável, e o nome {coat} pode ir no meio.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('She looks them after.'), T('She looks after to them.'), T('She looks after them.')], answer: 2, explanation: T('Em {look after} o objeto vem depois da preposição.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'give back', b: T('devolver') }, { a: 'write down', b: T('anotar') }, { a: 'throw away', b: T('jogar fora') }, { a: 'put up with', b: T('suportar') }], answer: [0, 1, 2, 3], explanation: T('O sentido vem do conjunto, não de cada palavra.') },
  ],
};
