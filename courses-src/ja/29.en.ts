import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Still and already'),
  subtitle: T('まだ (mada), もう (mō)'),
  section: T('Adverbs'),
  bibleRef: ['JHN.2.4', 'ROM.5.8', 'MAT.28.6', 'REV.21.6'],
  body: C(`{まだ} (mada) and {もう} (mō) change their translation according to whether the verb is affirmative or negative.

## {まだ} (mada): nothing has changed

With an affirmative it is "still": {まだいます} (mada imasu) "is still here". With a negative it is "not yet": {まだ来ていません} (mada kite imasen) "has not come yet".

## {もう} (mō): something has changed

With an affirmative it is "already": {もう来ました} (mō kimashita) "has already come". With a negative it is "no longer": {もういません} (mō imasen) "is no longer here".

## The form of the verb

For "has not happened yet" you use {ていない} (te inai) or {ていません} (te imasen), not the past: {まだ食べていません} (mada tabete imasen) "I have not eaten yet". Japanese describes the state now.

## Formal relatives

{すでに} (sude ni) is "already", and {もはや} (mohaya) with a negative is "no longer". They appear often in the Bible.

## A trick

Ask whether the situation has changed. If it is still the same, {まだ}. If it has changed, {もう}.`),
  vocab: [
    V('まだ', 'まだ', 'mada, still, yet'),
    V('もう', 'もう', 'mō, already'),
    V('すでに', 'すでに', 'sude ni, already (formal)'),
    V('もはや', 'もはや', 'mohaya, no longer (formal, with a negative)'),
    V('罪人', '罪人', 'tsumibito, sinner'),
    V('死', '死', 'shi, death'),
    V('事', '事', 'koto, matter, thing'),
    V('成る', '成る', 'naru, to come about'),
  ],
  rules: [
    { n: '1', text: T('{まだ} (mada) + negative: "not yet".') },
    { n: '2', text: T('{もう} (mō) + negative: "no longer".') },
    { n: '3', text: T('"Not yet" needs {ていない} (te inai), not the past.') },
  ],
  notes: [
    { label: T('{もう} (mō) with a number'), text: T('Before a number, {もう} (mō) means "more": {もう一つ} (mō hitotsu) "one more".') },
  ],
  examples: [
    { text: 'わたしの時は、まだきていません', translit: 'Watashi no toki wa, mada kite imasen.', gloss: T('My hour has not come yet.') },
    { text: 'まだ罪人であった時', translit: 'mada tsumibito de atta toki', gloss: T('When we were still sinners.') },
    { text: 'もうここにはおられない', translit: 'Mō koko ni wa orarenai.', gloss: T('He is no longer here.') },
    { text: '事はすでに成った', translit: 'Koto wa sude ni natta.', gloss: T('It is already done.') },
  ],
  tables: [
    { caption: T('Four combinations'), head: [T('Adverb'), T('With an affirmative'), T('With a negative')], rows: [['まだ (mada)', T('still'), T('not yet')], ['もう (mō)', T('already'), T('no longer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "I have not eaten yet"?'), options: [T('もう食べました (mō tabemashita)'), T('もう食べません (mō tabemasen)'), T('まだ食べていません (mada tabete imasen)')], answer: 2, explanation: T('{まだ} (mada) with {ていません} (te imasen) says that the situation has not changed yet.') },
  exercises: [
    { kind: 'fill', prompt: T('"Is no longer here", everyday word: ___ {ここにいません} (koko ni imasen). Two hiragana letters.'), answer: 'もう', hint: T('The situation has changed: before, it was here.'), explanation: T('{もう} (mō) with a negative is "no longer"; {まだ} (mada) would be "not yet".') },
    { kind: 'choose', prompt: T('In John 2:4, {まだきていません} (mada kite imasen) says that the hour:'), options: [T('has already come'), T('has already passed'), T('has not come yet')], answer: 2, explanation: T('{まだ} (mada) with a negative is "not yet".') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: 'まだいます (mada imasu)', b: T('is still here') }, { a: 'まだ来ていません (mada kite imasen)', b: T('has not come yet') }, { a: 'もう来ました (mō kimashita)', b: T('has already come') }, { a: 'もういません (mō imasen)', b: T('is no longer here') }], answer: [0, 1, 2, 3], explanation: T('Look at two things: the adverb and whether the verb is negative.') },
  ],
};
