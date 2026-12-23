import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: Psalm 119'),
  subtitle: T('你的话是我脚前的灯，是我路上的光。'),
  section: T('Readings'),
  bibleRef: ['PSA.119.11', 'PSA.119.18', 'PSA.119.105'],
  body: C(`Psalm 119 is the longest in the Bible: 176 verses in 22 blocks of eight. In Hebrew the eight verses of a block begin with the same letter, and the blocks follow the alphabet. Chinese has no alphabet, and this play is lost in translation. What shows well in Chinese is something else: many names for the word of God.

## Verse 11

{我将你的话藏在心里} (wǒ jiāng nǐ de huà cáng zài xīnlǐ): {将} (jiāng) puts the object before the verb, like {把} (bǎ). The place comes after the verb, with {在} (zài)… {里} (lǐ). {免得我得罪你} (miǎnde wǒ dézuì nǐ) gives the purpose: "so that I may not sin against you".

## Verse 18

{求你开我的眼睛} (qiú nǐ kāi wǒ de yǎnjing) is a request: {求} (qiú) "I beg" + {你} (nǐ) + what is asked. {使我看出} (shǐ wǒ kànchū) has {我} (wǒ) in the middle: he opens my eyes, and I see.

## Verse 105

{你的话} (nǐ de huà) is the subject of two {是} (shì). Each half has a description with {的} (de): {我脚前的灯} (wǒ jiǎo qián de dēng) "the lamp before my feet", {我路上的光} (wǒ lùshàng de guāng) "the light on my road".`),
  vocab: [
    V('律法', '律法', 'law (lǜfǎ)'),
    V('法度', '法度', 'testimony, statute (fǎdù)'),
    V('训词', '训词', 'precept (xùncí)'),
    V('律例', '律例', 'decree (lǜlì)'),
    V('命令', '命令', 'command (mìnglìng)'),
    V('典章', '典章', 'ordinance, judgement (diǎnzhāng)'),
    V('话', '话', 'word (huà)'),
    V('灯', '灯', 'lamp (dēng)'),
    V('脚', '脚', 'foot (jiǎo)'),
    V('藏', '藏', 'to hide, to store (cáng)'),
    V('眼睛', '眼睛', 'eye (yǎnjing)'),
    V('免得', '免得', 'so that… not (miǎnde)'),
  ],
  rules: [
    { n: '1', text: T('{求你} (qiú nǐ) + verb: a request to God.') },
    { n: '2', text: T('{将} (jiāng) + object + verb + {在} (zài) + place.') },
    { n: '3', text: T('{免得} (miǎnde) introduces what one wants to avoid.') },
  ],
  notes: [
    { label: T('Clues in the drawing'), text: T('{话} (huà) and {训词} (xùncí) have {讠}, the narrow form of "speech". {律法} (lǜfǎ) and {法度} (fǎdù) share {法} (fǎ) "law, method".') },
  ],
  examples: [
    { text: '你的话是我脚前的灯，是我路上的光。', translit: 'Nǐ de huà shì wǒ jiǎo qián de dēng, shì wǒ lùshàng de guāng.', gloss: T('Your word is the lamp before my feet and the light on my road.') },
    { text: '我将你的话藏在心里，免得我得罪你。', translit: 'Wǒ jiāng nǐ de huà cáng zài xīnlǐ, miǎnde wǒ dézuì nǐ.', gloss: T('I store your word in my heart, so that I may not sin against you.') },
    { text: '求你开我的眼睛，使我看出你律法中的奇妙。', translit: 'Qiú nǐ kāi wǒ de yǎnjing, shǐ wǒ kànchū nǐ lǜfǎ zhōng de qímiào.', gloss: T('Open my eyes, so that I may see the wonders in your law.') },
  ],
  tables: [
    { caption: T('Names for the word of God'), head: [T('Word'), T('Meaning'), T('Verse')], rows: [['律法 (lǜfǎ)', T('law'), '119.1'], ['法度 (fǎdù)', T('testimony'), '119.2'], ['训词 (xùncí)', T('precept'), '119.4'], ['律例 (lǜlì)', T('decree'), '119.5'], ['命令 (mìnglìng)', T('command'), '119.6'], ['话 (huà)', T('word'), '119.9'], ['典章 (diǎnzhāng)', T('ordinance'), '119.13']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {我将你的话藏在心里} (wǒ jiāng nǐ de huà cáng zài xīnlǐ), what is stored?'), options: [T('我 (wǒ)'), T('你的话 (nǐ de huà)'), T('心里 (xīnlǐ)')], answer: 1, explanation: T('{将} (jiāng) brings the object, {你的话} (nǐ de huà), before the verb {藏} (cáng).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Psalm 119:105 with "light": "你的话是我脚前的灯，是我路上的___。"'), answer: '光', hint: T('It is the word in "the light of the world".'), explanation: T('{灯} (dēng) is the lamp; {光} (guāng) is the light it gives.') },
    { kind: 'choose', prompt: T('What does Psalm 119 have in Hebrew that Chinese does not show?'), options: [T('numbered verses'), T('blocks that follow the letters of the alphabet'), T('several names for the law')], answer: 1, explanation: T('Chinese is written with characters, without an alphabet. The several names for the law are kept in translation.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '律法 (lǜfǎ)', b: T('law') }, { a: '命令 (mìnglìng)', b: T('command') }, { a: '灯 (dēng)', b: T('lamp') }, { a: '眼睛 (yǎnjing)', b: T('eye') }], answer: [0, 1, 2, 3], explanation: T('{灯} (dēng) has {火} (huǒ) "fire" on the left, a clue to the meaning.') },
  ],
};
