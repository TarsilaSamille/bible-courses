import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Adverbs: {都} (dōu), {只} (zhǐ), {才} (cái), {常常} (chángcháng)'),
  subtitle: T('都 · 也 · 只 · 才 · 又 · 常常'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['PHP.4.4', '1CO.13.8', 'JHN.20.29', 'MAT.26.37'],
  body: C(`The most common Chinese adverbs have a fixed place: after the subject and before the verb or adjective. They do not usually go to the end of the sentence.

## {都} (dōu) and {也} (yě)

{都} (dōu) "all, both" gathers what came before: {他们都来} (tāmen dōu lái) "they are all coming". {也} (yě) is "also": {我也去} (wǒ yě qù) "I am going too". Together, {也} (yě) comes first: {他们也都来} (tāmen yě dōu lái).

## {都} (dōu) with {不} (bù)

The order changes the meaning. {他们都不信} (tāmen dōu bù xìn) is "none of them believes". {他们不都信} (tāmen bù dōu xìn) is "not all of them believe".

## {只} (zhǐ), {才} (cái) and {就} (jiù)

{只} (zhǐ) is "only". {才} (cái) is "only then": in John 20:29 Thomas saw and {才信} (cái xìn). {就} (jiù) is "at once, then", the opposite of the delay in {才} (cái).

## How often

{常常} (chángcháng) is "often, always", {又} (yòu) is "again", {永远} (yǒngyuǎn) is "forever".

## How much

{很} (hěn), {甚} (shèn) and {极其} (jíqí) "extremely" go before the adjective; {极其} (jíqí) and {甚} (shèn) are literary.`),
  vocab: [
    V('都', '都', 'all, both (dōu)'),
    V('也', '也', 'also (yě)'),
    V('只', '只', 'only (zhǐ)'),
    V('才', '才', 'only then (cái)'),
    V('又', '又', 'again (yòu)'),
    V('常常', '常常', 'often, always (chángcháng)'),
    V('永远', '永远', 'forever (yǒngyuǎn)'),
    V('极其', '极其', 'extremely (jíqí)'),
    V('喜乐', '喜乐', 'joy, to rejoice (xǐlè)'),
    V('难过', '难过', 'sad, distressed (nánguò)'),
    V('止息', '止息', 'to cease (zhǐxī)'),
  ],
  rules: [
    { n: '1', text: T('Subject + adverb + verb.') },
    { n: '2', text: T('{都不} (dōu bù): none. {不都} (bù dōu): not all.') },
    { n: '3', text: T('When they come together, the order is {也} (yě) + {都} (dōu).') },
  ],
  notes: [
    { label: T('Repeating for force'), text: T('{常} (cháng) and {常常} (chángcháng) mean almost the same. Other adverbs are born from repetition, such as {慢慢} (mànmàn) "slowly" and {快快} (kuàikuài) "quickly".') },
  ],
  examples: [
    { text: '你们要靠主常常喜乐。', translit: 'Nǐmen yào kào Zhǔ chángcháng xǐlè.', gloss: T('Rejoice in the Lord always.') },
    { text: '爱是永不止息。', translit: 'Ài shì yǒng bù zhǐxī.', gloss: T('Love never ceases.') },
    { text: '你因看见了我才信；那没有看见就信的有福了。', translit: 'Nǐ yīn kànjiàn le wǒ cái xìn; nà méiyǒu kànjiàn jiù xìn de yǒu fú le.', gloss: T('You believed only because you saw me; blessed are those who believe without seeing.') },
    { text: '就忧愁起来，极其难过', translit: 'jiù yōuchóu qǐlái, jíqí nánguò', gloss: T('he began to grieve and was deeply distressed') },
  ],
  tables: [
    { caption: T('The place of the adverb'), head: [T('Subject'), T('Adverb'), T('Verb'), T('Meaning')], rows: [['他们 (tāmen)', '都 (dōu)', '来 (lái)', T('they all come')], ['我 (wǒ)', '也 (yě)', '去 (qù)', T('I am going too')], ['他 (tā)', '常常 (chángcháng)', '哭 (kū)', T('he often weeps')], ['他们 (tāmen)', '都不 (dōu bù)', '信 (xìn)', T('none of them believes')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{他们不都信} (tāmen bù dōu xìn) means:'), options: [T('none of them believes'), T('not all of them believe'), T('they all believe')], answer: 1, explanation: T('{不} (bù) before {都} (dōu) negates the "all". For "none" the order is {都不} (dōu bù).') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "also": "我爱他，他___爱我。" ("I love him, and he also loves me.")'), answer: '也', hint: T('One character; it pairs with {虽然} (suīrán) in other sentences.'), explanation: T('{也} (yě) stands after the subject {他} (tā) and before the verb.') },
    { kind: 'choose', prompt: T('Where do you put {常常} (chángcháng) in {他哭} (tā kū)?'), options: [T('after 哭 (kū)'), T('between 他 (tā) and 哭 (kū)'), T('in place of 哭 (kū)')], answer: 1, explanation: T('The adverb comes after the subject and before the verb: {他常常哭} (tā chángcháng kū).') },
    { kind: 'match', prompt: T('Match the adverb with its meaning.'), pairs: [{ a: '才 (cái)', b: T('only then') }, { a: '又 (yòu)', b: T('again') }, { a: '永远 (yǒngyuǎn)', b: T('forever') }, { a: '极其 (jíqí)', b: T('extremely') }], answer: [0, 1, 2, 3], explanation: T('The first three speak of time; {极其} (jíqí) speaks of degree.') },
  ],
};
