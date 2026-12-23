import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Linking actions with て (te)'),
  subtitle: T('立って (tatte), 行って (itte), 食べて (tabete)'),
  section: T('The verb'),
  bibleRef: ['JHN.5.8', 'LUK.15.18', 'REV.3.20'],
  body: C(`In a chain of actions, only the last verb carries the time of the sentence. The earlier ones stand in the {て} (te) form, which means roughly "and".

## How to make it

Take the past and change {た} (ta) to {て} (te), or {だ} (da) to {で} (de): {来た} (kita) gives {来て} (kite), {読んだ} (yonda) gives {読んで} (yonde), {行った} (itta) gives {行って} (itte).

## One action after another

{起きて歩く} (okite aruku) "to get up and walk". The order of the verbs follows the order of the events.

## Asking

{て} (te) with {ください} (kudasai) is a request: {待ってください} (matte kudasai) "please wait".

## Being in the middle of it

{て} (te) with {いる} (iru) shows an action going on or a state: {待っている} (matte iru) "is waiting".

## The literary way

Written texts also link actions with the base of {ます} (masu), without {ます}: {取りあげ} (toriage) "take up and…", from {取りあげる} (toriageru). John 5:8 uses both ways in the same sentence.`),
  vocab: [
    V('立つ', '立つ', 'tatsu, to stand up'),
    V('取る', '取る', 'toru, to take'),
    V('床', '床', 'toko, bed, mat'),
    V('たたく', 'たたく', 'tataku, to knock'),
    V('外', '外', 'soto, outside'),
    V('所', '所', 'tokoro, place'),
    V('ください', 'ください', 'kudasai, please, give me'),
    V('そして', 'そして', 'soshite, and, and then'),
  ],
  rules: [
    { n: '1', text: T('{た} (ta) becomes {て} (te); {だ} (da) becomes {で} (de).') },
    { n: '2', text: T('Request: {て} (te) + {ください} (kudasai).') },
    { n: '3', text: T('Action going on or state: {て} (te) + {いる} (iru).') },
  ],
  notes: [
    { label: T('Commands with {なさい} (nasai)'), text: T('{なさい} (nasai) is added to the base of {ます} (masu): {歩きます} (arukimasu) gives {歩きなさい} (arukinasai) "walk!". It is the command of someone with authority, such as parents and teachers.') },
  ],
  examples: [
    { text: '起きて、あなたの床を取りあげ、そして歩きなさい', translit: 'Okite, anata no toko o toriage, soshite arukinasai.', gloss: T('Get up, take up your mat and walk.') },
    { text: '立って、父のところへ帰って', translit: 'Tatte, chichi no tokoro e kaette.', gloss: T('I will get up, go back to my father and…') },
    { text: 'わたしは戸の外に立って、たたいている', translit: 'Watashi wa to no soto ni tatte, tataite iru.', gloss: T('I am standing outside the door, knocking.') },
  ],
  tables: [
    { caption: T('From the dictionary form to て (te)'), head: [T('Dictionary'), T('Past'), T('て (te) form')], rows: [['言う (iu)', '言った (itta)', '言って (itte)'], ['読む (yomu)', '読んだ (yonda)', '読んで (yonde)'], ['書く (kaku)', '書いた (kaita)', '書いて (kaite)'], ['話す (hanasu)', '話した (hanashita)', '話して (hanashite)'], ['見る (miru)', '見た (mita)', '見て (mite)'], ['する (suru)', 'した (shita)', 'して (shite)'], ['来る (kuru)', '来た (kita)', '来て (kite)']] },
  ],
  exercise: { kind: 'choose', prompt: T('The {て} (te) form of {飲む} (nomu) "to drink" is:'), options: [T('飲って (notte)'), T('飲んで (nonde)'), T('飲むて (nomute)')], answer: 1, explanation: T('The past is {飲んだ} (nonda); {だ} (da) becomes {で} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('Put {行く} (iku) "to go" in the form that links actions, in hiragana: ___'), answer: ['いって', '行って'], hint: T('Start from the past, which is irregular.'), explanation: T('The past is {行った} (itta), and {た} (ta) becomes {て} (te).') },
    { kind: 'choose', prompt: T('{起きて歩く} (okite aruku) means:'), options: [T('to walk and then get up'), T('to get up and then walk'), T('to get up without walking')], answer: 1, explanation: T('Verbs linked by {て} (te) follow the order of the events.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: '待ってください (matte kudasai)', b: T('please wait') }, { a: '待っている (matte iru)', b: T('is waiting') }, { a: '待った (matta)', b: T('waited') }, { a: '待たない (matanai)', b: T('does not wait') }], answer: [0, 1, 2, 3], explanation: T('It all comes from the same verb, {待つ} (matsu) "to wait".') },
  ],
};
