import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: 1 Thessalonians 5:16-18'),
  subtitle: T('항상 기뻐하라 쉬지 말고 기도하라'),
  section: T('Readings'),
  bibleRef: ['1TH.5.16-18'],
  body: C(`There are three short commands and one explanation. The subject does not appear: the command already implies "you", several people.

## Verse 16

{항상 기뻐하라} (hangsang gippeohara) "rejoice always". {항상} "always" comes before the verb. {기뻐하라} is {기뻐하다} (gippeohada) "rejoice" with the command ending {-라} (-ra).

## Verse 17

{쉬지 말고 기도하라} (swiji malgo gidohara) "pray without stopping". {쉬다} (swida) is "rest, pause". {-지 말고} (-ji malgo) joins the prohibition of {말다} (malda) with {-고} (-go) "and": "do not stop, and pray". The second verb is {기도하다} (gidohada) "pray".

## Verse 18, the command

{범사에 감사하라} (beomsae gamsahara) "give thanks in everything". {범사} (beomsa) means "all things"; {에} (e) shows in what situation.

## Verse 18, the reason

{이는} "this" is the topic and takes up what was said. The sentence closes with {하나님의 뜻이니라} (hananimui tteusinira) "is the will of God": {의} (ui) links God to {뜻} (tteut) "will", and {이니라} is "to be" in the solemn tone. In the middle stands {너희를 향하신} (neohuireul hyanghasin) "directed toward you", which describes {뜻} (tteut) and takes the mark of respect {-시-} (-si-), because the will is God's.`),
  vocab: [
    V('항상', '항상', 'always'),
    V('기뻐하다', '기뻐하다', 'to rejoice'),
    V('쉬다', '쉬다', 'to rest, to pause'),
    V('기도하다', '기도하다', 'to pray'),
    V('범사', '범사', 'all things (literary)'),
    V('감사하다', '감사하다', 'to give thanks'),
    V('그리스도', '그리스도', 'Christ'),
    V('안', '안', 'inside'),
    V('향하다', '향하다', 'to face, to be directed toward'),
    V('뜻', '뜻', 'will'),
  ],
  rules: [
    { n: '1', text: T('{-(으)라}: a command in the tone of the Bible and of written texts.') },
    { n: '2', text: T('{-지 말고} + command: "do not do this, and do that".') },
    { n: '3', text: T('{안에서}: "within, in".') },
  ],
  notes: [
    { label: T('How it would be said today'), text: T('The same message said to a group: {항상 기뻐하세요. 쉬지 말고 기도하세요. 모든 일에 감사하세요.} (hangsang gippeohaseyo. swiji malgo gidohaseyo. modeun ire gamsahaseyo.) The ending {-세요} (-seyo) turns the command into a polite request.') },
  ],
  examples: [
    { text: '항상 기뻐하라', translit: 'hangsang gippeohara', gloss: T('Rejoice always.') },
    { text: '쉬지 말고 기도하라', translit: 'swiji malgo gidohara', gloss: T('Pray without stopping.') },
    { text: '범사에 감사하라', translit: 'beomsae gamsahara', gloss: T('Give thanks in everything.') },
    { text: '너희를 향하신 하나님의 뜻이니라', translit: 'neohuireul hyanghasin hananimui tteusinira', gloss: T('It is the will of God for you.') },
  ],
  tables: [
    { caption: T('Verse 18 in parts'), head: [T('Text'), T('Parts'), T('Meaning')], rows: [['범사에 (beomsae)', T('noun + {에}'), T('in everything')], ['감사하라 (gamsahara)', T('verb + command'), T('give thanks')], ['이는 (ineun)', T('"this" + topic'), T('this')], ['그리스도 예수 안에서 (geuriseudo yesu aneseo)', T('noun + "inside" + {에서}'), T('in Christ Jesus')], ['너희를 향하신 (neohuireul hyanghasin)', T('object + describing verb'), T('directed toward you')], ['하나님의 뜻이니라 (hananimui tteusinira)', T('owner + noun + "to be"'), T('is the will of God')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {쉬지 말고 기도하라} (swiji malgo gidohara), which action is forbidden?'), options: [T('stopping'), T('praying'), T('giving thanks')], answer: 0, explanation: T('{-지 말고} (-ji malgo) is attached to {쉬다} (swida) "pause"; {기도하라} (gidohara) is the positive command.') },
  exercises: [
    { kind: 'fill', prompt: T('Write {감사하다} (gamsahada) "give thanks" as a command in the tone of the KRV: 범사에 ___.'), answer: '감사하라', hint: T('Change {-다} (-da) to the command ending of {기뻐하라} (gippeohara).'), explanation: T('The command ending is {-라} (-ra), attached to the stem {감사하} (gamsaha).') },
    { kind: 'choose', prompt: T('Why does {향하신} (hyanghasin) contain {시}?'), options: [T('out of respect for God'), T('out of respect for "you"'), T('to show the future')], answer: 0, explanation: T('The word describes God\'s will, and the honor goes to him.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '항상', b: T('always') }, { a: '범사', b: T('all things') }, { a: '뜻', b: T('will') }, { a: '안', b: T('inside') }], answer: [0, 1, 2, 3], explanation: T('In this text {안} (an) is the noun "inside", not the negation.') },
  ],
};
