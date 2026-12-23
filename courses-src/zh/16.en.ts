import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Saying and quoting'),
  subtitle: T('耶稣对他说：“……”'),
  section: T('The verb'),
  bibleRef: ['JHN.14.5-6', 'MAT.16.15-16'],
  body: C(`The stories of the Bible are full of speech. Chinese introduces it with few words.

## {说} (shuō) and the person spoken to

{说} (shuō) is "to say". The person who listens comes before the verb, with {对} (duì): {耶稣对他说} (Yēsū duì tā shuō) "Jesus said to him". The person is not placed right after {说} (shuō).

## Other verbs

{告诉} (gàosu) is "to tell" and, unlike {说} (shuō), takes the person right after it: {我告诉你们} (wǒ gàosu nǐmen) "I tell you". {问} (wèn) is "to ask": {他问耶稣} (tā wèn Yēsū) "he asked Jesus". {回答} (huídá) is "to answer", often followed by {说} (shuō): {彼得回答说} (Bǐdé huídá shuō).

## To be called

{叫} (jiào) is "to call, to be called": {他叫约翰} (tā jiào Yuēhàn) "he is called John". Stories also have {名叫} (míng jiào), "by name".

## Quotation marks

After {说} (shuō) come a colon and the speech in quotation marks: {说：“……”} (shuō). A speech inside another takes a different kind of mark; this edition uses {『』}, and books from mainland China use ‘ ’.`),
  vocab: [
    V('说', '说', 'to say (shuō)'),
    V('对', '对', 'to (a person) (duì)'),
    V('告诉', '告诉', 'to tell (gàosu)'),
    V('问', '问', 'to ask (wèn)'),
    V('回答', '回答', 'to answer (huídá)'),
    V('叫', '叫', 'to call, to be called (jiào)'),
    V('名叫', '名叫', 'by name, called (míng jiào)'),
    V('话', '话', 'word, speech (huà)'),
    V('请', '请', 'please; to ask (qǐng)'),
    V('基督', '基督', 'Christ (Jīdū)'),
  ],
  rules: [
    { n: '1', text: T('{对} (duì) + person + {说} (shuō).') },
    { n: '2', text: T('{告诉} (gàosu) + person, without {对} (duì).') },
    { n: '3', text: T('After {说} (shuō): a colon and quotation marks.') },
  ],
  notes: [
    { label: T('"Truly I tell you"'), text: T('In John, Jesus repeats {我实实在在地告诉你们} (wǒ shíshí-zàizài de gàosu nǐmen). {实在} (shízài) is "truly", and doubling it makes it solemn.') },
  ],
  examples: [
    { text: '耶稣说：“你们说我是谁？”', translit: 'Yēsū shuō: "Nǐmen shuō wǒ shì shéi?"', gloss: T('Jesus said, "Who do you say I am?"') },
    { text: '多马对他说', translit: 'Duōmǎ duì tā shuō', gloss: T('Thomas said to him') },
    { text: '我实实在在地告诉你们，信的人有永生。', translit: 'Wǒ shíshí-zàizài de gàosu nǐmen, xìn de rén yǒu yǒngshēng.', gloss: T('Truly I tell you, the one who believes has eternal life.') },
    { text: '他名叫约翰。', translit: 'Tā míng jiào Yuēhàn.', gloss: T('His name is John.') },
  ],
  tables: [
    { caption: T('Where the person goes'), head: [T('Verb'), T('Pattern'), T('Meaning')], rows: [['说 (shuō)', '对他说 (duì tā shuō)', T('to say to him')], ['告诉 (gàosu)', '告诉他 (gàosu tā)', T('to tell him')], ['问 (wèn)', '问他 (wèn tā)', T('to ask him')], ['回答 (huídá)', '回答他 (huídá tā)', T('to answer him')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Jesus said to him" is:'), options: [T('耶稣说他对 (Yēsū shuō tā duì)'), T('耶稣对他说 (Yēsū duì tā shuō)'), T('对耶稣他说 (duì Yēsū tā shuō)')], answer: 1, explanation: T('The listener comes with {对} (duì) before {说} (shuō).') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "to tell", in two characters: "我___你们" ("I tell you").'), answer: ['告诉', '告訴'], hint: T('This verb takes the person right after it.'), explanation: T('{告诉} (gàosu) is followed directly by {你们} (nǐmen), without {对} (duì).') },
    { kind: 'choose', prompt: T('Which verb takes {对} (duì) before the person?'), options: [T('告诉 (gàosu)'), T('说 (shuō)'), T('问 (wèn)')], answer: 1, explanation: T('{说} (shuō) does not take the person right after it; {告诉} (gàosu) and {问} (wèn) do.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: '问 (wèn)', b: T('to ask') }, { a: '回答 (huídá)', b: T('to answer') }, { a: '告诉 (gàosu)', b: T('to tell') }, { a: '叫 (jiào)', b: T('to be called') }], answer: [0, 1, 2, 3], explanation: T('{问} (wèn), {叫} (jiào) and {告诉} (gàosu) have {口} (kǒu) "mouth" somewhere in them.') },
  ],
};
