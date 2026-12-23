import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('The weqatal and Deuteronomy 6:4-7'),
  subtitle: T('שְׁמַע יִשְׂרָאֵל; וְאָהַבְתָּ'),
  section: T('Readings and combined forms'),
  bibleRef: ['DEU.6.4-7'],
  body: C(`You already know that {וַ} with the yiqtol tells the past. There is also the reverse pair: {וְ} (ve) with the qatal, the weqatal, which often points to the future or to a command.

## Verse 4

{שְׁמַע} (shemaʿ) "hear" is an imperative. {יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד} (Adonai elohenu Adonai eḥad) has no verb: "the Lord is our God, the Lord is one" is one of the possible translations.

## Verse 5

{וְאָהַבְתָּ} (veahavta) looks like "and you loved", but after a command it means "you shall love". {בְּכָל־לְבָבְךָ} (bekhol levavekha) is "with all your heart". {מְאֹד}, which you know as "very", is a noun here, "might": {מְאֹדֶךָ} (meodekha).

## Verses 6 and 7

{וְהָיוּ} (vehayu) "and they shall be" is another weqatal, and its subject is {הַדְּבָרִים הָאֵלֶּה} (haddevarim haelle) "these words". {מְצַוְּךָ} (metsavvekha) "commanding you" is a Piel participle with a suffix. {וְשִׁנַּנְתָּם} (veshinnantam) "and you shall repeat them" ends in the suffix {־ם}, "them". {בְּשִׁבְתְּךָ} (beshivtekha) is "when you sit", the infinitive of {יָשַׁב}.`),
  vocab: [
    V('אָהַב', 'אָהַב', 'to love'),
    V('לֵבָב', 'לֵבָב', 'heart'),
    V('נֶפֶשׁ', 'נֶפֶשׁ', 'life, soul'),
    V('מְאֹד', 'מְאֹד', 'very; here, might'),
    V('צִוָּה', 'צִוָּה', 'to command'),
    V('שִׁנֵּן', 'שִׁנֵּן', 'to repeat, teach diligently'),
    V('זֶה', 'זֶה', 'this (masculine)'),
    V('זֹאת', 'זֹאת', 'this (feminine)'),
    V('אֵלֶּה', 'אֵלֶּה', 'these'),
    V('דֶּרֶךְ', 'דֶּרֶךְ', 'way, road'),
  ],
  rules: [
    { n: '1', text: T('{וַ} + yiqtol: usually past, in sequence. {וְ} + qatal: often future or command, in sequence.') },
    { n: '2', text: T('The weqatal carries on the tone of the verb before it: after a command, it commands.') },
    { n: '3', text: T('"This" comes after the noun, both with the article: {הַדָּבָר הַזֶּה} (haddavar hazze) "this word".') },
  ],
  notes: [
    { label: T('A heart that thinks'), text: T('{לֵב} (lev) or {לֵבָב} (levav) "heart" is, in the Bible, also the place of thought and decision, not only of feeling.') },
  ],
  examples: [
    { text: 'שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד', translit: 'shemaʿ yisrael Adonai elohenu Adonai eḥad', gloss: T('Hear, Israel: the Lord is our God, the Lord is one.') },
    { text: 'וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ', translit: 'veahavta et Adonai elohekha bekhol levavekha', gloss: T('And you shall love the Lord your God with all your heart.') },
    { text: 'וְהָיוּ הַדְּבָרִים הָאֵלֶּה … עַל־לְבָבֶךָ', translit: 'vehayu haddevarim haelle … ʿal levavekha', gloss: T('And these words shall be on your heart.') },
  ],
  tables: [
    { caption: T('The four paths of the verb'), head: [T('Form'), T('Example'), T('Common use')], rows: [['qatal', 'שָׁמַר', T('he kept')], ['wayyiqtol', 'וַיִּשְׁמֹר', T('and he kept')], ['yiqtol', 'יִשְׁמֹר', T('he will keep')], ['weqatal', 'וְשָׁמַר', T('and he will keep')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How is {וְאָהַבְתָּ} understood in Deuteronomy 6:5?'), options: [T('and you loved'), T('and you shall love'), T('and he loved')], answer: 1, explanation: T('It is a weqatal after the command {שְׁמַע}: it goes on commanding.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "one": {יְהוָה} ___'), answer: 'אֶחָד', hint: T('It is the last word of Deuteronomy 6:4, masculine.'), explanation: T('The number "one" comes after the noun, like an adjective.') },
    { kind: 'choose', prompt: T('What does the {־ם} of {וְשִׁנַּנְתָּם} refer to?'), options: [T('to the sons'), T('to {הַדְּבָרִים} "the words"'), T('to the Lord')], answer: 1, explanation: T('It is the words that are repeated; the sons come next, with {לְ}: {לְבָנֶיךָ} (levanekha) "to your sons".') },
    { kind: 'match', prompt: T('Match the form with its translation.'), pairs: [{ a: 'שָׁמַר', b: T('he kept') }, { a: 'יִשְׁמֹר', b: T('he will keep') }, { a: 'שְׁמֹר', b: T('keep!') }, { a: 'וַיִּשְׁמֹר', b: T('and he kept') }], answer: [0, 1, 2, 3], explanation: T('{וַ} with dagesh takes the yiqtol into past narrative.') },
  ],
};
