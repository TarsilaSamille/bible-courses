import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Word order'),
  subtitle: T('神爱世人。'),
  section: T('The sentence'),
  bibleRef: ['JHN.3.16', 'JHN.14.4', 'JHN.3.2'],
  body: C(`Since words do not change form, position shows who does what.

## Subject, verb, object

The basic order is the same as in English: {神爱世人} (Shén ài shìrén) "God loves the people of the world". {他爱我} (tā ài wǒ) is "he loves me" and {我爱他} (wǒ ài tā) is "I love him". The pronoun does not change its form; only its place changes.

## Time and place before the verb

When and where the action happens come before the verb: {我今天在家看书} (wǒ jīntiān zài jiā kàn shū) "I read at home today". The time word can stand before or after the subject: {今天我…} (jīntiān wǒ …) or {我今天…} (wǒ jīntiān …). English often leaves these words to the end; Chinese does not.

In John 3:2 Nicodemus {夜里来见耶稣} (yèlǐ lái jiàn Yēsū): "by night", "comes to see", "Jesus".

## The topic in front

Chinese likes to put the topic first, the thing being talked about, and then the comment. In John 14:4, {那条路，你们也知道} (nà tiáo lù, nǐmen yě zhīdào) is, word for word, "that road, you also know". The object has moved to the front, and the comma shows the pause.`),
  vocab: [
    V('世人', '世人', 'people of the world (shìrén)'),
    V('今天', '今天', 'today (jīntiān)'),
    V('今日', '今日', 'today (literary) (jīnrì)'),
    V('夜里', '夜里', 'at night (yèlǐ)'),
    V('家', '家', 'home, family (jiā)'),
    V('看', '看', 'to look, to read (kàn)'),
    V('见', '见', 'to see, to meet (jiàn)'),
    V('知道', '知道', 'to know (zhīdào)'),
    V('路', '路', 'road, way (lù)'),
    V('和', '和', 'and, with (between nouns) (hé)'),
  ],
  rules: [
    { n: '1', text: T('Subject + time + place + verb + object.') },
    { n: '2', text: T('The object pronoun stands after the verb.') },
    { n: '3', text: T('The topic can come first, followed by a comma.') },
  ],
  notes: [
    { label: T('The word {和} (hé)'), text: T('{和} (hé) links nouns: {耶稣和门徒} (Yēsū hé méntú) "Jesus and the disciples". Between two sentences {和} (hé) is not used; a comma is enough.') },
  ],
  examples: [
    { text: '神爱世人', translit: 'Shén ài shìrén', gloss: T('God loves the people of the world.') },
    { text: '我往哪里去，你们知道；那条路，你们也知道', translit: 'Wǒ wǎng nǎlǐ qù, nǐmen zhīdào; nà tiáo lù, nǐmen yě zhīdào', gloss: T('Where I am going, you know; that road, you also know.') },
    { text: '我认识我的羊，我的羊也认识我', translit: 'Wǒ rènshi wǒ de yáng, wǒ de yáng yě rènshi wǒ', gloss: T('I know my sheep, and my sheep know me.') },
    { text: '他今天在家。', translit: 'Tā jīntiān zài jiā.', gloss: T('He is at home today.') },
  ],
  tables: [
    { caption: T('The sentence in order'), head: [T('Subject'), T('Time'), T('Place'), T('Verb and object')], rows: [['我 (wǒ)', '今天 (jīntiān)', '在家 (zài jiā)', '看书 (kàn shū)'], [T('I'), T('today'), T('at home'), T('read a book')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He loves me" is:'), options: [T('我爱他 (wǒ ài tā)'), T('他我爱 (tā wǒ ài)'), T('他爱我 (tā ài wǒ)')], answer: 2, explanation: T('The one who loves comes before the verb; the one loved comes after.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete John 3:16 with "people of the world": "神爱___"'), answer: '世人', hint: T('Two characters; the last one is "person".'), explanation: T('The object stands after the verb {爱} (ài).') },
    { kind: 'choose', prompt: T('Where do you put {今天} (jīntiān) in {我看书} (wǒ kàn shū)?'), options: [T('after 书 (shū)'), T('between 看 (kàn) and 书 (shū)'), T('before 看 (kàn)')], answer: 2, explanation: T('The time word comes before the verb: {我今天看书} (wǒ jīntiān kàn shū).') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: '我爱他 (wǒ ài tā)', b: T('I love him') }, { a: '他爱我 (tā ài wǒ)', b: T('he loves me') }, { a: '神爱我们 (Shén ài wǒmen)', b: T('God loves us') }, { a: '我们爱神 (wǒmen ài Shén)', b: T('we love God') }], answer: [0, 1, 2, 3], explanation: T('Only position shows who loves and who is loved.') },
  ],
};
