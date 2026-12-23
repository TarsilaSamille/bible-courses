import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('As três escritas'),
  subtitle: T('神 (kami), かみ (kami), イエス (Iesu)'),
  section: T('Escrita'),
  bibleRef: ['1JN.4.8', 'JHN.14.6'],
  body: C(`O japonês mistura três escritas na mesma frase. Veja {イエスは神の子です} (Iesu wa Kami no ko desu) «Jesus é o Filho de Deus».

## Quem faz o quê

O {katakana} escreve nomes e palavras de fora: {イエス} (Iesu) «Jesus». O {kanji} escreve ideias: {神} (kami) «Deus», {子} (ko) «filho». O {hiragana}, de traços curvos, escreve as palavrinhas de ligação e as terminações: {は} (wa), {の} (no), {です} (desu) «é».

## Sem espaços

As palavras vêm coladas. A troca de uma escrita para outra ajuda a ver onde cada palavra começa.

## Batidas

Cada letra de {hiragana} ou {katakana} costuma valer uma batida, todas com a mesma duração. {ことば} (kotoba) «palavra» tem três: ko, to, ba.

## Os sons

As vogais são cinco: a, i, u, e, o, curtas e claras. O traço em cima marca a vogal longa, que dura duas batidas: {とお} (tō) «dez». O h é soprado, como em «hello» do inglês. O r é um toque leve, como em «caro».

## O romaji

A escrita com as nossas letras se chama romaji. Aqui ela vem entre parênteses, ao lado do japonês.`),
  vocab: [
    V('神', '神', 'kami, Deus'),
    V('子', '子', 'ko, filho, criança'),
    V('人', '人', 'hito, pessoa'),
    V('言葉', '言葉', 'kotoba, palavra'),
    V('愛', '愛', 'ai, amor'),
    V('道', '道', 'michi, caminho'),
    V('光', '光', 'hikari, luz'),
    V('命', '命', 'inochi, vida'),
  ],
  rules: [
    { n: '1', text: T('{hiragana}: palavrinhas de ligação e terminações.') },
    { n: '2', text: T('{katakana}: nomes e palavras de fora.') },
    { n: '3', text: T('{kanji}: o núcleo de sentido de muitas palavras.') },
  ],
  notes: [
    { label: T('Uma letra, dois sons'), text: T('{は} se lê ha dentro das palavras. Quando é a palavrinha que marca o assunto da frase, se lê wa: {神は} (Kami wa) «quanto a Deus».') },
  ],
  examples: [
    { text: '神は愛である', translit: 'Kami wa ai de aru.', gloss: T('Deus é amor.') },
    { text: 'わたしは道であり', translit: 'Watashi wa michi de ari.', gloss: T('Eu sou o caminho.') },
    { text: 'イエスは神の子です。', translit: 'Iesu wa Kami no ko desu.', gloss: T('Jesus é o Filho de Deus.') },
  ],
  tables: [
    { caption: T('As três escritas'), head: [T('Escrita'), T('Exemplo'), T('Uso principal')], rows: [['hiragana', 'の (no), です (desu)', T('ligação e terminações')], ['katakana', 'イエス (Iesu)', T('nomes e palavras de fora')], ['kanji', '神 (kami), 子 (ko)', T('núcleo de sentido')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {イエスは神の子です} (Iesu wa Kami no ko desu), o que está em {katakana}?'), options: [T('神 (kami)'), T('イエス (Iesu)'), T('です (desu)')], answer: 1, explanation: T('{イエス} (Iesu) é um nome vindo de fora, por isso vai em {katakana}.') },
  exercises: [
    { kind: 'fill', prompt: T('Copie o kanji de «Deus», que se lê kami: ___'), answer: ['神', 'かみ'], hint: T('Um kanji só, a primeira palavra do vocabulário.'), explanation: T('{神} (kami) é o kanji de «Deus» nas Bíblias japonesas.') },
    { kind: 'choose', prompt: T('Quantas batidas tem {ことば} (kotoba)?'), options: [T('2'), T('3'), T('6')], answer: 1, explanation: T('São três letras de {hiragana}: ko, to, ba.') },
    { kind: 'match', prompt: T('Ligue o kanji ao sentido.'), pairs: [{ a: '神 (kami)', b: T('Deus') }, { a: '道 (michi)', b: T('caminho') }, { a: '光 (hikari)', b: T('luz') }, { a: '命 (inochi)', b: T('vida') }], answer: [0, 1, 2, 3], explanation: T('São quatro palavras centrais do Evangelho de João.') },
  ],
};
