import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('As duas leituras do kanji'),
  subtitle: T('国 (kuni), 天国 (tengoku)'),
  section: T('Kanji'),
  bibleRef: ['MAT.5.3', 'MAT.6.10', 'GEN.1.1'],
  body: C(`O mesmo kanji pode ter mais de uma leitura. Quem decide é a palavra em que ele está.

## De onde vêm

Os kanji vieram da China com o seu som, adaptado à boca japonesa. Essa é a leitura {音} (on). O japonês já tinha as suas próprias palavras e ligou cada uma ao kanji do mesmo sentido. Essa é a leitura {訓} (kun).

## Sozinho, em geral kun

{国} (kuni) «país, reino», {水} (mizu) «água», {人} (hito) «pessoa». Verbos com cauda em hiragana também usam kun, em geral: {食べる} (taberu) «comer». Mas {信じる} (shinjiru) «crer» e {愛する} (aisuru) «amar» têm leitura on.

## Juntos, em geral on

Dois kanji colados costumam ter leitura on: {天国} (tengoku) «reino dos céus, paraíso», {聖書} (seisho) «Bíblia», {食物} (shokumotsu) «alimento».

## Há exceções

{羊飼} (hitsujikai) «pastor» junta duas leituras kun. {天} (ten) «céu» aparece sozinho com leitura on.

## Como aprender

Decore palavras, não listas de leituras. Depois de {天国} (tengoku) e {国} (kuni), você já conhece as duas vozes do mesmo kanji. No começo de outra palavra ele soa koku, como em {国民} (kokumin) «povo de um país».`),
  vocab: [
    V('国', '国', 'kuni, país, reino'),
    V('天国', '天国', 'tengoku, reino dos céus'),
    V('聖書', '聖書', 'seisho, Bíblia'),
    V('聖霊', '聖霊', 'seirei, Espírito Santo'),
    V('福音', '福音', 'fukuin, evangelho'),
    V('食物', '食物', 'shokumotsu, alimento'),
    V('羊飼い', '羊飼い', 'hitsujikai, pastor'),
    V('御国', '御国', 'mikuni, o reino (de Deus)'),
    V('国民', '国民', 'kokumin, povo, nação'),
  ],
  rules: [
    { n: '1', text: T('Leitura on: som vindo do chinês, comum em palavras de dois kanji.') },
    { n: '2', text: T('Leitura kun: palavra japonesa, comum no kanji sozinho e nos verbos.') },
    { n: '3', text: T('A palavra decide a leitura.') },
  ],
  notes: [
    { label: T('No dicionário'), text: T('Dicionários de kanji costumam mostrar a leitura on em katakana, {コク} (koku), e a kun em hiragana, {くに} (kuni).') },
  ],
  examples: [
    { text: '天国は彼らのものである', translit: 'Tengoku wa karera no mono de aru.', gloss: T('O reino dos céus é deles.') },
    { text: '御国がきますように', translit: 'Mikuni ga kimasu yō ni.', gloss: T('Que venha o teu reino.') },
    { text: '国、天国、国民', translit: 'kuni, tengoku, kokumin', gloss: T('País, reino dos céus, povo de um país.') },
  ],
  tables: [
    { caption: T('Um kanji, duas leituras'), head: ['Kanji', 'kun', 'on'], rows: [[T('人 pessoa'), '人 (hito)', '三人 (sannin)'], [T('山 monte'), '山 (yama)', '火山 (kazan)'], [T('水 água'), '水 (mizu)', '水曜日 (suiyōbi)'], [T('国 país'), '国 (kuni)', '天国 (tengoku)'], [T('食 comer'), '食べる (taberu)', '食物 (shokumotsu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {天国} (tengoku), como se lê {国}?'), options: [T('kuni'), T('goku'), T('ten')], answer: 1, explanation: T('Na palavra de dois kanji vale a leitura on, koku, que aqui se torna goku.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hiragana a leitura de {人} sozinho, «pessoa»: ___'), answer: 'ひと', hint: T('É a leitura kun, de duas letras.'), explanation: T('Sozinho, {人} se lê hito. As leituras nin e jin aparecem em palavras compostas.') },
    { kind: 'choose', prompt: T('A leitura on vem de que língua?'), options: [T('do português'), T('do chinês'), T('do hebraico')], answer: 1, explanation: T('Os kanji chegaram da China com o seu som, adaptado ao japonês.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '聖書 (seisho)', b: T('Bíblia') }, { a: '聖霊 (seirei)', b: T('Espírito Santo') }, { a: '福音 (fukuin)', b: T('evangelho') }, { a: '天国 (tengoku)', b: T('reino dos céus') }], answer: [0, 1, 2, 3], explanation: T('As quatro têm leitura on. {聖} (sei) quer dizer «santo» e aparece nas duas primeiras.') },
  ],
};
