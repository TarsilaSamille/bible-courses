import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('The essential verbs in the present'),
  subtitle: T('가요, 와요, 먹어요, 해요'),
  section: T('The verb'),
  bibleRef: ['JHN.1.39'],
  body: C(`In the dictionary, the verb ends in {-다} (-da): {가다} (gada) "go", {먹다} (meokda) "eat". Take away {-다} and you have the stem, the part that receives the endings.

## The polite present

In conversation, the most useful ending is {-아요} (-ayo) or {-어요} (-eoyo). If the last vowel of the stem is {ㅏ} (a) or {ㅗ} (o), use {-아요}: {앉다} (anda) "sit down" gives {앉아요} (anjayo). With the other vowels, use {-어요}: {먹다} gives {먹어요} (meogeoyo).

## Vowels that merge

In these verbs, with no final consonant, the stem merges with the ending: {가다} gives {가요} (gayo), {오다} (oda) "come" gives {와요} (wayo), {보다} (boda) "see" gives {봐요} (bwayo).

## The verb "do"

{하다} (hada) "do" gives {해요} (haeyo). Many verbs are a noun + {하다}: {사랑하다} (saranghada) "love", {기도하다} (gidohada) "pray".

## One form for everyone

The verb does not change with the person. {가요} can be "I go", "you go" or "they go". The same form, with the voice rising at the end, makes the question: {가요?}.`),
  vocab: [
    V('가다', '가다', 'to go'),
    V('오다', '오다', 'to come'),
    V('보다', '보다', 'to see'),
    V('먹다', '먹다', 'to eat'),
    V('하다', '하다', 'to do'),
    V('있다', '있다', 'to exist, be, have'),
    V('읽다', '읽다', 'to read'),
    V('앉다', '앉다', 'to sit down'),
    V('사랑하다', '사랑하다', 'to love'),
    V('기도하다', '기도하다', 'to pray'),
    V('믿다', '믿다', 'to believe'),
  ],
  rules: [
    { n: '1', text: T('Stem with {ㅏ} (a) or {ㅗ} (o): {-아요}. With another vowel: {-어요}.') },
    { n: '2', text: T('{하다} gives {해요}, in compound verbs too.') },
    { n: '3', text: T('The verb is the same for every person.') },
  ],
  notes: [
    { label: T('{있다} has several meanings'), text: T('{책이 있어요} (chaegi isseoyo) can be "there is a book" or "I have a book". Korean expresses having as existing: for me, a book exists.') },
  ],
  examples: [
    { text: '저는 바다를 봐요.', translit: 'jeoneun badareul bwayo.', gloss: T('I see the sea.') },
    { text: '친구가 빵을 먹어요.', translit: 'chinguga ppangeul meogeoyo.', gloss: T('The friend eats bread.') },
    { text: '와 보라', translit: 'wa bora', gloss: T('Come and see.') },
    { text: '우리는 하나님을 사랑해요.', translit: 'urineun hananimeul saranghaeyo.', gloss: T('We love God.') },
  ],
  tables: [
    { caption: T('From the dictionary to conversation'), head: [T('Dictionary'), T('Polite present'), T('Meaning')], rows: [['가다 (gada)', '가요 (gayo)', T('go')], ['오다 (oda)', '와요 (wayo)', T('come')], ['보다 (boda)', '봐요 (bwayo)', T('see')], ['앉다 (anda)', '앉아요 (anjayo)', T('sit down')], ['먹다 (meokda)', '먹어요 (meogeoyo)', T('eat')], ['읽다 (ikda)', '읽어요 (ilgeoyo)', T('read')], ['하다 (hada)', '해요 (haeyo)', T('do')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the polite present of {오다} (oda) "come"?'), options: [T('와요'), T('오요'), T('오어요')], answer: 0, explanation: T('{ㅗ} (o) calls for {-아요} (-ayo), and the two vowels merge: {와요} (wayo).') },
  exercises: [
    { kind: 'fill', prompt: T('Put {믿다} (mitda) "believe" in the polite present, with {-아요} (-ayo) or {-어요} (-eoyo): 저는 하나님을 ___.'), answer: '믿어요', hint: T('The vowel of the stem is {ㅣ} (i).'), explanation: T('{ㅣ} (i) is neither {ㅏ} (a) nor {ㅗ} (o), so the ending is {-어요} (-eoyo): {믿어요} (mideoyo).') },
    { kind: 'choose', prompt: T('What changes in {가요} (gayo) when the subject goes from "I" to "they"?'), options: [T('nothing'), T('the ending'), T('the stem')], answer: 0, explanation: T('The Korean verb does not agree with the person.') },
    { kind: 'match', prompt: T('Match the dictionary verb with its polite present.'), pairs: [{ a: '보다', b: '봐요' }, { a: '하다', b: '해요' }, { a: '읽다', b: '읽어요' }, { a: '가다', b: '가요' }], answer: [0, 1, 2, 3], explanation: T('{보다} (boda) and {가다} (gada) merge with {-아요} (-ayo), {읽다} (ikda) takes {-어요} (-eoyo) and {하다} (hada) has its own form.') },
  ],
};
