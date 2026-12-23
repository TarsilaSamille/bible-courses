import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Hiragana'),
  subtitle: T('あ (a), い (i), う (u), え (e), お (o)'),
  section: T('Writing'),
  bibleRef: ['JHN.1.5'],
  body: C(`{hiragana} has 46 basic letters. Each one is a vowel, a consonant with a vowel, or the sound {ん} (n).

## Read by rows

The table follows the order a, i, u, e, o. In the k row: {か} (ka), {き} (ki), {く} (ku), {け} (ke), {こ} (ko). Four letters are not what you would expect: {し} (shi), {ち} (chi), {つ} (tsu), {ふ} (fu). The ch is as in "cheese".

## Two small strokes and a small circle

Two small strokes make the sound voiced: {か} (ka) becomes {が} (ga), {さ} (sa) becomes {ざ} (za), {た} (ta) becomes {だ} (da), {は} (ha) becomes {ば} (ba). The circle makes p: {ぱ} (pa).

## Small letters

Small {ゃ}, {ゅ}, {ょ} join the letter before them: {しゅ} (shu) is a single beat. Small {っ} is a pause that doubles the consonant: {まって} (matte) "wait".

## Long vowels

Long o is usually written with {う}: {とうさん} (tōsan) "dad". In some words it is written with {お}: {おおきい} (ōkii) "big".

## Three special letters

As particles, that is, small words that show what a noun is doing, {は} is read wa, {へ} is read e, {を} is read o.`),
  vocab: [
    V('やみ', 'やみ', 'yami, darkness'),
    V('わたし', 'わたし', 'watashi, I'),
    V('あなた', 'あなた', 'anata, you'),
    V('すべて', 'すべて', 'subete, all'),
    V('ここ', 'ここ', 'koko, here'),
    V('はじめ', 'はじめ', 'hajime, beginning'),
    V('しるし', 'しるし', 'shirushi, sign'),
    V('めぐみ', 'めぐみ', 'megumi, grace'),
  ],
  rules: [
    { n: '1', text: T('The order of the vowels is a, i, u, e, o.') },
    { n: '2', text: T('Two small strokes: {か} (ka) becomes {が} (ga).') },
    { n: '3', text: T('As particles: {は} (wa), {へ} (e), {を} (o).') },
  ],
  notes: [
    { label: T('E followed by i'), text: T('{えい} usually sounds like a long e: {せんせい} (sensei) "teacher". In romaji we keep ei.') },
  ],
  examples: [
    { text: 'やみの中に輝いている', translit: 'Yami no naka ni kagayaite iru.', gloss: T('It shines in the darkness.') },
    { text: 'かみ、しゅ、ひかり', translit: 'kami, shu, hikari.', gloss: T('God, Lord, light.') },
    { text: 'めぐみ、まこと、しるし', translit: 'megumi, makoto, shirushi.', gloss: T('Grace, truth, sign.') },
  ],
  tables: [
    { caption: T('The basic letters, plus ん (n)'), head: [T('Row'), 'a', 'i', 'u', 'e', 'o'], rows: [[T('vowels'), 'あ a', 'い i', 'う u', 'え e', 'お o'], ['k', 'か ka', 'き ki', 'く ku', 'け ke', 'こ ko'], ['s', 'さ sa', 'し shi', 'す su', 'せ se', 'そ so'], ['t', 'た ta', 'ち chi', 'つ tsu', 'て te', 'と to'], ['n', 'な na', 'に ni', 'ぬ nu', 'ね ne', 'の no'], ['h', 'は ha', 'ひ hi', 'ふ fu', 'へ he', 'ほ ho'], ['m', 'ま ma', 'み mi', 'む mu', 'め me', 'も mo'], ['y', 'や ya', '·', 'ゆ yu', '·', 'よ yo'], ['r', 'ら ra', 'り ri', 'る ru', 'れ re', 'ろ ro'], ['w', 'わ wa', '·', '·', '·', 'を o']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you read {しゅ}, "Lord"?'), options: [T('shu'), T('shiyu'), T('su')], answer: 0, explanation: T('Small {ゅ} joins {し} (shi) and makes a single beat.') },
  exercises: [
    { kind: 'fill', prompt: T('Write kami in hiragana, two letters: ___'), answer: 'かみ', hint: T('Look for one in the k row and the other in the m row.'), explanation: T('{か} (ka) plus {み} (mi) gives {かみ} (kami).') },
    { kind: 'choose', prompt: T('As a particle, {は} is read:'), options: [T('wa'), T('ha'), T('ba')], answer: 0, explanation: T('Inside words it is ha; as a particle it is wa.') },
    { kind: 'match', prompt: T('Match the letter with its sound.'), pairs: [{ a: 'し', b: 'shi' }, { a: 'ち', b: 'chi' }, { a: 'つ', b: 'tsu' }, { a: 'ふ', b: 'fu' }], answer: [0, 1, 2, 3], explanation: T('These are the four letters that break the pattern of their row.') },
  ],
};
