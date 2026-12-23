import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Katakana'),
  subtitle: T('イエス (Iesu), パン (pan), パウロ (Pauro)'),
  section: T('Writing'),
  bibleRef: ['JHN.6.35', 'ACT.16.31', 'JHN.1.6'],
  body: C(`{katakana} has the same sounds as {hiragana}, with straighter strokes. For reading the Bible it is precious: it is in almost every proper name.

## When it is used

Names from abroad: {ヨハネ} (Yohane) "John", {マリヤ} (Mariya) "Mary". Words that came from other languages: {パン} (pan) "bread". Sometimes it also gives emphasis.

## The long mark

In {katakana} a long vowel is a line: {ー}. So {モーセ} (Mōse) "Moses", {ローマ} (Rōma) "Rome".

## Adapted names

Japanese has almost no consonant standing alone, so vowels come in: "Christ" becomes {キリスト} (Kirisuto). The l becomes r: {イスラエル} (Isuraeru) "Israel".

## Letters that look alike

Look at the long stroke. In {シ} (shi) and {ン} (n) it goes up, from the bottom. In {ツ} (tsu) and {ソ} (so) it comes down, from the top.

## The middle dot

Between a name and a surname or title there is a dot: {イエス・キリスト} (Iesu Kirisuto) "Jesus Christ".`),
  vocab: [
    V('イエス', 'イエス', 'Iesu, Jesus'),
    V('キリスト', 'キリスト', 'Kirisuto, Christ'),
    V('パン', 'パン', 'pan, bread'),
    V('ヨハネ', 'ヨハネ', 'Yohane, John'),
    V('マリヤ', 'マリヤ', 'Mariya, Mary'),
    V('モーセ', 'モーセ', 'Mōse, Moses'),
    V('パウロ', 'パウロ', 'Pauro, Paul'),
    V('ペテロ', 'ペテロ', 'Petero, Peter'),
    V('イスラエル', 'イスラエル', 'Isuraeru, Israel'),
  ],
  rules: [
    { n: '1', text: T('Bible names are usually in {katakana}.') },
    { n: '2', text: T('Long vowel in {katakana}: {ー}.') },
    { n: '3', text: T('Foreign l becomes r: {パウロ} (Pauro).') },
  ],
  notes: [
    { label: T('From Portuguese to Japanese'), text: T('{パン} (pan) "bread" and {キリスト} (Kirisuto) "Christ" reached Japan through Portuguese, in the 16th century.') },
  ],
  examples: [
    { text: 'わたしが命のパンである', translit: 'Watashi ga inochi no pan de aru.', gloss: T('I am the bread of life.') },
    { text: '主イエスを信じなさい', translit: 'Shu Iesu o shinjinasai.', gloss: T('Believe in the Lord Jesus.') },
    { text: 'その名をヨハネと言った', translit: 'Sono na o Yohane to itta.', gloss: T('His name was John.') },
  ],
  tables: [
    { caption: T('The basic letters, plus ン (n)'), head: [T('Row'), 'a', 'i', 'u', 'e', 'o'], rows: [[T('vowels'), 'ア a', 'イ i', 'ウ u', 'エ e', 'オ o'], ['k', 'カ ka', 'キ ki', 'ク ku', 'ケ ke', 'コ ko'], ['s', 'サ sa', 'シ shi', 'ス su', 'セ se', 'ソ so'], ['t', 'タ ta', 'チ chi', 'ツ tsu', 'テ te', 'ト to'], ['n', 'ナ na', 'ニ ni', 'ヌ nu', 'ネ ne', 'ノ no'], ['h', 'ハ ha', 'ヒ hi', 'フ fu', 'ヘ he', 'ホ ho'], ['m', 'マ ma', 'ミ mi', 'ム mu', 'メ me', 'モ mo'], ['y', 'ヤ ya', '·', 'ユ yu', '·', 'ヨ yo'], ['r', 'ラ ra', 'リ ri', 'ル ru', 'レ re', 'ロ ro'], ['w', 'ワ wa', '·', '·', '·', 'ヲ o']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which name is {パウロ} (Pauro)?'), options: [T('Peter'), T('Paul'), T('Philip')], answer: 1, explanation: T('Foreign l becomes r, and the word gains a vowel at the end.') },
  exercises: [
    { kind: 'fill', prompt: T('Write pan, "bread", in katakana, two letters: ___'), answer: 'パン', hint: T('The first letter carries a small circle.'), explanation: T('{ハ} (ha) with a circle is {パ} (pa); then comes {ン} (n).') },
    { kind: 'choose', prompt: T('What does the line in {モーセ} (Mōse) show?'), options: [T('a pause'), T('a long vowel'), T('plural')], answer: 1, explanation: T('{ー} makes the vowel before it last one more beat.') },
    { kind: 'match', prompt: T('Match the Japanese name with ours.'), pairs: [{ a: 'ヨハネ (Yohane)', b: T('John') }, { a: 'マリヤ (Mariya)', b: T('Mary') }, { a: 'モーセ (Mōse)', b: T('Moses') }, { a: 'ペテロ (Petero)', b: T('Peter') }], answer: [0, 1, 2, 3], explanation: T('The names stay close to the Greek or Hebrew sound, adapted to Japanese syllables.') },
  ],
};
