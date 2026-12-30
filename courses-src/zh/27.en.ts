import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('{之} (zhī), {者} (zhě), {其} (qí) and {所} (suǒ)'),
  subtitle: T('天国之子 · 圣者 · 其中 · 所造的'),
  section: T('Written Chinese'),
  bibleRef: ['MAT.13.38', 'HEB.11.1', 'PSA.118.24', '1CO.13.13'],
  body: C(`These four words come from ancient Chinese and are still alive in formal writing and in the Bible.

## {之} (zhī): the literary "of"

It does the work of {的} (de) between description and noun: {天国之子} (tiānguó zhī zǐ) "the sons of the kingdom of heaven". It also appears in set phrases, such as {之前} (zhīqián) "before".

## {者} (zhě): the one who

It comes after a verb or adjective and forms the name of the person: {牧者} (mùzhě) "one who shepherds", {圣者} (shèngzhě) "the Holy One", {使者} (shǐzhě) "messenger, envoy".

## {其} (qí): his, its, of them

It points to something already mentioned: {其中} (qízhōng) "among them, in it", {其次} (qícì) "the next".

## {所} (suǒ): that which is done

{所} (suǒ) comes before the verb and points to its object, to what receives the action: {我所爱的} (wǒ suǒ ài de) "the one I love", {神所造的} (Shén suǒ zào de) "what God made". The order is: doer + {所} (suǒ) + verb + {的} (de). {所} (suǒ) differs from {者} (zhě), which points to the doer.`),
  vocab: [
    V('之', '之', 'of (literary) (zhī)'),
    V('者', '者', 'the one who (zhě)'),
    V('其', '其', 'his, its, their (qí)'),
    V('所', '所', 'what, whom (object of the verb) (suǒ)'),
    V('其中', '其中', 'among them (qízhōng)'),
    V('使者', '使者', 'messenger (shǐzhě)'),
    V('圣者', '圣者', 'the Holy One (shèngzhě)'),
    V('望', '望', 'to hope, hope (wàng)'),
    V('造', '造', 'to make (zào)'),
    V('定', '定', 'to fix, to set (dìng)'),
    V('事', '事', 'thing, matter (shì)'),
  ],
  rules: [
    { n: '1', text: T('Description + {之} (zhī) + noun, in elevated style.') },
    { n: '2', text: T('{者} (zhě) points to the one who acts or is so.') },
    { n: '3', text: T('Doer + {所} (suǒ) + verb + {的} (de): the object of the action.') },
  ],
  notes: [
    { label: T('{所} (suǒ) in other words'), text: T('In {所以} (suǒyǐ) "therefore", {所} (suǒ) is part of the word and is not analysed. Look for the pattern {所} (suǒ) + verb.') },
  ],
  examples: [
    { text: '好种就是天国之子', translit: 'Hǎo zhǒng jiù shì tiānguó zhī zǐ', gloss: T('The good seed is the sons of the kingdom of heaven.') },
    { text: '信就是所望之事的实底', translit: 'Xìn jiù shì suǒ wàng zhī shì de shídǐ', gloss: T('Faith is the foundation of the things hoped for.') },
    { text: '这是耶和华所定的日子', translit: 'Zhè shì Yēhéhuá suǒ dìng de rìzi', gloss: T('This is the day that the Lord has set.') },
    { text: '其中最大的是爱。', translit: 'Qízhōng zuì dà de shì ài.', gloss: T('The greatest of them is love.') },
  ],
  tables: [
    { caption: T('The four particles'), head: [T('Word'), T('Role'), T('Example'), T('In speech')], rows: [['之 (zhī)', T('links to a noun'), '天国之子 (tiānguó zhī zǐ)', '的 (de)'], ['者 (zhě)', T('the doer'), '使者 (shǐzhě)', '的人 (de rén)'], ['其 (qí)', T('points back'), '其中 (qízhōng)', '他的 (tā de), 他们的 (tāmen de)'], ['所 (suǒ)', T('the object of the verb'), '神所造的 (Shén suǒ zào de)', T('(may be missing)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"The one I love" is:'), options: [T('我所爱的 (wǒ suǒ ài de)'), T('所我爱的 (suǒ wǒ ài de)'), T('爱我的 (ài wǒ de)')], answer: 0, explanation: T('{所} (suǒ) stands right before the verb, after the doer. {爱我的} (ài wǒ de) is "the one who loves me".') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Psalm 118:24: "这是耶和华___定的日子" ("this is the day that the Lord has set").'), answer: '所', hint: T('It comes before the verb and points to its object, the day.'), explanation: T('The day is what the Lord has set: the object of {定} (dìng).') },
    { kind: 'choose', prompt: T('Which everyday word equals {之} (zhī) in {天国之子} (tiānguó zhī zǐ)?'), options: [T('的 (de)'), T('是 (shì)'), T('在 (zài)')], answer: 0, explanation: T('Both link the description to the noun; {之} (zhī) is more elevated.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '牧者 (mùzhě)', b: T('one who shepherds') }, { a: '其中 (qízhōng)', b: T('among them') }, { a: '所造的 (suǒ zào de)', b: T('what was made') }, { a: '天国之子 (tiānguó zhī zǐ)', b: T('sons of the kingdom of heaven') }], answer: [0, 1, 2, 3], explanation: T('{者} (zhě) shows the doer, and {所} (suǒ) shows what receives the action.') },
  ],
};
