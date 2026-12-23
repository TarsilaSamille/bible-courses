import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Consoantes moles e vogais fracas'),
  subtitle: T('мел, мель, вода, хлеб'),
  section: T('A escrita e os sons'),
  bibleRef: ['JHN.6.48', 'PSA.22.4'],
  body: C(`A escrita russa diz quase tudo sobre o som, desde que se conheçam três hábitos.

## Duras e moles

A maioria das consoantes tem duas versões. A mole se diz com o meio da língua erguido para o céu da boca, como se um i curtinho viesse junto. É mole a consoante que vem antes de {е}, {ё}, {и}, {ю}, {я} ou {ь}. Isso muda o sentido: {мел} (mel) «giz», {мель} (mel’) «banco de areia»; {угол} (ugol) «canto», {уголь} (ugol’) «carvão».

{Ж}, {ш} e {ц} são duras em qualquer posição. {Ч}, {щ} e {й} são moles.

## Vogal fraca

Cada palavra tem uma sílaba forte. Fora dela, {о} soa como um a fraco: {вода} (voda) se diz «vadá». E {е} e {я} se aproximam de i: {земля} (zemlya) «terra» soa «zimliá».

## Consoante final

No fim da palavra, consoantes sonoras como {б}, {д}, {ж} perdem a voz ({м}, {н}, {л}, {р} não): {хлеб} (khleb) «pão» soa «khlep», {год} (god) «ano» soa «got», {муж} (muzh) «marido» soa «mush». A escrita não muda, e a transcrição segue a escrita.`),
  vocab: [
    V('земля', 'земля', 'terra'),
    V('хлеб', 'хлеб', 'pão'),
    V('год', 'год', 'ano'),
    V('муж', 'муж', 'marido'),
    V('угол', 'угол', 'canto, ângulo'),
    V('уголь', 'уголь', 'carvão'),
    V('путь', 'путь', 'caminho'),
    V('зло', 'зло', 'mal'),
    V('что', 'что', 'que; o quê'),
    V('народ', 'народ', 'povo'),
  ],
  rules: [
    { n: '1', text: T('Antes de {е}, {ё}, {и}, {ю}, {я}, {ь} a consoante é mole, menos {ж}, {ш}, {ц}.') },
    { n: '2', text: T('{О} sem força soa como um a fraco.') },
    { n: '3', text: T('No fim da palavra, {б}, {в}, {д}, {ж}, {з} soam {п}, {ф}, {т}, {ш}, {с}.') },
  ],
  notes: [
    { label: T('Três leituras a decorar'), text: T('{что} se diz «shto». Em {его} «dele», o {г} soa v: «yevó». {Бог} termina, por tradição, com o som de {х}.') },
  ],
  examples: [
    { text: 'Я есмь хлеб жизни', translit: 'Ya yesm’ khleb zhizni', gloss: T('Eu sou o pão da vida.') },
    { text: 'не убоюсь зла', translit: 'ne uboyus’ zla', gloss: T('Não temerei o mal.') },
    { text: 'Вот хлеб и вода.', translit: 'Vot khleb i voda.', gloss: T('Aqui estão pão e água.') },
  ],
  tables: [
    { caption: T('Vogais e consoantes'), head: [T('Depois de consoante dura'), T('Depois de consoante mole')], rows: [['а', 'я'], ['э', 'е'], ['ы', 'и'], ['о', 'ё'], ['у', 'ю']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual palavra termina em consoante mole?'), options: [T('путь'), T('народ'), T('хлеб')], answer: 0, explanation: T('O {ь} final mostra que o {т} de {путь} é mole.') },
  exercises: [
    { kind: 'fill', prompt: T('Com que letra russa se escreveria o som final de {год}? ___'), answer: 'т', hint: T('No fim da palavra, a consoante perde a voz.'), explanation: T('{Д} final soa {т}: {год} se diz «got».') },
    { kind: 'choose', prompt: T('A sílaba forte de {вода} é a última. Como soa o {о}?'), options: [T('a fraco'), T('o fechado e longo'), T('u')], answer: 0, explanation: T('Fora da sílaba forte, {о} perde o timbre e soa como a.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'мел', b: T('giz') }, { a: 'мель', b: T('banco de areia') }, { a: 'угол', b: T('canto') }, { a: 'уголь', b: T('carvão') }], answer: [0, 1, 2, 3], explanation: T('Só o {ь} distingue cada par na escrita.') },
  ],
};
