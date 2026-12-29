import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('{了} (le), {过} (guo) and {着} (zhe)'),
  subtitle: T('耶稣哭了。'),
  section: T('The verb'),
  bibleRef: ['JHN.11.35', 'MAT.4.17', 'MAT.12.3'],
  body: C(`The Chinese verb has no past or future. What it shows, with little words in the neutral tone, is how the action is presented: complete, experienced or under way.

## {了} (le) after the verb: a complete action

{他吃了饼} (tā chī le bǐng) "he ate the bread". The action is seen as a whole. Often that falls in the past, but not always: in {明天我吃了饭就去} (míngtiān wǒ chī le fàn jiù qù), "tomorrow, after eating, I will go", the meal has not happened yet.

## {了} (le) at the end of the sentence: something changed

{天国近了} (tiānguó jìn le) "the kingdom of heaven has come near": before, it was not near, and now it is. {他病了} (tā bìng le) "he has fallen ill".

## {过} (guo): it has happened at some time

{我念过这本书} (wǒ niàn guo zhè běn shū) "I have read this book". It speaks of experience.

## {着} (zhe): the situation goes on

{他们跟着我} (tāmen gēnzhe wǒ) "they follow me, they keep following me". The action or state lasts.

## With {没有} (méiyǒu)

{没} (méi) and {没有} (méiyǒu) drop the {了} (le) of complete action: {他没吃} (tā méi chī) "he did not eat". But {过} (guo) stays: {他没念过} (tā méi niàn guo) "he has never read it".`),
  vocab: [
    V('了', '了', 'complete action; change (le)'),
    V('过', '过', 'experience (guo)'),
    V('着', '着', 'ongoing state (zhe)'),
    V('哭', '哭', 'to weep (kū)'),
    V('念', '念', 'to read aloud, to read (niàn)'),
    V('近', '近', 'near (jìn)'),
    V('天国', '天国', 'kingdom of heaven (tiānguó)'),
    V('明天', '明天', 'tomorrow (míngtiān)'),
    V('跟', '跟', 'to follow (gēn)'),
    V('病', '病', 'to fall ill; illness (bìng)'),
    V('已经', '已经', 'already (yǐjīng)'),
  ],
  rules: [
    { n: '1', text: T('Verb + {了} (le): the action is seen as complete.') },
    { n: '2', text: T('Sentence + {了} (le): the situation has changed.') },
    { n: '3', text: T('To deny the fact: {没} (méi) + verb, without {了} (le).') },
  ],
  notes: [
    { label: T('{了} (le) is not obligatory'), text: T('A past fact can come without {了} (le). {神爱世人} (Shén ài shìrén) in John 3:16 speaks of something already done, and no little word appears.') },
  ],
  examples: [
    { text: '耶稣哭了。', translit: 'Yēsū kū le.', gloss: T('Jesus wept.') },
    { text: '天国近了，你们应当悔改！', translit: 'Tiānguó jìn le, nǐmen yīngdāng huǐgǎi!', gloss: T('The kingdom of heaven has come near; repent!') },
    { text: '你们没有念过吗？', translit: 'Nǐmen méiyǒu niàn guo ma?', gloss: T('Have you never read it?') },
    { text: '他们也跟着我。', translit: 'Tāmen yě gēnzhe wǒ.', gloss: T('They also follow me.') },
  ],
  tables: [
    { caption: T('The three little words'), head: [T('Word'), T('It shows'), T('Example'), T('Meaning')], rows: [['了 (le)', T('complete action'), '他吃了饼 (tā chī le bǐng)', T('he ate the bread')], ['过 (guo)', T('experience'), '他念过这本书 (tā niàn guo zhè běn shū)', T('he has read this book')], ['着 (zhe)', T('ongoing state'), '他跟着我 (tā gēnzhe wǒ)', T('he is following me')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He did not eat" is:'), options: [T('他没吃了 (tā méi chī le)'), T('他吃了 (tā chī le)'), T('他没吃 (tā méi chī)')], answer: 2, explanation: T('With {没} (méi) the fact did not happen, so the {了} (le) of complete action does not fit.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 11:35: "耶稣哭___。" ("Jesus wept.")'), answer: '了', hint: T('The action is seen as complete.'), explanation: T('{了} (le) presents the weeping as a whole fact.') },
    { kind: 'choose', prompt: T('What does {了} (le) show in {天国近了} (tiānguó jìn le)?'), options: [T('that the sentence is a question'), T('that the subject is plural'), T('that the situation has changed')], answer: 2, explanation: T('At the end of the sentence, {了} (le) points to a new situation: now it is near.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: '吃了 (chī le)', b: T('ate') }, { a: '吃过 (chī guo)', b: T('has eaten at some time') }, { a: '没吃 (méi chī)', b: T('did not eat') }, { a: '不吃 (bù chī)', b: T('will not eat') }], answer: [0, 1, 2, 3], explanation: T('{了} (le) and {过} (guo) come after the verb; the negatives come before.') },
  ],
};
