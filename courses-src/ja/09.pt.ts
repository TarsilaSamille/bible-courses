import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Passado e não passado'),
  subtitle: T('来る (kuru), 来た (kita), 来ました (kimashita)'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.1', 'MRK.1.15', 'REV.22.20'],
  body: C(`O verbo japonês tem duas formas básicas de tempo: uma para o que já passou e outra para o resto.

## O não passado

{来る} (kuru) é «vem» ou «virá»; o contexto decide. Palavras como {今日} (kyō) «hoje» e {明日} (ashita) «amanhã» ajudam.

## O passado em {た} (ta)

No grupo 2 e nos irregulares basta trocar o fim por {た} (ta): {食べた} (tabeta) «comeu», {した} (shita) «fez», {来た} (kita) «veio».

No grupo 1 o som se ajusta: {言う} (iu) faz {言った} (itta), {読む} (yomu) faz {読んだ} (yonda), {書く} (kaku) faz {書いた} (kaita). A tabela mostra cada caso. {行く} (iku) foge à regra: {行った} (itta).

## O passado educado

{ます} (masu) vira {ました} (mashita): {来ました} (kimashita). A negativa é {ませんでした} (masen deshita).

## Era

{である} (de aru) faz {であった} (de atta) «era»; {です} (desu) faz {でした} (deshita).

## O que se espera

As Bíblias juntam {であろう} (de arō) para o que se espera: {見るであろう} (miru de arō) «verá».`),
  vocab: [
    V('来た', '来る', 'kita, veio'),
    V('言った', '言う', 'itta, disse'),
    V('書く', '書く', 'kaku, escrever'),
    V('待つ', '待つ', 'matsu, esperar'),
    V('今日', '今日', 'kyō, hoje'),
    V('昨日', '昨日', 'kinō, ontem'),
    V('明日', '明日', 'ashita, amanhã'),
    V('時', '時', 'toki, tempo, momento'),
    V('すぐに', 'すぐに', 'sugu ni, logo'),
  ],
  rules: [
    { n: '1', text: T('O não passado serve para presente e futuro.') },
    { n: '2', text: T('Passado simples: {た} (ta) ou {だ} (da). Educado: {ました} (mashita).') },
    { n: '3', text: T('{行く} (iku) faz {行った} (itta), fora da regra.') },
  ],
  notes: [
    { label: T('A negativa no passado'), text: T('{ない} (nai) faz {なかった} (nakatta): {食べなかった} (tabenakatta) «não comeu».') },
  ],
  examples: [
    { text: '言は神であった', translit: 'Kotoba wa Kami de atta.', gloss: T('A Palavra era Deus.') },
    { text: '時は満ちた、神の国は近づいた', translit: 'Toki wa michita, Kami no kuni wa chikazuita.', gloss: T('O tempo se cumpriu, o reino de Deus se aproximou.') },
    { text: 'わたしはすぐに来る', translit: 'Watashi wa sugu ni kuru.', gloss: T('Eu venho logo.') },
  ],
  tables: [
    { caption: T('O passado do grupo 1'), head: [T('Final'), T('Passado'), T('Exemplo')], rows: [['う, つ, る (u, tsu, ru)', 'った (tta)', '待つ (matsu), 待った (matta)'], ['む, ぶ, ぬ (mu, bu, nu)', 'んだ (nda)', '読む (yomu), 読んだ (yonda)'], ['く (ku)', 'いた (ita)', '書く (kaku), 書いた (kaita)'], ['ぐ (gu)', 'いだ (ida)', '泳ぐ (oyogu), 泳いだ (oyoida)'], ['す (su)', 'した (shita)', '話す (hanasu), 話した (hanashita)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{明日来る} (ashita kuru) quer dizer:'), options: [T('vem amanhã'), T('veio ontem'), T('não vem amanhã')], answer: 0, explanation: T('O não passado serve também para o futuro, e {明日} (ashita) é «amanhã».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {食べる} (taberu) «comer» no passado simples, tudo em hiragana: ___'), answer: ['たべた', '食べた'], hint: T('É do grupo 2: o {る} (ru) cai.'), explanation: T('No grupo 2 troca-se {る} (ru) por {た} (ta): {食べた} (tabeta).') },
    { kind: 'choose', prompt: T('O passado de {読む} (yomu) «ler» é:'), options: [T('読んだ (yonda)'), T('読った (yotta)'), T('読いた (yoita)')], answer: 0, explanation: T('Verbos em {む} (mu), {ぶ} (bu) e {ぬ} (nu) fazem {んだ} (nda).') },
    { kind: 'match', prompt: T('Ligue o verbo ao seu passado.'), pairs: [{ a: '書く (kaku)', b: '書いた (kaita)' }, { a: '待つ (matsu)', b: '待った (matta)' }, { a: '話す (hanasu)', b: '話した (hanashita)' }, { a: '死ぬ (shinu)', b: '死んだ (shinda)' }], answer: [0, 1, 2, 3], explanation: T('Cada final do grupo 1 tem o seu ajuste de som.') },
  ],
};
