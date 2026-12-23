import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Past and non-past'),
  subtitle: T('来る (kuru), 来た (kita), 来ました (kimashita)'),
  section: T('The verb'),
  bibleRef: ['JHN.1.1', 'MRK.1.15', 'REV.22.20'],
  body: C(`A Japanese verb has two basic time forms: one for what is past and one for everything else.

## The non-past

{来る} (kuru) is "comes" or "will come"; the context decides. Words such as {今日} (kyō) "today" and {明日} (ashita) "tomorrow" help.

## The past in {た} (ta)

In group 2 and in the irregular verbs you just change the end to {た} (ta): {食べた} (tabeta) "ate", {した} (shita) "did", {来た} (kita) "came".

In group 1 the sound adjusts: {言う} (iu) gives {言った} (itta), {読む} (yomu) gives {読んだ} (yonda), {書く} (kaku) gives {書いた} (kaita). The table shows each case. {行く} (iku) breaks the rule: {行った} (itta).

## The polite past

{ます} (masu) becomes {ました} (mashita): {来ました} (kimashita). The negative is {ませんでした} (masen deshita).

## Was

{である} (de aru) gives {であった} (de atta) "was"; {です} (desu) gives {でした} (deshita).

## What is expected

Bibles add {であろう} (de arō) for what is expected: {見るであろう} (miru de arō) "will see".`),
  vocab: [
    V('来た', '来る', 'kita, came'),
    V('言った', '言う', 'itta, said'),
    V('書く', '書く', 'kaku, to write'),
    V('待つ', '待つ', 'matsu, to wait'),
    V('今日', '今日', 'kyō, today'),
    V('昨日', '昨日', 'kinō, yesterday'),
    V('明日', '明日', 'ashita, tomorrow'),
    V('時', '時', 'toki, time, moment'),
    V('すぐに', 'すぐに', 'sugu ni, soon, at once'),
  ],
  rules: [
    { n: '1', text: T('The non-past serves for present and future.') },
    { n: '2', text: T('Plain past: {た} (ta) or {だ} (da). Polite: {ました} (mashita).') },
    { n: '3', text: T('{行く} (iku) gives {行った} (itta), outside the rule.') },
  ],
  notes: [
    { label: T('The negative in the past'), text: T('{ない} (nai) gives {なかった} (nakatta): {食べなかった} (tabenakatta) "did not eat".') },
  ],
  examples: [
    { text: '言は神であった', translit: 'Kotoba wa Kami de atta.', gloss: T('The Word was God.') },
    { text: '時は満ちた、神の国は近づいた', translit: 'Toki wa michita, Kami no kuni wa chikazuita.', gloss: T('The time is fulfilled, the kingdom of God has come near.') },
    { text: 'わたしはすぐに来る', translit: 'Watashi wa sugu ni kuru.', gloss: T('I am coming soon.') },
  ],
  tables: [
    { caption: T('The past of group 1'), head: [T('Ending'), T('Past'), T('Example')], rows: [['う, つ, る (u, tsu, ru)', 'った (tta)', '待つ (matsu), 待った (matta)'], ['む, ぶ, ぬ (mu, bu, nu)', 'んだ (nda)', '読む (yomu), 読んだ (yonda)'], ['く (ku)', 'いた (ita)', '書く (kaku), 書いた (kaita)'], ['ぐ (gu)', 'いだ (ida)', '泳ぐ (oyogu), 泳いだ (oyoida)'], ['す (su)', 'した (shita)', '話す (hanasu), 話した (hanashita)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{明日来る} (ashita kuru) means:'), options: [T('comes tomorrow'), T('came yesterday'), T('does not come tomorrow')], answer: 0, explanation: T('The non-past also serves for the future, and {明日} (ashita) is "tomorrow".') },
  exercises: [
    { kind: 'fill', prompt: T('Put {食べる} (taberu) "to eat" in the plain past, all in hiragana: ___'), answer: ['たべた', '食べた'], hint: T('It is group 2: {る} (ru) drops.'), explanation: T('In group 2 {る} (ru) is replaced by {た} (ta): {食べた} (tabeta).') },
    { kind: 'choose', prompt: T('The past of {読む} (yomu) "to read" is:'), options: [T('読んだ (yonda)'), T('読った (yotta)'), T('読いた (yoita)')], answer: 0, explanation: T('Verbs in {む} (mu), {ぶ} (bu) and {ぬ} (nu) take {んだ} (nda).') },
    { kind: 'match', prompt: T('Match the verb with its past.'), pairs: [{ a: '書く (kaku)', b: '書いた (kaita)' }, { a: '待つ (matsu)', b: '待った (matta)' }, { a: '話す (hanasu)', b: '話した (hanashita)' }, { a: '死ぬ (shinu)', b: '死んだ (shinda)' }], answer: [0, 1, 2, 3], explanation: T('Each ending of group 1 has its own sound change.') },
  ],
};
