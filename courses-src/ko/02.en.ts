import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The other letters and the final consonant'),
  subtitle: T('빛, 땅, 책'),
  section: T('Writing'),
  bibleRef: ['GEN.1.3', 'JHN.8.12', 'MAT.28.18'],
  body: C(`Three groups of letters are still missing. Almost all of them are built from the ones you already know.

## With a puff of air

{ㅋ} (k), {ㅌ} (t), {ㅍ} (p) and {ㅊ} (ch) come out with a strong puff of air: {포도} (podo) "grape", {친구} (chingu) "friend".

## Double letters

{ㄲ} (kk), {ㄸ} (tt), {ㅃ} (pp), {ㅆ} (ss) and {ㅉ} (jj) come out tense, with no puff: {땅} (ttang) "land, earth". Puff and tension change the word: {달} (dal) is "moon", {딸} (ttal) is "daughter".

## Combined vowels

{ㅐ} (ae) and {ㅔ} (e) sound almost the same in today's speech: {책} (chaek) "book", {세상} (sesang) "world". Others start with a "w", like {ㅘ} (wa) in {왕} (wang) "king".

## The final consonant

The consonant at the bottom is called {받침} (batchim). In that position there are only seven sounds. That is why {빛} (bit) "light" is written with {ㅊ} (ch), but on its own ends in a "t" sound. The air is not released.

If a particle or ending that starts with a vowel follows, the letter gets its sound back and moves to the next syllable: {빛이} (bichi). The spelling does not change.`),
  vocab: [
    V('책', '책', 'book'),
    V('빛', '빛', 'light'),
    V('땅', '땅', 'land, earth'),
    V('친구', '친구', 'friend'),
    V('세상', '세상', 'world'),
    V('왕', '왕', 'king'),
    V('딸', '딸', 'daughter'),
    V('달', '달', 'moon'),
    V('포도', '포도', 'grape'),
    V('떡', '떡', 'rice cake'),
  ],
  rules: [
    { n: '1', text: T('{ㅋ}, {ㅌ}, {ㅍ} and {ㅊ} have a puff of air; the double letters are tense and have none.') },
    { n: '2', text: T('At the end of a syllable there are seven sounds: k, n, t, l, m, p, ng.') },
    { n: '3', text: T('Before a particle or ending with a vowel, the final consonant moves to the next syllable; {ㅇ} (ng) stays where it is.') },
  ],
  notes: [
    { label: T('Bread and {떡} (tteok)'), text: T('In the older Korean Bible, bread appears as {떡} (tteok), the rice cake of the Korean table. Today\'s wheat bread is called {빵} (ppang), a word that came from Portuguese through Japanese.') },
  ],
  examples: [
    { text: '빛이 있으라', translit: 'bichi isseura', gloss: T('Let there be light.') },
    { text: '하늘과 땅', translit: 'haneulgwa ttang', gloss: T('Heaven and earth.') },
    { text: '세상의 빛', translit: 'sesangui bit', gloss: T('The light of the world.') },
  ],
  tables: [
    { caption: T('Plain, with a puff, and double'), head: [T('Plain'), T('With a puff'), T('Double')], rows: [['ㄱ (g, k)', 'ㅋ (k)', 'ㄲ (kk)'], ['ㄷ (d, t)', 'ㅌ (t)', 'ㄸ (tt)'], ['ㅂ (b, p)', 'ㅍ (p)', 'ㅃ (pp)'], ['ㅈ (j)', 'ㅊ (ch)', 'ㅉ (jj)'], ['ㅅ (s)', T('none'), 'ㅆ (ss)']] },
    { caption: T('The seven final sounds'), head: [T('Sound'), T('Letters'), T('Example')], rows: [['k', 'ㄱ, ㅋ, ㄲ', '책 (chaek)'], ['n', 'ㄴ', '산 (san)'], ['t', 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ', '빛 (bit)'], ['l', 'ㄹ', '달 (dal)'], ['m', 'ㅁ', '이름 (ireum)'], ['p', 'ㅂ, ㅍ', '앞 (ap)'], ['ng', 'ㅇ', '땅 (ttang)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{빛} "light", said on its own, ends in which sound?'), options: [T('ch'), T('ng'), T('t')], answer: 2, explanation: T('At the end of a syllable, {ㅊ} (ch) is reduced to a "t" sound: {빛} (bit).') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hangul, in a single block, the word "book" (chaek): ___'), answer: '책', hint: T('The first letter has a puff of air, and the vowel is {ㅐ} (ae).'), explanation: T('{ㅊ} (ch) + {ㅐ} (ae), with {ㄱ} (k) at the bottom.') },
    { kind: 'choose', prompt: T('Which word starts with a tense consonant?'), options: [T('달'), T('포도'), T('딸')], answer: 2, explanation: T('{딸} (ttal) "daughter" starts with the double letter {ㄸ} (tt); {달} (dal) "moon" starts with the plain one.') },
    { kind: 'match', prompt: T('Match the word with its final sound.'), pairs: [{ a: '앞', b: 'p' }, { a: '책', b: 'k' }, { a: '달', b: 'l' }, { a: '왕', b: 'ng' }], answer: [0, 1, 2, 3], explanation: T('{앞} (ap) "front" is written with {ㅍ} (p), but at the end of the syllable the puff disappears.') },
  ],
};
