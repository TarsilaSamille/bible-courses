import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The first particles'),
  subtitle: T('은/는, 이/가, 을/를'),
  section: T('Particles'),
  bibleRef: ['JHN.3.16', 'JHN.8.12'],
  body: C(`In Korean, a syllable attached to the end of the noun shows its role in the sentence. That syllable is called a particle.

## Three roles

{은/는} (eun/neun) marks the topic, what we are talking about. {이/가} (i/ga) marks the subject, who acts or what exists. {을/를} (eul/reul) marks the object, what receives the action.

## Why two forms

The choice depends only on the last sound of the noun. After a consonant: {은}, {이}, {을}. After a vowel: {는}, {가}, {를}. So {물이 있어요} (muri isseoyo) "there is water", but {나무가 있어요} (namuga isseoyo) "there is a tree". The meaning of the particle is the same.

## All together

The particle is written attached to the noun. {저는 책을 읽어요} (jeoneun chaegeul ilgeoyo) "I read a book" has two: {저는} is the topic and {책을} is the object.

## No article and no gender

Korean has no "the" and no "a", and nouns are neither masculine nor feminine. {책} (chaek) can be "a book", "the book" or even "books". The context decides.`),
  vocab: [
    V('물', '물', 'water'),
    V('사람', '사람', 'person'),
    V('하나님', '하나님', 'God'),
    V('저', '저', 'I (humble)'),
    V('있어요', '있다', 'there is, exists'),
    V('읽어요', '읽다', 'reads'),
    V('좋아요', '좋다', 'is good'),
    V('집', '집', 'house'),
    V('말씀', '말씀', 'word (respectful)'),
    V('사랑', '사랑', 'love'),
  ],
  rules: [
    { n: '1', text: T('After a consonant: {은}, {이}, {을}.') },
    { n: '2', text: T('After a vowel: {는}, {가}, {를}.') },
    { n: '3', text: T('The particle comes after the noun, with no space.') },
  ],
  notes: [
    { label: T('Topic or subject?'), text: T('In translation, {은/는} and {이/가} can give the same sentence. For now, read {은/는} as "as for…" and {이/가} as who acts or what there is.') },
  ],
  examples: [
    { text: '물이 좋아요.', translit: 'muri joayo.', gloss: T('The water is good.') },
    { text: '하나님이 세상을 이처럼 사랑하사', translit: 'hananimi sesangeul icheoreom saranghasa', gloss: T('God so loved the world.') },
    { text: '나는 세상의 빛이니', translit: 'naneun sesangui bichini', gloss: T('I am the light of the world.') },
  ],
  tables: [
    { caption: T('The three particles'), head: [T('Role'), T('After a consonant'), T('After a vowel')], rows: [[T('topic'), '책은 (chaegeun)', '나무는 (namuneun)'], [T('subject'), '책이 (chaegi)', '나무가 (namuga)'], [T('object'), '책을 (chaegeul)', '나무를 (namureul)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the subject form of {친구} (chingu) "friend"?'), options: [T('친구가'), T('친구이'), T('친구를')], answer: 0, explanation: T('{친구} (chingu) ends in a vowel, so it takes {가}. {를} would mark the object.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "person" with the subject particle: ___ 있어요 ("there is a person").'), answer: '사람이', hint: T('The noun {사람} (saram) ends in a consonant.'), explanation: T('After a consonant, the subject particle is {이}: {사람이} (sarami).') },
    { kind: 'choose', prompt: T('In {저는 책을 읽어요} (jeoneun chaegeul ilgeoyo), what is the role of {책을}?'), options: [T('object'), T('topic'), T('subject')], answer: 0, explanation: T('{을} marks what receives the action: the book is read.') },
    { kind: 'match', prompt: T('Match the noun with its object form.'), pairs: [{ a: '물', b: '물을' }, { a: '바다', b: '바다를' }, { a: '집', b: '집을' }, { a: '나라', b: '나라를' }], answer: [0, 1, 2, 3], explanation: T('{물} (mul) and {집} (jip) end in a consonant and take {을}; {바다} (bada) and {나라} (nara) end in a vowel and take {를}.') },
  ],
};
