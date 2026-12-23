import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('When the sound changes and the spelling does not'),
  subtitle: T('합니다, 진리, 좋다, 같이'),
  section: T('Writing'),
  bibleRef: ['JHN.8.32', 'PHP.4.13'],
  body: C(`Korean spells each word in a stable way, but neighboring sounds adjust in speech. The romanization in parentheses shows the sound.

## The consonant moves on

Before a particle or ending with a vowel, the final consonant changes syllable: {책이} (chaegi), {읽어요} (ilgeoyo).

## Nasal sounds

Before {ㄴ} (n) or {ㅁ} (m), a final k becomes ng, t becomes n and p becomes m: {먹는} (meongneun), {믿는} (minneun), {합니다} (hamnida). That is why {합니다} is read with an "m".

## When n and l meet

{ㄴ} (n) and {ㄹ} (l) together usually sound "ll": {진리} (jilli) "truth". After {ㅇ} (ng) or {ㅁ} (m), {ㄹ} sounds "n": {능력} (neungnyeok) "power".

## The letter h

{ㅎ} (h) next to {ㄱ}, {ㄷ}, {ㅂ} or {ㅈ} becomes a puff of air: {좋다} (jota), {대답하다} (daedapada). Before a vowel, at the end of a stem, it disappears: {좋아요} (joayo).

## Before i

{ㄷ} (d) and {ㅌ} (t) before {이} (i) sound "j" and "ch": {같이} (gachi) "together".`),
  vocab: [
    V('능력', '능력', 'power'),
    V('같다', '같다', 'to be the same'),
    V('좋다', '좋다', 'to be good'),
    V('많다', '많다', 'to be many, much'),
    V('독립', '독립', 'independence'),
    V('국민', '국민', 'people of a nation'),
    V('신뢰', '신뢰', 'trust'),
    V('읽는', '읽다', 'who reads'),
    V('끝', '끝', 'end'),
    V('정류장', '정류장', 'bus stop'),
  ],
  rules: [
    { n: '1', text: T('Final k, t, p become ng, n, m before {ㄴ} (n) and {ㅁ} (m).') },
    { n: '2', text: T('{ㄴ} (n) + {ㄹ} (l) usually sounds "ll".') },
    { n: '3', text: T('{ㅎ} (h) gives a puff to the neighboring consonant and disappears before a vowel at the end of a stem.') },
  ],
  notes: [
    { label: T('What the romanization does not show'), text: T('After k, t or p, the next plain consonant comes out tense: {학교} (hakgyo) "school" sounds as if it had {ㄲ} (kk). The official romanization leaves this out. It also treats words separately, while {못 먹어요} (mot meogeoyo) sounds in speech with an "n" at the end of the first one.') },
  ],
  examples: [
    { text: '진리가 너희를 자유케 하리라', translit: 'jilliga neohuireul jayuke harira', gloss: T('The truth will make you free.') },
    { text: '내게 능력 주시는 자 안에서', translit: 'naege neungnyeok jusineun ja aneseo', gloss: T('In the one who gives me power.') },
    { text: '우리 같이 읽읍시다.', translit: 'uri gachi ilgeupsida.', gloss: T('Let us read together.') },
  ],
  tables: [
    { caption: T('What is written and what is heard'), head: [T('Spelling'), T('Sound'), T('What happens')], rows: [['책이', 'chaegi', T('k moves on and sounds g')], ['먹는', 'meongneun', T('k becomes ng')], ['합니다', 'hamnida', T('p becomes m')], ['진리', 'jilli', T('n + l give ll')], ['좋다', 'jota', T('h gives a puff to t')], ['좋아요', 'joayo', T('h disappears')], ['같이', 'gachi', T('t becomes ch')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How is {합니다} read?'), options: [T('hapnida'), T('habnida'), T('hamnida')], answer: 2, explanation: T('The p sound becomes m before {ㄴ} (n).') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hangul, with the correct spelling, the word "truth", heard as "jilli": ___'), answer: '진리', hint: T('The first syllable ends in {ㄴ} (n) in writing.'), explanation: T('It is written {ㄴ} + {ㄹ}, but together they sound "ll": {진리} (jilli).') },
    { kind: 'choose', prompt: T('In which word is {ㅎ} (h) not heard?'), options: [T('하나'), T('하늘'), T('좋아요')], answer: 2, explanation: T('At the end of the stem and before a vowel, {ㅎ} disappears: {좋아요} (joayo). At the start of a word it is heard.') },
    { kind: 'match', prompt: T('Match the spelling with the sound.'), pairs: [{ a: '먹는', b: 'meongneun' }, { a: '믿는', b: 'minneun' }, { a: '같이', b: 'gachi' }, { a: '좋다', b: 'jota' }], answer: [0, 1, 2, 3], explanation: T('The letters stay the same, but each meeting adjusts the sound.') },
  ],
};
