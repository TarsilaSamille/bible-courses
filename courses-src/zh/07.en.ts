import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The verb {是} (shì) and sentences with adjectives'),
  subtitle: T('我是好牧人。'),
  section: T('The sentence'),
  bibleRef: ['JHN.10.11', '1JN.4.8', '1CO.13.4'],
  body: C(`{是} (shì) links two nouns: A {是} (shì) B. It does not change with person or tense: it serves for "am", "are", "is", "was".

## Noun with noun

{我是好牧人} (wǒ shì hǎo mùrén) "I am the good shepherd". There is no article: {好牧人} (hǎo mùrén) can be "a good shepherd" or "the good shepherd", and the context decides.

## More force

{就是} (jiù shì) states firmly that they are the same thing: {道就是神} (dào jiù shì Shén) "the Word is God".

## With an adjective, no {是} (shì)

When you describe with an adjective, the normal thing is not to use {是} (shì). The adjective already does the work of the verb, with {很} (hěn) before it: {山很高} (shān hěn gāo) "the mountain is high". {很} (hěn) means "very", but here, without stress, it hardly does more than complete the sentence. The Bible also has {甚} (shèn) "very", more literary.

## An apparent exception

In 1 Corinthians 13:4 we read {爱是恒久忍耐} (ài shì héngjiǔ rěnnài) "love is long-suffering". There {是} (shì) highlights what love is. In a simple, neutral description, prefer {很} (hěn).`),
  vocab: [
    V('是', '是', 'to be (shì)'),
    V('就是', '就是', 'is precisely (jiù shì)'),
    V('好', '好', 'good (hǎo)'),
    V('牧人', '牧人', 'shepherd (mùrén)'),
    V('世界', '世界', 'world (shìjiè)'),
    V('很', '很', 'very (hěn)'),
    V('甚', '甚', 'very (literary) (shèn)'),
    V('高', '高', 'high, tall (gāo)'),
    V('小', '小', 'small (xiǎo)'),
    V('粮', '粮', 'bread, food (liáng)'),
  ],
  rules: [
    { n: '1', text: T('Noun + {是} (shì) + noun.') },
    { n: '2', text: T('Noun + {很} (hěn) + adjective, without {是} (shì).') },
    { n: '3', text: T('{是} (shì) does not change with person or tense.') },
  ],
  notes: [
    { label: T('Adjective without {很} (hěn)'), text: T('Without {很} (hěn) the short sentence sounds like a comparison: {山高} (shān gāo) suggests "the mountain is higher (than something else)".') },
  ],
  examples: [
    { text: '我是好牧人；好牧人为羊舍命。', translit: 'Wǒ shì hǎo mùrén; hǎo mùrén wèi yáng shě mìng.', gloss: T('I am the good shepherd; the good shepherd gives his life for the sheep.') },
    { text: '神就是爱', translit: 'Shén jiù shì ài', gloss: T('God is love.') },
    { text: '神看着一切所造的都甚好。', translit: 'Shén kànzhe yīqiè suǒ zào de dōu shèn hǎo.', gloss: T('God saw that all he had made was very good.') },
    { text: '这本书很好。', translit: 'Zhè běn shū hěn hǎo.', gloss: T('This book is good.') },
  ],
  tables: [
    { caption: T('Two ways to say "is"'), head: [T('What follows'), T('Word'), T('Example')], rows: [[T('noun'), '是 (shì)', '我是好牧人 (wǒ shì hǎo mùrén)'], [T('noun, with emphasis'), '就是 (jiù shì)', '神就是爱 (Shén jiù shì ài)'], [T('adjective'), '很 (hěn)', '山很高 (shān hěn gāo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"This book is good", in a neutral description:'), options: [T('这本书是好 (zhè běn shū shì hǎo)'), T('这本书很好 (zhè běn shū hěn hǎo)'), T('是这本书好 (shì zhè běn shū hǎo)')], answer: 1, explanation: T('With an adjective use {很} (hěn), not {是} (shì).') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with "to be": "神就___爱" ("God is love").'), answer: '是', hint: T('The verb that links two nouns.'), explanation: T('{神} (Shén) and {爱} (ài) are linked by {是} (shì); {就} (jiù) adds firmness.') },
    { kind: 'choose', prompt: T('What form does {是} (shì) take in "we were"?'), options: [T('是 (shì) + 们 (men)'), T('是 (shì), unchanged'), T('很 (hěn)')], answer: 1, explanation: T('The Chinese verb does not change with person or tense.') },
    { kind: 'match', prompt: T('Match the beginning with the end of the sentence.'), pairs: [{ a: '神就是 (Shén jiù shì)', b: '爱 (ài)' }, { a: '山很 (shān hěn)', b: '高 (gāo)' }, { a: '五个 (wǔ gè)', b: '饼 (bǐng)' }], answer: [0, 1, 2], explanation: T('After {是} (shì) comes a noun; after {很} (hěn), an adjective; after {个} (gè), the thing counted.') },
  ],
};
