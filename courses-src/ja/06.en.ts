import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('I, you, this and that'),
  subtitle: T('わたし (watashi), これ (kore), それ (sore), あれ (are)'),
  section: T('Pronouns'),
  bibleRef: ['PSA.23.4', 'JHN.15.5', 'ROM.1.1'],
  body: C(`Japanese has several words for "I" and "you", chosen according to the situation. In the Bible a few are enough.

## The persons

{わたし} (watashi) is "I" and {わたしたち} (watashitachi) is "we". {あなた} (anata) is "you" for one person and {あなたがた} (anatagata) is "you" for several. {彼} (kare) is "he", {彼女} (kanojo) is "she", {彼ら} (karera) is "they".

## Often, nothing

If the context makes clear who it is, the pronoun is left out. {行きます} (ikimasu) can be "I go", "he goes" or "we go". In conversation, instead of {あなた} (anata), people often use the person's name.

## This and that

The first syllable tells the distance. {これ} (kore) "this", near me; {それ} (sore) "that", near you; {あれ} (are) "that over there", far from both; {どれ} (dore) "which one?".

## Before a noun

In front of a noun the form is different: {この本} (kono hon) "this book", {その人} (sono hito) "that person", {あの山} (ano yama) "that mountain over there".

## Places

The same family gives {ここ} (koko) "here", {そこ} (soko) "there, by you", {あそこ} (asoko) "over there" and {どこ} (doko) "where?".`),
  vocab: [
    V('わたし', 'わたし', 'watashi, I'),
    V('あなた', 'あなた', 'anata, you (one person)'),
    V('あなたがた', 'あなたがた', 'anatagata, you (several people)'),
    V('彼', '彼', 'kare, he'),
    V('彼女', '彼女', 'kanojo, she'),
    V('彼ら', '彼ら', 'karera, they'),
    V('これ', 'これ', 'kore, this'),
    V('それ', 'それ', 'sore, that'),
    V('だれ', 'だれ', 'dare, who?'),
    V('どこ', 'どこ', 'doko, where?'),
  ],
  rules: [
    { n: '1', text: T('Alone: {これ} (kore). With a noun: {この} (kono) + noun.') },
    { n: '2', text: T('Near me {こ} (ko), near you {そ} (so), far {あ} (a), question {ど} (do).') },
    { n: '3', text: T('The pronoun is dropped when the context is enough.') },
  ],
  notes: [
    { label: T('One kanji, "I" and "servant"'), text: T('In conversation many men say {僕} (boku) "I". In the Bible the same {僕} is read {しもべ} (shimobe) "servant", as in Romans 1:1.') },
  ],
  examples: [
    { text: 'わたしはぶどうの木、あなたがたはその枝である', translit: 'Watashi wa budō no ki, anatagata wa sono eda de aru.', gloss: T('I am the vine, you are its branches.') },
    { text: 'あなたがわたしと共におられる', translit: 'Anata ga watashi to tomo ni orareru.', gloss: T('You are with me.') },
    { text: 'この本はわたしの本です。', translit: 'Kono hon wa watashi no hon desu.', gloss: T('This book is my book.') },
  ],
  tables: [
    { caption: T('Three distances and the question'), head: [T('Use'), T('near me'), T('near you'), T('far from both'), T('question')], rows: [[T('thing'), 'これ (kore)', 'それ (sore)', 'あれ (are)', 'どれ (dore)'], [T('with a noun'), 'この (kono)', 'その (sono)', 'あの (ano)', 'どの (dono)'], [T('place'), 'ここ (koko)', 'そこ (soko)', 'あそこ (asoko)', 'どこ (doko)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "this book"?'), options: [T('この本 (kono hon)'), T('これ本 (kore hon)'), T('ここ本 (koko hon)')], answer: 0, explanation: T('Before a noun you use {この} (kono); {これ} (kore) stands alone.') },
  exercises: [
    { kind: 'fill', prompt: T('"This is water", near me: ___ {は} (wa) {水} (mizu) {です} (desu). Two hiragana letters.'), answer: 'これ', hint: T('It stands alone, with no noun after it.'), explanation: T('{これ} (kore) is "this", near the speaker.') },
    { kind: 'choose', prompt: T('Who does {あなたがた} (anatagata) speak to?'), options: [T('several people'), T('one person only'), T('the speaker')], answer: 0, explanation: T('{がた} (gata) is a respectful plural; for one person it is {あなた} (anata).') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'ここ (koko)', b: T('here') }, { a: 'あそこ (asoko)', b: T('over there, far from both') }, { a: 'どこ (doko)', b: T('where?') }, { a: 'だれ (dare)', b: T('who?') }], answer: [0, 1, 2, 3], explanation: T('The first three belong to the place family; {だれ} (dare) asks about a person.') },
  ],
};
