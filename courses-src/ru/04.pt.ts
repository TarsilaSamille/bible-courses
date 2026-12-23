import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('O acento da palavra'),
  subtitle: T('мука́ и му́ка, слова́ и сло́ва'),
  section: T('A escrita e os sons'),
  bibleRef: ['MAT.24.35', 'PSA.22.3'],
  body: C(`O acento russo é a sílaba dita com mais força. Ele pode cair em qualquer sílaba, e os livros comuns não o marcam. Aqui o sinal ´ aparece só para mostrar onde ele está.

## O acento distingue palavras

{за́мок} (zámok) é «castelo»; {замо́к} (zamók) é «cadeado». {му́ка} (múka) é «tormento»; {мука́} (muká) é «farinha». {уже́} (uzhé) é «já»; {у́же} (úzhe) é «mais estreito». Na leitura, é a frase que resolve.

## O acento anda

Quando a palavra muda de forma, o acento pode mudar de lugar: {рука́} (ruká) «mão», {ру́ки} (rúki) «mãos»; {душа́} (dushá) «alma», {ду́шу} (dúshu) como objeto da frase. Com {слово} (slovo) a diferença é só essa: {сло́ва} (slóva) «da palavra», {слова́} (slová) «palavras».

## A letra {ё}

{Ё} leva quase sempre o acento. Muitos livros, e também a Bíblia Sinodal, a tradução russa clássica, imprimem {е} no lugar de {ё}: {ее} é {её} (yeyo) «dela», {еще} é {ещё} (yeshchyo) «ainda», {моё} (moyo) aparece como {мое} «meu».

Ao aprender uma palavra nova, ouça e guarde o acento junto com ela.`),
  vocab: [
    V('замок', 'замок', 'castelo; cadeado'),
    V('мука', 'мука', 'farinha; tormento'),
    V('уже', 'уже', 'já'),
    V('ещё', 'ещё', 'ainda'),
    V('её', 'её', 'dela'),
    V('небо', 'небо', 'céu'),
    V('нога', 'нога', 'pé, perna'),
    V('голова', 'голова', 'cabeça'),
    V('сердце', 'сердце', 'coração'),
    V('и', 'и', 'e'),
  ],
  rules: [
    { n: '1', text: T('O acento pode cair em qualquer sílaba e os livros comuns não o marcam.') },
    { n: '2', text: T('Ele pode mudar de lugar de uma forma para outra: {рука́}, {ру́ки}.') },
    { n: '3', text: T('Onde o livro imprime {е}, a palavra pode ter {ё}: {ее} é {её}.') },
  ],
  notes: [
    { label: T('Acento e vogal fraca'), text: T('O acento decide quais vogais soam claras. Em {во́ды} «águas» o {о} é claro; em {вода́} «água» soa como um a fraco.') },
  ],
  examples: [
    { text: 'слова Мои не прейдут', translit: 'slova Moi ne preydut', gloss: T('As minhas palavras não passarão.') },
    { text: 'подкрепляет душу мою', translit: 'podkreplyayet dushu moyu', gloss: T('Fortalece a minha alma.') },
    { text: 'Она уже там.', translit: 'Ona uzhe tam.', gloss: T('Ela já está lá.') },
  ],
  tables: [
    { caption: T('O acento que anda'), head: ['Singular', 'Plural', T('Sentido')], rows: [['рука́', 'ру́ки', T('mão')], ['нога́', 'но́ги', T('pé')], ['голова́', 'го́ловы', T('cabeça')], ['сло́во', 'слова́', T('palavra')], ['мо́ре', 'моря́', T('mar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que significa {замо́к}, com acento no {о}?'), options: [T('castelo'), T('cadeado'), T('canto')], answer: 1, explanation: T('«Castelo» é {за́мок}, com acento na primeira sílaba.') },
  exercises: [
    { kind: 'fill', prompt: T('A Bíblia imprime {еще} «ainda». Escreva a palavra com a letra ё: ___'), answer: 'ещё', hint: T('{Ё} leva o acento, e aqui o acento é no fim.'), explanation: T('O {е} final esconde um {ё}, que leva o acento.') },
    { kind: 'choose', prompt: T('{слова́}, com acento no fim, é:'), options: [T('«da palavra»'), T('«palavras»'), T('«glória»')], answer: 1, explanation: T('«Da palavra» é {сло́ва}, com acento no começo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido, olhando o acento.'), pairs: [{ a: 'му́ка', b: T('tormento') }, { a: 'мука́', b: T('farinha') }, { a: 'уже́', b: T('já') }, { a: 'у́же', b: T('mais estreito') }], answer: [0, 1, 2, 3], explanation: T('As letras são iguais; só a sílaba forte muda.') },
  ],
};
