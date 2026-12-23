import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Comparing: {比} (bǐ), {最} (zuì) and {太} (tài)'),
  subtitle: T('比万有都大 · 最大的是爱'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['1CO.13.13', 'JHN.10.29', 'EXO.18.18'],
  body: C(`The Chinese adjective does not change form. The words around it make the comparison.

## More than

A {比} (bǐ) B + adjective: {约翰比彼得快} (Yuēhàn bǐ Bǐdé kuài) "John is faster than Peter". There is no need for "more": {比} (bǐ) is enough. For emphasis put {更} (gèng) or {还} (hái) before the adjective: {更快} (gèng kuài), {还快} (hái kuài) "even faster". With {比} (bǐ) you do not use {很} (hěn).

## The most of all

{最} (zuì) + adjective: {最大} (zuì dà) "the greatest". Before a noun {的} (de) comes in: {最大的诫命} (zuì dà de jièmìng) "the greatest commandment".

## Too much

{太} (tài) + adjective says the measure has been passed: {太重} (tài zhòng) "too heavy". In speech it often closes with {了} (le), and it can be praise: {太好了} (tài hǎo le) "how wonderful!".

## Equal

{和} (hé)… {一样} (yīyàng) + adjective: {他和我一样高} (tā hé wǒ yīyàng gāo) "he is as tall as I am".

## Degrees

From weak to strong: {高} (gāo) in a comparison, {很高} (hěn gāo) "high", {更高} (gèng gāo) "higher", {最高} (zuì gāo) "the highest".`),
  vocab: [
    V('比', '比', 'than (comparison) (bǐ)'),
    V('更', '更', 'even more (gèng)'),
    V('最', '最', 'the most (zuì)'),
    V('太', '太', 'too (tài)'),
    V('重', '重', 'heavy (zhòng)'),
    V('一样', '一样', 'the same (yīyàng)'),
    V('诫命', '诫命', 'commandment (jièmìng)'),
    V('甜', '甜', 'sweet (tián)'),
    V('蜜', '蜜', 'honey (mì)'),
    V('事', '事', 'matter, thing (shì)'),
  ],
  rules: [
    { n: '1', text: T('A + {比} (bǐ) + B + adjective, without {很} (hěn).') },
    { n: '2', text: T('{最} (zuì) + adjective: the highest degree.') },
    { n: '3', text: T('{太} (tài) + adjective: beyond the right measure.') },
  ],
  notes: [
    { label: T('"Not as… as"'), text: T('For the negative comparison use {没有} (méiyǒu): {彼得没有约翰快} (Bǐdé méiyǒu Yuēhàn kuài) "Peter is not as fast as John".') },
  ],
  examples: [
    { text: '其中最大的是爱。', translit: 'Qízhōng zuì dà de shì ài.', gloss: T('The greatest of them is love.') },
    { text: '他比万有都大', translit: 'Tā bǐ wànyǒu dōu dà', gloss: T('He is greater than all.') },
    { text: '这事太重', translit: 'Zhè shì tài zhòng', gloss: T('This task is too heavy.') },
    { text: '在我口中比蜜更甜！', translit: 'Zài wǒ kǒu zhōng bǐ mì gèng tián!', gloss: T('In my mouth it is sweeter than honey!') },
  ],
  tables: [
    { caption: T('Degrees of the adjective'), head: [T('Word'), T('Example'), T('Meaning')], rows: [['很 (hěn)', '很大 (hěn dà)', T('big')], ['更 (gèng)', '更大 (gèng dà)', T('even bigger')], ['最 (zuì)', '最大 (zuì dà)', T('the biggest')], ['太 (tài)', '太大 (tài dà)', T('too big')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"John is faster than Peter" is:'), options: [T('彼得比约翰快 (Bǐdé bǐ Yuēhàn kuài)'), T('约翰快比彼得 (Yuēhàn kuài bǐ Bǐdé)'), T('约翰比彼得快 (Yuēhàn bǐ Bǐdé kuài)')], answer: 2, explanation: T('The winner comes first; {比} (bǐ) and the other term stand before the adjective.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "the most": "其中___大的是爱" ("the greatest of them is love").'), answer: '最', hint: T('It is the highest degree.'), explanation: T('{最} (zuì) compares with all the others: faith, hope and love.') },
    { kind: 'choose', prompt: T('Which sentence is wrong?'), options: [T('他比我高 (tā bǐ wǒ gāo)'), T('他比我更高 (tā bǐ wǒ gèng gāo)'), T('他比我很高 (tā bǐ wǒ hěn gāo)')], answer: 2, explanation: T('With {比} (bǐ) do not use {很} (hěn). For emphasis use {更} (gèng).') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '太重 (tài zhòng)', b: T('too heavy') }, { a: '更重 (gèng zhòng)', b: T('heavier') }, { a: '最重 (zuì zhòng)', b: T('the heaviest') }, { a: '一样重 (yīyàng zhòng)', b: T('equally heavy') }], answer: [0, 1, 2, 3], explanation: T('The adjective {重} (zhòng) does not change; the word before it does.') },
  ],
};
