import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Hangul: letters that form blocks'),
  subtitle: T('나무, 바다, 하늘'),
  section: T('Writing'),
  bibleRef: ['JHN.1.6', 'JHN.10.11'],
  body: C(`Hangul is the Korean alphabet. The letters do not stand in a row: they join into blocks, and each block is one syllable. {나무} (namu) "tree" has two blocks: {나} (na) and {무} (mu).

## What is in each block

Every block has a consonant at the start and a vowel. Many also have a consonant at the bottom: {산} (san) "mountain" is {ㅅ} (s) + {ㅏ} (a) + {ㄴ} (n).

## Where the vowel goes

An upright vowel, such as {ㅏ} (a), {ㅓ} (eo) and {ㅣ} (i), goes to the right of the consonant. A flat vowel, such as {ㅗ} (o), {ㅜ} (u) and {ㅡ} (eu), goes under it: {소} (so) "ox, cow".

## Two new vowels

{ㅓ} (eo) is a single vowel, between the "o" of "song" and the "u" of "sun". {ㅡ} (eu) is also a single vowel: say "oo" with the lips spread, not rounded.

## The circle

At the start of the block, {ㅇ} has no sound; it only fills the place of the consonant: {아이} (ai) "child". At the bottom it sounds like the "ng" of "song": {강} (gang) "river".`),
  vocab: [
    V('나무', '나무', 'tree'),
    V('바다', '바다', 'sea'),
    V('산', '산', 'mountain'),
    V('강', '강', 'river'),
    V('하늘', '하늘', 'sky, heaven'),
    V('아이', '아이', 'child'),
    V('나라', '나라', 'country, kingdom'),
    V('아버지', '아버지', 'father'),
    V('어머니', '어머니', 'mother'),
    V('이름', '이름', 'name'),
  ],
  rules: [
    { n: '1', text: T('One block is one syllable: consonant + vowel, with or without a consonant at the bottom.') },
    { n: '2', text: T('An upright vowel goes to the right; a flat vowel goes underneath.') },
    { n: '3', text: T('{ㅇ} is silent at the start of the block and sounds "ng" at the bottom.') },
  ],
  notes: [
    { label: T('One more stroke'), text: T('A second short stroke on the vowel adds a "y" before it: {ㅏ} (a) becomes {ㅑ} (ya), {ㅓ} (eo) becomes {ㅕ} (yeo), {ㅗ} (o) becomes {ㅛ} (yo), {ㅜ} (u) becomes {ㅠ} (yu).') },
  ],
  examples: [
    { text: '나는 선한 목자라', translit: 'naneun seonhan mokjara', gloss: T('I am the good shepherd.') },
    { text: '이름은 요한이라', translit: 'ireumeun yohanira', gloss: T('The name is John.') },
    { text: '우리 아버지', translit: 'uri abeoji', gloss: T('Our father.') },
  ],
  tables: [
    { caption: T('The plain consonants'), head: [T('Letter'), T('Sound'), T('Word')], rows: [['ㄱ', 'g, k', '강 (gang)'], ['ㄴ', 'n', '나무 (namu)'], ['ㄷ', 'd, t', '다리 (dari)'], ['ㄹ', 'r, l', '나라 (nara)'], ['ㅁ', 'm', '물 (mul)'], ['ㅂ', 'b, p', '바다 (bada)'], ['ㅅ', 's', '산 (san)'], ['ㅇ', T('silent, ng'), '아이 (ai)'], ['ㅈ', 'j', '자리 (jari)'], ['ㅎ', 'h', '하늘 (haneul)']] },
    { caption: T('The ten basic vowels'), head: [T('Plain'), T('With one more stroke')], rows: [['ㅏ (a)', 'ㅑ (ya)'], ['ㅓ (eo)', 'ㅕ (yeo)'], ['ㅗ (o)', 'ㅛ (yo)'], ['ㅜ (u)', 'ㅠ (yu)'], ['ㅡ (eu)', T('none')], ['ㅣ (i)', T('none')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How many syllables does {아버지} "father" have?'), options: [T('two'), T('three'), T('six')], answer: 1, explanation: T('Each block is one syllable, and {아버지} (abeoji) has three blocks.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hangul the word read "nara", meaning "country": ___'), answer: '나라', hint: T('There are two blocks, both with {ㅏ} (a) on the right.'), explanation: T('{ㄴ} (n) + {ㅏ} (a) makes the first block and {ㄹ} (r) + {ㅏ} (a) makes the second.') },
    { kind: 'choose', prompt: T('In {강} "river", what sound does {ㅇ} have?'), options: [T('none'), T('ng'), T('o')], answer: 1, explanation: T('The circle is at the bottom, at the end of the syllable, and there it sounds "ng": {강} (gang).') },
    { kind: 'match', prompt: T('Match the block with its reading.'), pairs: [{ a: '너', b: 'neo' }, { a: '노', b: 'no' }, { a: '누', b: 'nu' }, { a: '느', b: 'neu' }], answer: [0, 1, 2, 3], explanation: T('The consonant is the same; only the vowel changes.') },
  ],
};
