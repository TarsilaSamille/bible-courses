import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Pronouns and demonstratives'),
  subtitle: T('我 · 你 · 他 · 这 · 那'),
  section: T('Pronouns and questions'),
  bibleRef: ['JHN.8.12', 'JHN.1.2', 'MAT.5.13'],
  body: C(`The pronouns are few and do not change form. {我} (wǒ) serves for "I" and for "me"; {他} (tā) serves for "he" and "him".

## The persons

{我} (wǒ) "I", {你} (nǐ) "you", {他} (tā) "he", {她} (tā) "she", {它} (tā) "it" (thing or animal). The last three sound the same and differ only in writing. {您} (nín) is the respectful "you" of modern speech.

## The plural

Add {们} (men): {我们} (wǒmen) "we", {你们} (nǐmen) "you" (several), {他们} (tāmen) "they". After a noun {们} (men) goes with people, not with things, and it is not used together with a number: {两个人} (liǎng gè rén), without {们} (men).

## This and that

{这} (zhè) is "this" and {那} (nà) is "that". They come before the classifier, and the classifier before the noun: {这个人} (zhège rén) "this person", {那本书} (nà běn shū) "that book". With {些} (xiē) it becomes plural: {这些人} (zhèxiē rén) "these people".

In the Bible the classifier may be missing: {这道} (zhè dào) "this Word", {那光} (nà guāng) "that light".

## Here and there

{这里} (zhèlǐ) is "here" and {那里} (nàlǐ) is "there".`),
  vocab: [
    V('我', '我', 'I, me (wǒ)'),
    V('你', '你', 'you (nǐ)'),
    V('他', '他', 'he, him (tā)'),
    V('她', '她', 'she, her (tā)'),
    V('我们', '我们', 'we, us (wǒmen)'),
    V('你们', '你们', 'you (several) (nǐmen)'),
    V('他们', '他们', 'they, them (tāmen)'),
    V('她们', '她们', 'they, them (fem.) (tāmen)'),
    V('自己', '自己', 'oneself (zìjǐ)'),
    V('这', '这', 'this (zhè)'),
    V('那', '那', 'that (nà)'),
    V('这里', '这里', 'here (zhèlǐ)'),
    V('光', '光', 'light (guāng)'),
  ],
  rules: [
    { n: '1', text: T('A pronoun has the same form as subject and as object.') },
    { n: '2', text: T('{这} (zhè) or {那} (nà) + classifier + noun.') },
    { n: '3', text: T('{们} (men) marks the plural of pronouns and of people, with no number beside it.') },
  ],
  notes: [
    { label: T('God and animals'), text: T('The Union Version in simplified characters also uses {他} (tā) for God. For animals this edition writes {牠} (tā), read the same way.') },
  ],
  examples: [
    { text: '这道太初与神同在。', translit: 'Zhè Dào tàichū yǔ Shén tóng zài.', gloss: T('This Word was with God in the beginning.') },
    { text: '我是世界的光。', translit: 'Wǒ shì shìjiè de guāng.', gloss: T('I am the light of the world.') },
    { text: '你们是世上的盐。', translit: 'Nǐmen shì shìshàng de yán.', gloss: T('You are the salt of the earth.') },
    { text: '我爱这本书。', translit: 'Wǒ ài zhè běn shū.', gloss: T('I love this book.') },
  ],
  tables: [
    { caption: T('Personal pronouns'), head: [T('Person'), 'Singular', 'Plural'], rows: [[T('1st'), '我 (wǒ)', '我们 (wǒmen)'], [T('2nd'), '你 (nǐ)', '你们 (nǐmen)'], [T('3rd, masculine or mixed'), '他 (tā)', '他们 (tāmen)'], [T('3rd, feminine'), '她 (tā)', '她们 (tāmen)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"This book" is:'), options: [T('这本书 (zhè běn shū)'), T('书这本 (shū zhè běn)'), T('这书本 (zhè shū běn)')], answer: 0, explanation: T('The demonstrative comes first, then the classifier, then the noun.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Matthew 5:14 with "you" (several people): "___是世上的光。"'), answer: ['你们', '你們'], hint: T('Two characters; the second marks the plural.'), explanation: T('Jesus is speaking to several people, so the pronoun takes {们} (men).') },
    { kind: 'choose', prompt: T('How are {他} (tā) and {她} (tā) told apart?'), options: [T('only in writing'), T('by the tone'), T('by position in the sentence')], answer: 0, explanation: T('Both are read the same way. {她} (tā) has {女} (nǚ) "woman" on the left.') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning.'), pairs: [{ a: '我们 (wǒmen)', b: T('we') }, { a: '他们 (tāmen)', b: T('they') }, { a: '这里 (zhèlǐ)', b: T('here') }, { a: '自己 (zìjǐ)', b: T('oneself') }], answer: [0, 1, 2, 3], explanation: T('{们} (men) appears in the two plurals, and {这} (zhè) "this" appears in "here".') },
  ],
};
