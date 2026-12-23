import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('O que é um kanji'),
  subtitle: T('木 (ki), 林 (hayashi), 森 (mori)'),
  section: T('Kanji'),
  bibleRef: ['MAT.5.14', 'GEN.1.2'],
  body: C(`Um {kanji} é um desenho que guarda um sentido. A leitura, isto é, o som, se aprende junto com cada palavra.

## Desenhos simples

Alguns nasceram de figuras: {山} (yama) «monte», {木} (ki) «árvore», {口} (kuchi) «boca», {日} (hi) «sol, dia».

## Desenhos somados

Duas árvores fazem {林} (hayashi) «bosque»; três fazem {森} (mori) «floresta».

## Pistas dentro do kanji

Muitos kanji têm uma parte que dá o tema e outra que lembra um som. As três gotas {氵} falam de água, como em {海} (umi) «mar». A parte {言} fala de palavra, como em {話す} (hanasu) «falar». A pista ajuda, mas não garante o sentido.

## Kanji com cauda

Em verbos, o fim da palavra vai em {hiragana}: {信じる} (shinjiru) «crer». É essa cauda que muda quando o verbo muda.

## Letrinhas em cima

Muitas Bíblias põem a leitura em {hiragana} pequeno junto do kanji. Esse apoio se chama {ふりがな} (furigana).`),
  vocab: [
    V('山', '山', 'yama, monte'),
    V('木', '木', 'ki, árvore'),
    V('林', '林', 'hayashi, bosque'),
    V('口', '口', 'kuchi, boca'),
    V('日', '日', 'hi, sol, dia'),
    V('海', '海', 'umi, mar'),
    V('水', '水', 'mizu, água'),
    V('町', '町', 'machi, cidade'),
    V('話す', '話す', 'hanasu, falar'),
    V('信じる', '信じる', 'shinjiru, crer'),
  ],
  rules: [
    { n: '1', text: T('O kanji dá o sentido; a leitura se aprende com a palavra.') },
    { n: '2', text: T('Uma parte do kanji pode indicar o tema: {氵} é água.') },
    { n: '3', text: T('A cauda em {hiragana} mostra a terminação do verbo.') },
  ],
  notes: [
    { label: T('Quantos são'), text: T('A lista oficial de uso comum tem 2136 kanji. Comece pelos que mais se repetem no seu texto: {神} (kami) «Deus», {人} (hito) «pessoa», {言う} (iu) «dizer».') },
  ],
  examples: [
    { text: '山の上にある町', translit: 'Yama no ue ni aru machi.', gloss: T('Uma cidade que está em cima de um monte.') },
    { text: '水のおもて', translit: 'Mizu no omote.', gloss: T('A superfície da água.') },
    { text: '木、林、森', translit: 'ki, hayashi, mori.', gloss: T('Árvore, bosque, floresta.') },
  ],
  tables: [
    { caption: T('Partes que dão o tema'), head: [T('Parte'), T('Tema'), T('Exemplo')], rows: [['氵', T('água'), T('海 (umi) mar')], ['言', T('palavra'), T('話す (hanasu) falar')], ['木', T('árvore'), T('林 (hayashi) bosque')], ['亻', T('pessoa'), T('信じる (shinjiru) crer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('A parte {氵}, à esquerda de {海} (umi), indica que tema?'), options: [T('árvore'), T('palavra'), T('água')], answer: 2, explanation: T('As três gotas aparecem em kanji ligados à água.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o kanji de «bosque», que se lê hayashi: ___'), answer: ['林', 'はやし'], hint: T('Um kanji só: o mesmo desenho aparece duas vezes.'), explanation: T('{林} (hayashi) junta duas árvores, {木} (ki).') },
    { kind: 'choose', prompt: T('Em {信じる} (shinjiru), que parte muda quando o verbo muda?'), options: [T('o kanji'), T('nenhuma'), T('o fim em hiragana')], answer: 2, explanation: T('O kanji fica fixo e guarda o sentido; a cauda leva a terminação.') },
    { kind: 'match', prompt: T('Ligue o kanji ao sentido.'), pairs: [{ a: '山 (yama)', b: T('monte') }, { a: '口 (kuchi)', b: T('boca') }, { a: '海 (umi)', b: T('mar') }, { a: '日 (hi)', b: T('sol, dia') }], answer: [0, 1, 2, 3], explanation: T('{山}, {口} e {日} nasceram de figuras; {海} traz a parte da água.') },
  ],
};
