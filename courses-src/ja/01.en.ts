import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('The three scripts'),
  subtitle: T('神 (kami), かみ (kami), イエス (Iesu)'),
  section: T('Writing'),
  bibleRef: ['1JN.4.8', 'JHN.14.6'],
  body: C(`Japanese mixes three scripts in the same sentence. Look at {イエスは神の子です} (Iesu wa Kami no ko desu) "Jesus is the Son of God".

## Which does what

{katakana} writes names and words from abroad: {イエス} (Iesu) "Jesus". {kanji} writes ideas: {神} (kami) "God", {子} (ko) "child, son". {hiragana}, with its curved strokes, writes the small linking words and the endings: {は} (wa), {の} (no), {です} (desu) "is".

## No spaces

Words are written together. The change from one script to another helps you see where each word begins.

## Beats

Each {hiragana} or {katakana} letter usually counts as one beat, all of the same length. {ことば} (kotoba) "word" has three: ko, to, ba.

## The sounds

There are five vowels: a as in "father", i as in "machine", u as in "rule", e as in "met", o as in "more", all short. A line on top marks a long vowel, which lasts two beats: {とお} (tō) "ten". The r is a light tap, like the tt in American "butter".

## Romaji

Writing Japanese with our letters is called romaji. Here it comes in parentheses, next to the Japanese.`),
  vocab: [
    V('神', '神', 'kami, God'),
    V('子', '子', 'ko, child, son'),
    V('人', '人', 'hito, person'),
    V('言葉', '言葉', 'kotoba, word'),
    V('愛', '愛', 'ai, love'),
    V('道', '道', 'michi, way, road'),
    V('光', '光', 'hikari, light'),
    V('命', '命', 'inochi, life'),
  ],
  rules: [
    { n: '1', text: T('{hiragana}: small linking words and endings.') },
    { n: '2', text: T('{katakana}: names and words from abroad.') },
    { n: '3', text: T('{kanji}: the core meaning of many words.') },
  ],
  notes: [
    { label: T('One letter, two sounds'), text: T('{は} is read ha inside words. When it is the small word that marks what the sentence is about, it is read wa: {神は} (Kami wa) "as for God".') },
  ],
  examples: [
    { text: '神は愛である', translit: 'Kami wa ai de aru.', gloss: T('God is love.') },
    { text: 'わたしは道であり', translit: 'Watashi wa michi de ari.', gloss: T('I am the way.') },
    { text: 'イエスは神の子です。', translit: 'Iesu wa Kami no ko desu.', gloss: T('Jesus is the Son of God.') },
  ],
  tables: [
    { caption: T('The three scripts'), head: [T('Script'), T('Example'), T('Main use')], rows: [['hiragana', 'の (no), です (desu)', T('linking words and endings')], ['katakana', 'イエス (Iesu)', T('names and words from abroad')], ['kanji', '神 (kami), 子 (ko)', T('core meaning')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {イエスは神の子です} (Iesu wa Kami no ko desu), what is in {katakana}?'), options: [T('神 (kami)'), T('イエス (Iesu)'), T('です (desu)')], answer: 1, explanation: T('{イエス} (Iesu) is a name from abroad, so it goes in {katakana}.') },
  exercises: [
    { kind: 'fill', prompt: T('Copy the kanji for "God", read kami: ___'), answer: ['神', 'かみ'], hint: T('A single kanji, the first word of the vocabulary.'), explanation: T('{神} (kami) is the kanji for "God" in Japanese Bibles.') },
    { kind: 'choose', prompt: T('How many beats does {ことば} (kotoba) have?'), options: [T('2'), T('3'), T('6')], answer: 1, explanation: T('There are three {hiragana} letters: ko, to, ba.') },
    { kind: 'match', prompt: T('Match the kanji with its meaning.'), pairs: [{ a: '神 (kami)', b: T('God') }, { a: '道 (michi)', b: T('way') }, { a: '光 (hikari)', b: T('light') }, { a: '命 (inochi)', b: T('life') }], answer: [0, 1, 2, 3], explanation: T('These are four central words in the Gospel of John.') },
  ],
};
