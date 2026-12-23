import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Hiragana'),
  subtitle: T('あ (a), い (i), う (u), え (e), お (o)'),
  section: T('Escrita'),
  bibleRef: ['JHN.1.5'],
  body: C(`O {hiragana} tem 46 letras básicas. Cada uma é uma vogal, uma consoante com vogal, ou o som {ん} (n).

## Leia por linhas

A tabela segue a ordem a, i, u, e, o. Na linha do k: {か} (ka), {き} (ki), {く} (ku), {け} (ke), {こ} (ko). Quatro letras fogem do esperado: {し} (shi), {ち} (chi), {つ} (tsu), {ふ} (fu). O ch se lê «tch».

## Dois risquinhos e uma bolinha

Dois risquinhos deixam o som sonoro: {か} (ka) vira {が} (ga), {さ} (sa) vira {ざ} (za), {た} (ta) vira {だ} (da), {は} (ha) vira {ば} (ba). A bolinha faz p: {ぱ} (pa).

## Letras pequenas

{ゃ}, {ゅ}, {ょ} pequenos se juntam à letra anterior: {しゅ} (shu) é uma batida só. O {っ} pequeno é uma pausa que dobra a consoante: {まって} (matte) «espere».

## Vogal longa

O o longo se escreve em geral com {う}: {とうさん} (tōsan) «papai». Em algumas palavras vai com {お}: {おおきい} (ōkii) «grande».

## Três letras especiais

Como partículas, isto é, palavrinhas que mostram a função do nome, {は} se lê wa, {へ} se lê e, {を} se lê o.`),
  vocab: [
    V('やみ', 'やみ', 'yami, trevas'),
    V('わたし', 'わたし', 'watashi, eu'),
    V('あなた', 'あなた', 'anata, tu, você'),
    V('すべて', 'すべて', 'subete, tudo'),
    V('ここ', 'ここ', 'koko, aqui'),
    V('はじめ', 'はじめ', 'hajime, princípio'),
    V('しるし', 'しるし', 'shirushi, sinal'),
    V('めぐみ', 'めぐみ', 'megumi, graça'),
  ],
  rules: [
    { n: '1', text: T('A ordem das vogais é a, i, u, e, o.') },
    { n: '2', text: T('Dois risquinhos: {か} (ka) vira {が} (ga).') },
    { n: '3', text: T('Como partículas: {は} (wa), {へ} (e), {を} (o).') },
  ],
  notes: [
    { label: T('O e seguido de i'), text: T('{えい} costuma soar como um e longo: {せんせい} (sensei) «mestre». No romaji mantemos ei.') },
  ],
  examples: [
    { text: 'やみの中に輝いている', translit: 'Yami no naka ni kagayaite iru.', gloss: T('Brilha nas trevas.') },
    { text: 'かみ、しゅ、ひかり', translit: 'kami, shu, hikari.', gloss: T('Deus, Senhor, luz.') },
    { text: 'めぐみ、まこと、しるし', translit: 'megumi, makoto, shirushi.', gloss: T('Graça, verdade, sinal.') },
  ],
  tables: [
    { caption: T('As letras básicas, mais ん (n)'), head: [T('Linha'), 'a', 'i', 'u', 'e', 'o'], rows: [[T('vogais'), 'あ a', 'い i', 'う u', 'え e', 'お o'], ['k', 'か ka', 'き ki', 'く ku', 'け ke', 'こ ko'], ['s', 'さ sa', 'し shi', 'す su', 'せ se', 'そ so'], ['t', 'た ta', 'ち chi', 'つ tsu', 'て te', 'と to'], ['n', 'な na', 'に ni', 'ぬ nu', 'ね ne', 'の no'], ['h', 'は ha', 'ひ hi', 'ふ fu', 'へ he', 'ほ ho'], ['m', 'ま ma', 'み mi', 'む mu', 'め me', 'も mo'], ['y', 'や ya', '·', 'ゆ yu', '·', 'よ yo'], ['r', 'ら ra', 'り ri', 'る ru', 'れ re', 'ろ ro'], ['w', 'わ wa', '·', '·', '·', 'を o']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se lê {しゅ}, «Senhor»?'), options: [T('shu'), T('shiyu'), T('su')], answer: 0, explanation: T('O {ゅ} pequeno se junta a {し} (shi) e forma uma batida só.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva kami em hiragana, duas letras: ___'), answer: 'かみ', hint: T('Procure uma na linha do k e outra na linha do m.'), explanation: T('{か} (ka) mais {み} (mi) dá {かみ} (kami).') },
    { kind: 'choose', prompt: T('Como partícula, {は} se lê:'), options: [T('wa'), T('ha'), T('ba')], answer: 0, explanation: T('Dentro das palavras é ha; como partícula é wa.') },
    { kind: 'match', prompt: T('Ligue a letra ao som.'), pairs: [{ a: 'し', b: 'shi' }, { a: 'ち', b: 'chi' }, { a: 'つ', b: 'tsu' }, { a: 'ふ', b: 'fu' }], answer: [0, 1, 2, 3], explanation: T('São as quatro letras que fogem do padrão da linha.') },
  ],
};
