import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Verb pairs: opening something and opening'),
  subtitle: T('出す (dasu), 出る (deru)'),
  section: T('The verb'),
  bibleRef: ['LUK.15.24', 'JHN.11.43', 'MAT.8.25'],
  body: C(`Many Japanese verbs come in pairs that look alike. One needs an object, that is, something that receives the action. The other tells what happens by itself.

## With an object

Someone does something to a thing, marked with {を} (o): {戸を開ける} (to o akeru) "to open the door".

## Without an object

The thing itself is at the center and takes {が} (ga): {戸が開く} (to ga aku) "the door opens". English often uses the same verb for both; in Japanese the verb is different.

## Other pairs

{出す} (dasu) "to put out" and {出る} (deru) "to go out". {入れる} (ireru) "to put in" and {入る} (hairu) "to enter". {始める} (hajimeru) "to start something" and {始まる} (hajimaru) "to begin". {起こす} (okosu) "to wake someone" and {起きる} (okiru) "to get up".

## A clue

If the verb ends in {す} (su), it nearly always needs an object.

## {を} (o) with a path

With verbs of movement, {を} marks the place you go through or leave: {道を歩く} (michi o aruku) "to walk along the road". There nothing receives the action.`),
  vocab: [
    V('戸', '戸', 'to, door'),
    V('開ける', '開ける', 'akeru, to open something'),
    V('開く', '開く', 'aku, to open by itself'),
    V('出す', '出す', 'dasu, to put out'),
    V('出る', '出る', 'deru, to go out'),
    V('始める', '始める', 'hajimeru, to start something'),
    V('始まる', '始まる', 'hajimaru, to begin'),
    V('起こす', '起こす', 'okosu, to wake someone'),
    V('起きる', '起きる', 'okiru, to get up, to wake up'),
    V('歩く', '歩く', 'aruku, to walk'),
  ],
  rules: [
    { n: '1', text: T('With an object: thing + {を} (o) + verb.') },
    { n: '2', text: T('Without an object: thing + {が} (ga) + the other verb of the pair.') },
    { n: '3', text: T('Verb in {す} (su): nearly always with an object.') },
  ],
  notes: [
    { label: T('Three ways to "see"'), text: T('{見る} (miru) is "to see, to look at" and takes {を} (o). {見える} (mieru) is "to be visible, to be able to see": {山が見える} (yama ga mieru) "the mountain can be seen". {見せる} (miseru) is "to show".') },
  ],
  examples: [
    { text: '祝宴がはじまった', translit: 'Shukuen ga hajimatta.', gloss: T('The feast began.') },
    { text: 'ラザロよ、出てきなさい', translit: 'Razaro yo, dete kinasai.', gloss: T('Lazarus, come out!') },
    { text: 'イエスを起し', translit: 'Iesu o okoshi.', gloss: T('They woke Jesus.') },
    { text: '戸を開ける。戸が開く。', translit: 'To o akeru. To ga aku.', gloss: T('Someone opens the door. The door opens.') },
  ],
  tables: [
    { caption: T('Verb pairs'), head: [T('With を (o)'), T('Meaning'), T('With が (ga)'), T('Meaning')], rows: [['開ける (akeru)', T('to open something'), '開く (aku)', T('to open')], ['出す (dasu)', T('to put out'), '出る (deru)', T('to go out')], ['入れる (ireru)', T('to put in'), '入る (hairu)', T('to enter')], ['始める (hajimeru)', T('to start something'), '始まる (hajimaru)', T('to begin')], ['起こす (okosu)', T('to wake someone'), '起きる (okiru)', T('to get up')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the child goes out"?'), options: [T('子供を出す (kodomo o dasu)'), T('子供が出す (kodomo ga dasu)'), T('子供が出る (kodomo ga deru)')], answer: 2, explanation: T('The child makes the movement and nothing receives the action: {出る} (deru) with {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('"To put the water out": {水} (mizu) ___ {出す} (dasu). One hiragana letter.'), answer: 'を', hint: T('The verb ends in {す} (su).'), explanation: T('{出す} (dasu) needs an object, and the object takes {を} (o).') },
    { kind: 'choose', prompt: T('How do you say "the feast began"? {祝宴} (shukuen) is "feast".'), options: [T('祝宴が始めた (shukuen ga hajimeta)'), T('祝宴を始まった (shukuen o hajimatta)'), T('祝宴が始まった (shukuen ga hajimatta)')], answer: 2, explanation: T('The feast begins by itself: {始まる} (hajimaru) with {が} (ga).') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: '開ける (akeru)', b: T('to open something') }, { a: '開く (aku)', b: T('to open by itself') }, { a: '入れる (ireru)', b: T('to put in') }, { a: '入る (hairu)', b: T('to enter') }], answer: [0, 1, 2, 3], explanation: T('In each pair, the first one needs an object with {を} (o).') },
  ],
};
