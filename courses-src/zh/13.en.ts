import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Linking sentences: {因为} (yīnwèi), {所以} (suǒyǐ), {但} (dàn), {而} (ér)'),
  subtitle: T('因为 · 所以 · 但 · 却 · 而'),
  section: T('The sentence'),
  bibleRef: ['1JN.4.19', 'JHN.4.24', 'LUK.15.24', 'MAT.5.3'],
  body: C(`In Chinese two sentences can stand side by side with just a comma. When you want to show the relation between them, you use these words.

## Cause and result

{因为} (yīnwèi) is "because" and {所以} (suǒyǐ) is "so, therefore". English uses only one of the two; in Chinese they can come together: {因为他病了，所以他没有来} (yīnwèi tā bìng le, suǒyǐ tā méiyǒu lái) "he did not come because he fell ill". You can also use just one.

The cause may come second, as in 1 John 4:19.

## Contrast

{但} (dàn) and {但是} (dànshì) are "but" and open the second sentence. {却} (què) is "yet" and has another place: it stands after the subject, next to the verb. {黑暗却不接受光} (hēi'àn què bù jiēshòu guāng): first "the darkness", then {却} (què).

## {而} (ér)

{而} (ér) belongs to the written language. It links verbs or adjectives and can add or oppose, depending on the meaning. {死而复活} (sǐ ér fùhuó) is "to die and live again": there it is a contrast.

## Careful

{和} (hé) links nouns. To link sentences do not use {和} (hé): use the comma or one of the words above.`),
  vocab: [
    V('因为', '因为', 'because (yīnwèi)'),
    V('所以', '所以', 'so, therefore (suǒyǐ)'),
    V('但', '但', 'but (dàn)'),
    V('但是', '但是', 'but (dànshì)'),
    V('却', '却', 'yet, however (què)'),
    V('而', '而', 'and; but (written) (ér)'),
    V('或', '或', 'or (huò)'),
    V('死', '死', 'to die (sǐ)'),
    V('复活', '复活', 'to rise from the dead (fùhuó)'),
    V('有福', '有福', 'to be blessed (yǒu fú)'),
    V('虚心', '虚心', 'humble, free of pride (xūxīn)'),
  ],
  rules: [
    { n: '1', text: T('{因为} (yīnwèi) and {所以} (suǒyǐ) may appear together in one sentence.') },
    { n: '2', text: T('{但} (dàn) opens the sentence; {却} (què) stands after the subject.') },
    { n: '3', text: T('{和} (hé) links nouns, not sentences.') },
  ],
  notes: [
    { label: T('The Beatitudes'), text: T('In Matthew 5:3-10 each verse has the same mould: "… {有福了} (yǒu fú le) {因为} (yīnwèi)…". First comes who is blessed, then the reason.') },
  ],
  examples: [
    { text: '虚心的人有福了！因为天国是他们的。', translit: 'Xūxīn de rén yǒu fú le! Yīnwèi tiānguó shì tāmen de.', gloss: T('Blessed are the humble, because the kingdom of heaven is theirs.') },
    { text: '神是个灵…所以拜他的必须用心灵和诚实拜他。', translit: 'Shén shì gè líng… suǒyǐ bài tā de bìxū yòng xīnlíng hé chéngshí bài tā.', gloss: T('God is spirit; therefore those who worship him must worship him in spirit and sincerity.') },
    { text: '我这个儿子是死而复活，失而又得的。', translit: 'Wǒ zhège érzi shì sǐ ér fùhuó, shī ér yòu dé de.', gloss: T('This son of mine was dead and lives again, was lost and is found.') },
  ],
  tables: [
    { caption: T('Linking words'), head: [T('Word'), T('Meaning'), T('Place')], rows: [['因为 (yīnwèi)', T('because'), T('before the cause')], ['所以 (suǒyǐ)', T('therefore'), T('before the result')], ['但 (dàn)', T('but'), T('at the start of the second sentence')], ['却 (què)', T('yet'), T('after the subject')], ['和 (hé)', T('and, with'), T('between nouns')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Where does {却} (què) go in "yet the darkness does not accept the light"?'), options: [T('before 黑暗 (hēi\'àn)'), T('after 黑暗 (hēi\'àn)'), T('at the end of the sentence')], answer: 1, explanation: T('{却} (què) is an adverb: it comes after the subject and before the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "therefore", the word that pairs with {因为} (yīnwèi): "因为他病了，___他没有来。"'), answer: '所以', hint: T('It has two characters.'), explanation: T('The first part gives the cause with {因为} (yīnwèi); the second gives the result with {所以} (suǒyǐ).') },
    { kind: 'choose', prompt: T('Which of these uses {和} (hé) well?'), options: [T('他来和我去 (tā lái hé wǒ qù)'), T('耶稣和门徒 (Yēsū hé méntú)'), T('他病了和没有来 (tā bìng le hé méiyǒu lái)')], answer: 1, explanation: T('{和} (hé) links two nouns. Between two sentences use a comma or another linking word.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '因为 (yīnwèi)', b: T('because') }, { a: '所以 (suǒyǐ)', b: T('therefore') }, { a: '但是 (dànshì)', b: T('but') }, { a: '或 (huò)', b: T('or') }], answer: [0, 1, 2, 3], explanation: T('The first two show cause and result; {但是} (dànshì) shows contrast and {或} (huò) gives a choice.') },
  ],
};
