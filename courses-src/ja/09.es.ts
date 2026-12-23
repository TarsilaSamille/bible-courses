import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Pasado y no pasado'),
  subtitle: T('来る (kuru), 来た (kita), 来ました (kimashita)'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.1', 'MRK.1.15', 'REV.22.20'],
  body: C(`El verbo japonés tiene dos formas básicas de tiempo: una para lo que ya pasó y otra para el resto.

## El no pasado

{来る} (kuru) es «viene» o «vendrá»; el contexto decide. Palabras como {今日} (kyō) «hoy» y {明日} (ashita) «mañana» ayudan.

## El pasado en {た} (ta)

En el grupo 2 y en los irregulares basta cambiar el final por {た} (ta): {食べた} (tabeta) «comió», {した} (shita) «hizo», {来た} (kita) «vino».

En el grupo 1 el sonido se ajusta: {言う} (iu) da {言った} (itta), {読む} (yomu) da {読んだ} (yonda), {書く} (kaku) da {書いた} (kaita). La tabla muestra cada caso. {行く} (iku) rompe la regla: {行った} (itta).

## El pasado cortés

{ます} (masu) pasa a {ました} (mashita): {来ました} (kimashita). La negativa es {ませんでした} (masen deshita).

## Era

{である} (de aru) da {であった} (de atta) «era»; {です} (desu) da {でした} (deshita).

## Lo que se espera

Las Biblias añaden {であろう} (de arō) para lo que se espera: {見るであろう} (miru de arō) «verá».`),
  vocab: [
    V('来た', '来る', 'kita, vino'),
    V('言った', '言う', 'itta, dijo'),
    V('書く', '書く', 'kaku, escribir'),
    V('待つ', '待つ', 'matsu, esperar'),
    V('今日', '今日', 'kyō, hoy'),
    V('昨日', '昨日', 'kinō, ayer'),
    V('明日', '明日', 'ashita, mañana'),
    V('時', '時', 'toki, tiempo, momento'),
    V('すぐに', 'すぐに', 'sugu ni, pronto'),
  ],
  rules: [
    { n: '1', text: T('El no pasado sirve para presente y futuro.') },
    { n: '2', text: T('Pasado simple: {た} (ta) o {だ} (da). Cortés: {ました} (mashita).') },
    { n: '3', text: T('{行く} (iku) da {行った} (itta), fuera de la regla.') },
  ],
  notes: [
    { label: T('La negativa en pasado'), text: T('{ない} (nai) da {なかった} (nakatta): {食べなかった} (tabenakatta) «no comió».') },
  ],
  examples: [
    { text: '言は神であった', translit: 'Kotoba wa Kami de atta.', gloss: T('La Palabra era Dios.') },
    { text: '時は満ちた、神の国は近づいた', translit: 'Toki wa michita, Kami no kuni wa chikazuita.', gloss: T('El tiempo se cumplió, el reino de Dios se acercó.') },
    { text: 'わたしはすぐに来る', translit: 'Watashi wa sugu ni kuru.', gloss: T('Yo vengo pronto.') },
  ],
  tables: [
    { caption: T('El pasado del grupo 1'), head: [T('Final'), T('Pasado'), T('Ejemplo')], rows: [['う, つ, る (u, tsu, ru)', 'った (tta)', '待つ (matsu), 待った (matta)'], ['む, ぶ, ぬ (mu, bu, nu)', 'んだ (nda)', '読む (yomu), 読んだ (yonda)'], ['く (ku)', 'いた (ita)', '書く (kaku), 書いた (kaita)'], ['ぐ (gu)', 'いだ (ida)', '泳ぐ (oyogu), 泳いだ (oyoida)'], ['す (su)', 'した (shita)', '話す (hanasu), 話した (hanashita)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{明日来る} (ashita kuru) quiere decir:'), options: [T('viene mañana'), T('vino ayer'), T('no viene mañana')], answer: 0, explanation: T('El no pasado sirve también para el futuro, y {明日} (ashita) es «mañana».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {食べる} (taberu) «comer» en el pasado simple, todo en hiragana: ___'), answer: ['たべた', '食べた'], hint: T('Es del grupo 2: la {る} (ru) cae.'), explanation: T('En el grupo 2 se cambia {る} (ru) por {た} (ta): {食べた} (tabeta).') },
    { kind: 'choose', prompt: T('El pasado de {読む} (yomu) «leer» es:'), options: [T('読んだ (yonda)'), T('読った (yotta)'), T('読いた (yoita)')], answer: 0, explanation: T('Los verbos en {む} (mu), {ぶ} (bu) y {ぬ} (nu) hacen {んだ} (nda).') },
    { kind: 'match', prompt: T('Une el verbo con su pasado.'), pairs: [{ a: '書く (kaku)', b: '書いた (kaita)' }, { a: '待つ (matsu)', b: '待った (matta)' }, { a: '話す (hanasu)', b: '話した (hanashita)' }, { a: '死ぬ (shinu)', b: '死んだ (shinda)' }], answer: [0, 1, 2, 3], explanation: T('Cada final del grupo 1 tiene su ajuste de sonido.') },
  ],
};
