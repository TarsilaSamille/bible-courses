import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The most common verbs'),
  subtitle: T('有 · 来 · 去 · 说 · 听 · 信'),
  section: T('The verb'),
  bibleRef: ['JHN.10.27', 'JHN.10.28', 'JHN.14.1'],
  body: C(`A Chinese verb has a single form. {我信} (wǒ xìn), {你信} (nǐ xìn), {他们信} (tāmen xìn): "I believe", "you believe", "they believe". The subject shows who acts, and the context shows the time.

## {有} (yǒu): to have and there is

With a person before it, it is "to have": {我有书} (wǒ yǒu shū) "I have a book". With no one before it, or with a place, it is "there is": {有光} (yǒu guāng) "there is light".

## Come and go

{来} (lái) is "to come" toward the speaker; {去} (qù) is "to go" away.

## Trying and succeeding

{看} (kàn) is "to look" and {听} (tīng) is "to listen". With {见} (jiàn) at the end, the act gets a result: {看见} (kànjiàn) "to see", {听见} (tīngjiàn) "to hear". One can look without seeing.

## {给} (gěi): to give to someone

The receiver comes right after the verb, and the thing follows: {我给你水} (wǒ gěi nǐ shuǐ) "I give you water".

## Verb and object together

Some verbs want an object even when you do not say which. "To eat", without saying what, is {吃饭} (chī fàn), literally "to eat rice".`),
  vocab: [
    V('有', '有', 'to have, there is (yǒu)'),
    V('来', '来', 'to come (lái)'),
    V('去', '去', 'to go (qù)'),
    V('说', '说', 'to say (shuō)'),
    V('听', '听', 'to listen (tīng)'),
    V('听见', '听见', 'to hear (tīngjiàn)'),
    V('看见', '看见', 'to see (kànjiàn)'),
    V('信', '信', 'to believe (xìn)'),
    V('喝', '喝', 'to drink (hē)'),
    V('给', '给', 'to give (gěi)'),
    V('声音', '声音', 'voice, sound (shēngyīn)'),
    V('永生', '永生', 'eternal life (yǒngshēng)'),
  ],
  rules: [
    { n: '1', text: T('The verb has the same form for all persons.') },
    { n: '2', text: T('{看见} (kànjiàn), {听见} (tīngjiàn): {见} (jiàn) shows that the perception succeeded.') },
    { n: '3', text: T('{给} (gěi) + person + thing.') },
  ],
  notes: [
    { label: T('{听} (tīng) can also mean obey'), text: T('In {听你的话} (tīng nǐ de huà), "listen to your words", {听} (tīng) can mean "obey", as in "listen to your father".') },
  ],
  examples: [
    { text: '我的羊听我的声音，我也认识他们，他们也跟着我。', translit: 'Wǒ de yáng tīng wǒ de shēngyīn, wǒ yě rènshi tāmen, tāmen yě gēnzhe wǒ.', gloss: T('My sheep listen to my voice; I know them, and they follow me.') },
    { text: '你们信神，也当信我。', translit: 'Nǐmen xìn Shén, yě dāng xìn wǒ.', gloss: T('You believe in God; believe also in me.') },
    { text: '神说：“要有光”，就有了光。', translit: 'Shén shuō: "Yào yǒu guāng", jiù yǒu le guāng.', gloss: T('God said, "Let there be light", and there was light.') },
    { text: '请你给我水喝。', translit: 'Qǐng nǐ gěi wǒ shuǐ hē.', gloss: T('Please give me water to drink.') },
  ],
  tables: [
    { caption: T('Looking and seeing'), head: [T('Act'), T('Meaning'), T('Result'), T('Meaning')], rows: [['看 (kàn)', T('to look'), '看见 (kànjiàn)', T('to see')], ['听 (tīng)', T('to listen'), '听见 (tīngjiàn)', T('to hear')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I give you water" is:'), options: [T('我给你水 (wǒ gěi nǐ shuǐ)'), T('我你给水 (wǒ nǐ gěi shuǐ)'), T('你给我水 (nǐ gěi wǒ shuǐ)')], answer: 0, explanation: T('The giver comes before {给} (gěi); the receiver comes right after.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 14:1 with "to believe": "你们___神" ("you believe in God").'), answer: '信', hint: T('One character: "person" on the left, "speech" on the right.'), explanation: T('{信} (xìn) comes right before the object, with no preposition.') },
    { kind: 'choose', prompt: T('In {有光} (yǒu guāng), {有} (yǒu) means:'), options: [T('there is'), T('to be (something)'), T('to see')], answer: 0, explanation: T('No owner of the light stands before the verb, so it is "there is", not "to have".') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: '来 (lái)', b: T('to come') }, { a: '去 (qù)', b: T('to go') }, { a: '说 (shuō)', b: T('to say') }, { a: '喝 (hē)', b: T('to drink') }], answer: [0, 1, 2, 3], explanation: T('{喝} (hē) has {口} (kǒu) "mouth" on the left, a clue to the meaning.') },
  ],
};
