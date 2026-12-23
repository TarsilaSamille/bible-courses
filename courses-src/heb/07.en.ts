import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The construct state: "the king\'s house"'),
  subtitle: T('בֵּית הַמֶּלֶךְ, דְּבַר יְהוָה'),
  section: T('First texts'),
  bibleRef: ['SNG.1.1', 'JER.1.4', 'EXO.3.6'],
  body: C(`To say "the king's house", Hebrew usually has no word for "of". It puts the two nouns side by side: {בֵּית הַמֶּלֶךְ} (bet hammelekh). The first is in the construct state, the form of a noun that leans on the next one.

## What changes in the form

Often the vowel shortens: {דָּבָר} (davar) "word" becomes {דְּבַר} (devar). The ending {־ָה} becomes {־ַת}: {תּוֹרָה} (tora) "law", {תּוֹרַת} (torat). The plural {־ִים} becomes {־ֵי}: {דְּבָרִים} (devarim), {דִּבְרֵי} (divre). Others, such as {מֶלֶךְ} (melekh) and {שֵׁם} (shem) "name", do not change in the singular.

## Where the article goes

The article goes only on the last noun, and it counts for the whole group: {בֵּית הַמֶּלֶךְ} "the house of the king"; {בֵּית מֶלֶךְ} (bet melekh) "a king's house". A proper name is already definite: {דְּבַר יְהוָה} (devar Adonai) "the word of the Lord".

## Nothing in between

The two nouns stay together. An adjective waits until the end: {בֵּית הַמֶּלֶךְ הַגָּדוֹל} (bet hammelekh haggadol) can be "the king's great house" or "the great king's house". The context decides.`),
  vocab: [
    V('בֵּית', 'בַּיִת', 'house of'),
    V('דְּבַר', 'דָּבָר', 'word of'),
    V('שֵׁם', 'שֵׁם', 'name'),
    V('שִׁיר', 'שִׁיר', 'song'),
    V('אֱלֹהֵי', 'אֱלֹהִים', 'God of'),
    V('אֵשֶׁת', 'אִשָּׁה', 'wife of'),
    V('עֶבֶד', 'עֶבֶד', 'servant'),
    V('עַם', 'עַם', 'people'),
    V('הֵיכָל', 'הֵיכָל', 'temple, palace'),
    V('נָבִיא', 'נָבִיא', 'prophet'),
  ],
  rules: [
    { n: '1', text: T('The first noun goes into the construct; the second says of whom or of what.') },
    { n: '2', text: T('The article stays only on the last noun of the chain.') },
    { n: '3', text: T('{־ָה} becomes {־ַת}, and {־ִים} becomes {־ֵי}.') },
  ],
  notes: [
    { label: T('A superlative with two nouns'), text: T('Repeating the noun in the plural gives the highest degree: {שִׁיר הַשִּׁירִים} (shir hashshirim) "the song of songs" is the finest of songs.') },
  ],
  examples: [
    { text: 'שִׁיר הַשִּׁירִים אֲשֶׁר לִשְׁלֹמֹה', translit: 'shir hashshirim asher lishlomo', gloss: T('The song of songs, which is Solomon\'s.') },
    { text: 'וַיְהִי דְבַר־יְהוָה אֵלַי', translit: 'vayehi devar Adonai elay', gloss: T('And the word of the Lord came to me.') },
    { text: 'אֱלֹהֵי אַבְרָהָם אֱלֹהֵי יִצְחָק', translit: 'elohe avraham elohe yitsḥaq', gloss: T('The God of Abraham, the God of Isaac.') },
  ],
  tables: [
    { caption: T('Absolute and construct'), head: [T('Meaning'), T('Absolute'), T('Construct')], rows: [[T('house'), 'בַּיִת', 'בֵּית'], [T('word'), 'דָּבָר', 'דְּבַר'], [T('words'), 'דְּבָרִים', 'דִּבְרֵי'], [T('law'), 'תּוֹרָה', 'תּוֹרַת'], [T('son'), 'בֵּן', 'בֶּן'], [T('sons'), 'בָּנִים', 'בְּנֵי'], [T('woman, wife'), 'אִשָּׁה', 'אֵשֶׁת'], [T('king'), 'מֶלֶךְ', 'מֶלֶךְ']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the house of the king"?'), options: [T('הַבַּיִת הַמֶּלֶךְ'), T('בֵּית הַמֶּלֶךְ'), T('בֵּית מֶלֶךְ')], answer: 1, explanation: T('The article goes only on the last noun; without it, it would be "a king\'s house".') },
  exercises: [
    { kind: 'fill', prompt: T('Put {תּוֹרָה} in the construct: ___ {יְהוָה} "the law of the Lord".'), answer: 'תּוֹרַת', hint: T('The last letter changes.'), explanation: T('The feminine ending {־ָה} becomes {־ַת} in the construct.') },
    { kind: 'choose', prompt: T('In {דִּבְרֵי הַנָּבִיא}, what is in the construct?'), options: [T('the second word'), T('the first word'), T('both words')], answer: 1, explanation: T('"The words of the prophet": {דִּבְרֵי} is the construct plural of {דָּבָר}, and {הַנָּבִיא} is absolute.') },
    { kind: 'match', prompt: T('Match the absolute with the construct.'), pairs: [{ a: 'בַּיִת', b: 'בֵּית' }, { a: 'בָּנִים', b: 'בְּנֵי' }, { a: 'אִשָּׁה', b: 'אֵשֶׁת' }, { a: 'דָּבָר', b: 'דְּבַר' }], answer: [0, 1, 2, 3], explanation: T('The construct is usually shorter, because the word leans on the next one.') },
  ],
};
