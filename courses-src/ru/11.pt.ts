import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Pronomes pessoais e possessivos'),
  subtitle: T('я, меня, мне; мой, его, свой'),
  section: T('Pronomes e numerais'),
  bibleRef: ['JHN.1.11', 'JHN.10.27', 'JHN.14.27'],
  body: C(`Os pronomes pessoais também têm casos, como «eu, me, mim» em português.

## Eu, tu, ele

O genitivo e o acusativo são iguais: {меня} «me, de mim», {тебя} «te», {его} «o», {её} «a», {нас}, {вас}, {их} «os, as». O dativo é {мне}, {тебе}, {ему}, {ей}, {нам}, {вам}, {им}: {я даю вам} «eu vos dou».

{вы} serve para várias pessoas e também para uma só, com respeito.

## O {н} depois de preposição

{он}, {она}, {оно} e {они} ganham {н-} depois de preposição: {его}, mas {у него} «junto dele»; {им}, mas {с ним} «com ele».

## Meu, teu, dele

{мой}, {твой}, {наш}, {ваш} mudam com o nome: {мой дом}, {моя вера}, {наше слово}. Já {его} «dele», {её} «dela» e {их} «deles» ficam iguais: {его дом}, {его вера}.

## {свой}

{свой} indica que a coisa é do próprio sujeito. {Он любит своего брата}: o irmão é dele mesmo. {Он любит его брата}: o irmão é de outro homem. Em português «seu irmão» deixa a dúvida; o russo a resolve.`),
  vocab: [
    V('ты', 'ты', 'tu'),
    V('мы', 'мы', 'nós'),
    V('вы', 'вы', 'vós, vocês; o senhor'),
    V('они', 'они', 'eles, elas'),
    V('мой', 'мой', 'meu'),
    V('наш', 'наш', 'nosso'),
    V('свой', 'свой', 'o próprio (do sujeito)'),
    V('давать', 'давать', 'dar'),
    V('крест', 'крест', 'cruz'),
    V('принять', 'принять', 'receber, aceitar'),
  ],
  rules: [
    { n: '1', text: T('Genitivo e acusativo são iguais: {меня}, {тебя}, {его}, {её}, {нас}, {вас}, {их}.') },
    { n: '2', text: T('Depois de preposição, a terceira pessoa ganha {н-}: {у него}, {к ней}, {с ними}.') },
    { n: '3', text: T('{его}, {её}, {их} possessivos não mudam nem ganham {н-}: {у его брата}.') },
  ],
  notes: [
    { label: T('Maiúsculas de respeito'), text: T('A Bíblia Sinodal escreve com maiúscula os pronomes que se referem a Deus e a Jesus: {Он}, {Его}, {Мой}. Isso ajuda a saber de quem se fala.') },
  ],
  examples: [
    { text: 'мир Мой даю вам', translit: 'mir Moy dayu vam', gloss: T('A minha paz vos dou.') },
    { text: 'Я знаю их; и они идут за Мною', translit: 'Ya znayu ikh; i oni idut za Mnoyu', gloss: T('Eu as conheço, e elas me seguem.') },
    { text: 'Пришел к своим, и свои Его не приняли', translit: 'Prishel k svoim, i svoi Yego ne prinyali', gloss: T('Veio para os seus, e os seus não o receberam.') },
  ],
  tables: [
    { caption: T('Os pronomes pessoais'), head: [T('Nominativo'), T('Genitivo e acusativo'), T('Dativo'), 'Instrumental', T('Prepositivo')], rows: [['я', 'меня', 'мне', 'мной', 'обо мне'], ['ты', 'тебя', 'тебе', 'тобой', 'о тебе'], ['он, оно', 'его', 'ему', 'им', 'о нём'], ['она', 'её', 'ей', 'ей', 'о ней'], ['мы', 'нас', 'нам', 'нами', 'о нас'], ['вы', 'вас', 'вам', 'вами', 'о вас'], ['они', 'их', 'им', 'ими', 'о них']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele ama o seu próprio irmão»:'), options: [T('Он любит его брата.'), T('Он любит свой брат.'), T('Он любит своего брата.')], answer: 2, explanation: T('{свой} aponta para o sujeito, e o acusativo de uma pessoa é igual ao genitivo: {своего брата}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {мы} no dativo: «Он даёт ___ хлеб» («Ele nos dá pão»).'), answer: 'нам', hint: T('Rima com o dativo de {вы}.'), explanation: T('O dativo de {мы} é {нам}, como {вам} é o de {вы}.') },
    { kind: 'choose', prompt: T('«Junto dele» é:'), options: [T('у его'), T('у ему'), T('у него')], answer: 2, explanation: T('Depois de preposição, o pronome {его} ganha {н-}.') },
    { kind: 'match', prompt: T('Ligue o pronome ao dativo.'), pairs: [{ a: 'я', b: 'мне' }, { a: 'ты', b: 'тебе' }, { a: 'он', b: 'ему' }, { a: 'они', b: 'им' }], answer: [0, 1, 2, 3], explanation: T('O dativo responde a {кому?} «a quem?».') },
  ],
};
