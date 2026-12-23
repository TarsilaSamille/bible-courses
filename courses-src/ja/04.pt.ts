import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Katakana'),
  subtitle: T('イエス (Iesu), パン (pan), パウロ (Pauro)'),
  section: T('Escrita'),
  bibleRef: ['JHN.6.35', 'ACT.16.31', 'JHN.1.6'],
  body: C(`O {katakana} tem os mesmos sons do {hiragana}, com traços mais retos. Para ler a Bíblia ele é precioso: está em quase todos os nomes próprios.

## Quando se usa

Nomes de fora: {ヨハネ} (Yohane) «João», {マリヤ} (Mariya) «Maria». Palavras vindas de outras línguas: {パン} (pan) «pão». Às vezes serve também para dar destaque.

## O traço longo

Em {katakana} a vogal longa é um traço: {ー}. Assim, {モーセ} (Mōse) «Moisés», {ローマ} (Rōma) «Roma».

## Nomes adaptados

O japonês quase não tem consoante solta, então entram vogais: «Cristo» vira {キリスト} (Kirisuto). O l vira r: {イスラエル} (Isuraeru) «Israel».

## Letras parecidas

Olhe o traço comprido. Em {シ} (shi) e {ン} (n) ele sobe, de baixo para cima. Em {ツ} (tsu) e {ソ} (so) ele desce, de cima para baixo.

## O ponto do meio

Entre nome e sobrenome ou título vai um ponto: {イエス・キリスト} (Iesu Kirisuto) «Jesus Cristo».`),
  vocab: [
    V('イエス', 'イエス', 'Iesu, Jesus'),
    V('キリスト', 'キリスト', 'Kirisuto, Cristo'),
    V('パン', 'パン', 'pan, pão'),
    V('ヨハネ', 'ヨハネ', 'Yohane, João'),
    V('マリヤ', 'マリヤ', 'Mariya, Maria'),
    V('モーセ', 'モーセ', 'Mōse, Moisés'),
    V('パウロ', 'パウロ', 'Pauro, Paulo'),
    V('ペテロ', 'ペテロ', 'Petero, Pedro'),
    V('イスラエル', 'イスラエル', 'Isuraeru, Israel'),
  ],
  rules: [
    { n: '1', text: T('Nomes bíblicos vão em geral em {katakana}.') },
    { n: '2', text: T('Vogal longa em {katakana}: {ー}.') },
    { n: '3', text: T('O l estrangeiro vira r: {パウロ} (Pauro).') },
  ],
  notes: [
    { label: T('Do português para o japonês'), text: T('{パン} (pan) «pão» e {キリスト} (Kirisuto) «Cristo» chegaram ao Japão pelo português, no século 16.') },
  ],
  examples: [
    { text: 'わたしが命のパンである', translit: 'Watashi ga inochi no pan de aru.', gloss: T('Eu sou o pão da vida.') },
    { text: '主イエスを信じなさい', translit: 'Shu Iesu o shinjinasai.', gloss: T('Crê no Senhor Jesus.') },
    { text: 'その名をヨハネと言った', translit: 'Sono na o Yohane to itta.', gloss: T('O nome dele era João.') },
  ],
  tables: [
    { caption: T('As letras básicas, mais ン (n)'), head: [T('Linha'), 'a', 'i', 'u', 'e', 'o'], rows: [[T('vogais'), 'ア a', 'イ i', 'ウ u', 'エ e', 'オ o'], ['k', 'カ ka', 'キ ki', 'ク ku', 'ケ ke', 'コ ko'], ['s', 'サ sa', 'シ shi', 'ス su', 'セ se', 'ソ so'], ['t', 'タ ta', 'チ chi', 'ツ tsu', 'テ te', 'ト to'], ['n', 'ナ na', 'ニ ni', 'ヌ nu', 'ネ ne', 'ノ no'], ['h', 'ハ ha', 'ヒ hi', 'フ fu', 'ヘ he', 'ホ ho'], ['m', 'マ ma', 'ミ mi', 'ム mu', 'メ me', 'モ mo'], ['y', 'ヤ ya', '·', 'ユ yu', '·', 'ヨ yo'], ['r', 'ラ ra', 'リ ri', 'ル ru', 'レ re', 'ロ ro'], ['w', 'ワ wa', '·', '·', '·', 'ヲ o']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que nome é {パウロ} (Pauro)?'), options: [T('Pedro'), T('Paulo'), T('Filipe')], answer: 1, explanation: T('O l estrangeiro vira r, e o final em o fica.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva pan, «pão», em katakana, duas letras: ___'), answer: 'パン', hint: T('A primeira letra leva uma bolinha.'), explanation: T('{ハ} (ha) com bolinha é {パ} (pa); depois vem {ン} (n).') },
    { kind: 'choose', prompt: T('O que indica o traço em {モーセ} (Mōse)?'), options: [T('uma pausa'), T('vogal longa'), T('plural')], answer: 1, explanation: T('{ー} prolonga a vogal anterior por mais uma batida.') },
    { kind: 'match', prompt: T('Ligue o nome japonês ao nosso.'), pairs: [{ a: 'ヨハネ (Yohane)', b: T('João') }, { a: 'マリヤ (Mariya)', b: T('Maria') }, { a: 'モーセ (Mōse)', b: T('Moisés') }, { a: 'ペテロ (Petero)', b: T('Pedro') }], answer: [0, 1, 2, 3], explanation: T('Os nomes seguem de perto o som grego ou hebraico, adaptado às sílabas japonesas.') },
  ],
};
