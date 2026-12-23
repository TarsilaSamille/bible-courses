import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Leitura: Salmo 23'),
  subtitle: T('主はわたしの牧者 (Shu wa watashi no bokusha)'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Leia cada verso procurando primeiro o verbo do fim.

## O pastor (v. 1)

{主はわたしの牧者であって} (Shu wa watashi no bokusha de atte): {であって} é {である} (de aru) na forma em {て} (te), «é meu pastor e…». Depois vem {わたしには乏しいことがない} (watashi ni wa toboshii koto ga nai), ao pé da letra «para mim não há falta».

## O cuidado (v. 2-3)

{緑の牧場} (midori no makiba) é «pasto verde». {伏させ} (fusase) é causativa: ele me faz deitar. {伴われる} (tomonawareru) e {導かれる} (michibikareru) parecem passivas, mas quem age é o Senhor. É a forma de respeito: «ele me leva consigo», «ele me guia».

## A virada (v. 4)

Até aqui o salmo fala sobre o Senhor. No verso 4 passa a falar com ele: {あなたがわたしと共におられるからです} (anata ga watashi to tomo ni orareru kara desu) «porque tu estás comigo». O tom fica educado: {恐れません} (osoremasen) «não temo».

## A mesa e a casa (v. 5-6)

{わたしの杯はあふれます} (watashi no sakazuki wa afuremasu) «meu cálice transborda». O fim olha para a frente: {住むでしょう} (sumu deshō) «habitarei». {でしょう} é a forma educada de {であろう} (de arō).`),
  vocab: [
    V('牧者', '牧者', 'bokusha, pastor'),
    V('乏しい', '乏しい', 'toboshii, escasso'),
    V('緑', '緑', 'midori, verde'),
    V('牧場', '牧場', 'makiba, pasto'),
    V('魂', '魂', 'tamashii, alma'),
    V('谷', '谷', 'tani, vale'),
    V('恐れる', '恐れる', 'osoreru, temer'),
    V('導く', '導く', 'michibiku, guiar'),
    V('杯', '杯', 'sakazuki, cálice'),
    V('住む', '住む', 'sumu, morar'),
  ],
  rules: [
    { n: '1', text: T('Veja quem age: passiva e respeito têm a mesma terminação.') },
    { n: '2', text: T('{から} (kara) no fim da frase é «porque».') },
    { n: '3', text: T('{でしょう} (deshō) é o {であろう} (de arō) educado.') },
  ],
  notes: [
    { label: T('Outra leitura do mesmo kanji'), text: T('{牧場} se lê {まきば} (makiba) no salmo, com leitura kun. Para a fazenda de criação de hoje é comum a leitura on, {ぼくじょう} (bokujō).') },
  ],
  examples: [
    { text: '主はわたしの牧者であって、わたしには乏しいことがない', translit: 'Shu wa watashi no bokusha de atte, watashi ni wa toboshii koto ga nai.', gloss: T('O Senhor é meu pastor, e nada me falta.') },
    { text: '主はわたしを緑の牧場に伏させ、いこいのみぎわに伴われる', translit: 'Shu wa watashi o midori no makiba ni fusase, ikoi no migiwa ni tomonawareru.', gloss: T('O Senhor me faz deitar em pasto verde e me leva consigo à beira das águas de descanso.') },
    { text: 'わざわいを恐れません。あなたがわたしと共におられるからです', translit: 'Wazawai o osoremasen. Anata ga watashi to tomo ni orareru kara desu.', gloss: T('Não temo mal algum, porque tu estás comigo.') },
    { text: 'わたしはとこしえに主の宮に住むでしょう', translit: 'Watashi wa tokoshie ni Shu no miya ni sumu deshō.', gloss: T('Habitarei para sempre na casa do Senhor.') },
  ],
  tables: [
    { caption: T('Os verbos do salmo'), head: [T('Verso'), T('Forma'), 'Base', T('O que é')], rows: [['2', '伏させ (fusase)', '伏す (fusu)', T('causativa')], ['2', '伴われる (tomonawareru)', '伴う (tomonau)', T('respeito')], ['3', '導かれる (michibikareru)', '導く (michibiku)', T('respeito')], ['4', '恐れません (osoremasen)', '恐れる (osoreru)', T('negativa educada')], ['5', 'あふれます (afuremasu)', 'あふれる (afureru)', T('educada')]] },
  ],
  exercise: { kind: 'choose', prompt: T('No verso 3, {導かれる} (michibikareru) quer dizer:'), options: [T('ele é guiado por mim'), T('ele guia, dito com respeito'), T('ele não guia')], answer: 1, explanation: T('Quem age é {主} (Shu) «o Senhor», e {わたしを} (watashi o) recebe a ação. A terminação mostra honra.') },
  exercises: [
    { kind: 'fill', prompt: T('«Porque tu estás comigo»: {あなたがわたしと共におられる} (anata ga watashi to tomo ni orareru) ___ {です} (desu). Duas letras de hiragana.'), answer: 'から', hint: T('É a palavra que dá o motivo.'), explanation: T('{から} (kara) depois do verbo dá o motivo de não temer.') },
    { kind: 'choose', prompt: T('O que muda no verso 4?'), options: [T('o Senhor começa a falar'), T('o salmo passa a falar com o Senhor'), T('o salmo passa a falar com as ovelhas')], answer: 1, explanation: T('Aparece {あなた} (anata) «tu», dito ao Senhor.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '牧者 (bokusha)', b: T('pastor') }, { a: '魂 (tamashii)', b: T('alma') }, { a: '谷 (tani)', b: T('vale') }, { a: '杯 (sakazuki)', b: T('cálice') }], answer: [0, 1, 2, 3], explanation: T('Aparecem nos versos 1, 3, 4 e 5, nessa ordem.') },
  ],
};
