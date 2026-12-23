import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('What a kanji is'),
  subtitle: T('木 (ki), 林 (hayashi), 森 (mori)'),
  section: T('Kanji'),
  bibleRef: ['MAT.5.14', 'GEN.1.2'],
  body: C(`A {kanji} is a drawing that carries a meaning. Its reading, that is, its sound, is learned together with each word.

## Simple drawings

Some came from pictures: {山} (yama) "mountain", {木} (ki) "tree", {口} (kuchi) "mouth", {日} (hi) "sun, day".

## Drawings put together

Two trees make {林} (hayashi) "grove"; three make {森} (mori) "forest".

## Clues inside the kanji

Many kanji have one part that gives the theme and another that recalls a sound. The three drops {氵} speak of water, as in {海} (umi) "sea". The part {言} speaks of words, as in {話す} (hanasu) "to speak". The clue helps, but it does not guarantee the meaning.

## Kanji with a tail

In verbs, the end of the word is written in {hiragana}: {信じる} (shinjiru) "to believe". That tail is what changes when the verb changes.

## Small letters above

Many Bibles put the reading in small {hiragana} next to the kanji. This help is called {ふりがな} (furigana).`),
  vocab: [
    V('山', '山', 'yama, mountain'),
    V('木', '木', 'ki, tree'),
    V('林', '林', 'hayashi, grove'),
    V('口', '口', 'kuchi, mouth'),
    V('日', '日', 'hi, sun, day'),
    V('海', '海', 'umi, sea'),
    V('水', '水', 'mizu, water'),
    V('町', '町', 'machi, town'),
    V('話す', '話す', 'hanasu, to speak'),
    V('信じる', '信じる', 'shinjiru, to believe'),
  ],
  rules: [
    { n: '1', text: T('The kanji gives the meaning; the reading is learned with the word.') },
    { n: '2', text: T('One part of a kanji can point to the theme: {氵} is water.') },
    { n: '3', text: T('The tail in {hiragana} shows the ending of the verb.') },
  ],
  notes: [
    { label: T('How many there are'), text: T('The official list for everyday use has 2136 kanji. Start with those that come back most in your text: {神} (kami) "God", {人} (hito) "person", {言う} (iu) "to say".') },
  ],
  examples: [
    { text: '山の上にある町', translit: 'Yama no ue ni aru machi.', gloss: T('A town that is on top of a mountain.') },
    { text: '水のおもて', translit: 'Mizu no omote.', gloss: T('The surface of the water.') },
    { text: '木、林、森', translit: 'ki, hayashi, mori.', gloss: T('Tree, grove, forest.') },
  ],
  tables: [
    { caption: T('Parts that give the theme'), head: [T('Part'), T('Theme'), T('Example')], rows: [['氵', T('water'), T('海 (umi) sea')], ['言', T('word'), T('話す (hanasu) to speak')], ['木', T('tree'), T('林 (hayashi) grove')], ['亻', T('person'), T('信じる (shinjiru) to believe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('The part {氵}, on the left of {海} (umi), points to which theme?'), options: [T('tree'), T('word'), T('water')], answer: 2, explanation: T('The three drops appear in kanji connected with water.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the kanji for "grove", read hayashi: ___'), answer: ['林', 'はやし'], hint: T('A single kanji: the same drawing appears twice.'), explanation: T('{林} (hayashi) puts two trees, {木} (ki), together.') },
    { kind: 'choose', prompt: T('In {信じる} (shinjiru), which part changes when the verb changes?'), options: [T('the kanji'), T('neither'), T('the end in hiragana')], answer: 2, explanation: T('The kanji stays fixed and keeps the meaning; the tail carries the ending.') },
    { kind: 'match', prompt: T('Match the kanji with its meaning.'), pairs: [{ a: '山 (yama)', b: T('mountain') }, { a: '口 (kuchi)', b: T('mouth') }, { a: '海 (umi)', b: T('sea') }, { a: '日 (hi)', b: T('sun, day') }], answer: [0, 1, 2, 3], explanation: T('{山}, {口} and {日} came from pictures; {海} has the water part.') },
  ],
};
