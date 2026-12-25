import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Nouns: gender and number'),
  subtitle: T('סוּס, סוּסִים; תּוֹרָה, תּוֹרוֹת'),
  section: T('Nouns, adjectives and pronouns'),
  bibleRef: ['GEN.1.27', 'GEN.5.4', 'GEN.27.22'],
  body: C(`Every Hebrew noun is masculine or feminine. There is a singular, a plural and, for some words, a dual, which shows a pair.

## The feminine

The masculine singular has no mark. The feminine often ends in {־ָה} or in {־ת}: {תּוֹרָה} (tora) "teaching", {בַּת} (bat) "daughter", {בְּרִית} (berit) "covenant".

## The plural

The common masculine ending is {־ִים}: {סוּס} (sus) "horse", {סוּסִים} (susim) "horses". The feminine one is {־וֹת}: {תּוֹרוֹת} (torot) "teachings, laws".

## The dual

The ending {־ַיִם} appears with things that come in pairs: {יָד} (yad) "hand", {יָדַיִם} (yadayim) "two hands, hands". It is also in {יוֹמַיִם} (yomayim) "two days".

## The ending can mislead

The plural ending does not always show the gender. {אָב} (av) "father" is masculine and makes {אָבוֹת} (avot). {עִיר} (ʿir) "city" is feminine and makes {עָרִים} (ʿarim). {אִשָּׁה} (ishsha) "woman" makes {נָשִׁים} (nashim).

## Feminines without a mark

{אֶרֶץ} (erets) "land, earth" and, as a rule, {רוּחַ} (ruaḥ) "spirit" are feminine. Body parts that come in pairs are also usually feminine, such as {יָד} and {עַיִן} (ʿayin) "eye".`),
  vocab: [
    V('סוּס', 'סוּס', 'horse'),
    V('בֵּן', 'בֵּן', 'son'),
    V('בַּת', 'בַּת', 'daughter'),
    V('אִשָּׁה', 'אִשָּׁה', 'woman'),
    V('יָד', 'יָד', 'hand'),
    V('עַיִן', 'עַיִן', 'eye'),
    V('דָּבָר', 'דָּבָר', 'word, thing'),
    V('זָכָר', 'זָכָר', 'male'),
    V('נְקֵבָה', 'נְקֵבָה', 'female'),
    V('יֶלֶד', 'יֶלֶד', 'boy, child'),
  ],
  rules: [
    { n: '1', text: T('Plural: {־ִים} as a rule for the masculine, {־וֹת} as a rule for the feminine.') },
    { n: '2', text: T('The dual {־ַיִם} shows a pair.') },
    { n: '3', text: T('Learn the gender and the plural together with the word: {אָב}, {אָבוֹת}, masculine.') },
  ],
  notes: [
    { label: T('Plural in form'), text: T('{אֱלֹהִים} (elohim) has a plural ending. When it is the God of Israel, the verb is usually singular: "God created". When it means gods, the verb is plural. {שָׁמַיִם} (shamayim) "heavens" and {מַיִם} (mayim) "water" have no singular in use.') },
  ],
  examples: [
    { text: 'זָכָר וּנְקֵבָה', translit: 'zakhar uneqeva', gloss: T('Male and female.') },
    { text: 'וַיּוֹלֶד בָּנִים וּבָנוֹת', translit: 'vayyoled banim uvanot', gloss: T('And he fathered sons and daughters.') },
    { text: 'וְהַיָּדַיִם יְדֵי עֵשָׂו', translit: 'vehayyadayim yede ʿesav', gloss: T('But the hands are the hands of Esau.') },
  ],
  tables: [
    { caption: T('Singular and plural'), head: [T('Meaning'), 'Singular', 'Plural', T('Gender')], rows: [[T('horse'), 'סוּס', 'סוּסִים', T('masculine')], [T('word'), 'דָּבָר', 'דְּבָרִים', T('masculine')], [T('son'), 'בֵּן', 'בָּנִים', T('masculine')], [T('daughter'), 'בַּת', 'בָּנוֹת', T('feminine')], [T('father'), 'אָב', 'אָבוֹת', T('masculine')], [T('woman'), 'אִשָּׁה', 'נָשִׁים', T('feminine')], [T('city'), 'עִיר', 'עָרִים', T('feminine')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {אָב}?'), options: [T('אָבוֹת'), T('אָבִים'), T('אָבַיִם')], answer: 0, explanation: T('{אָב} is masculine, but makes its plural in {־וֹת}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the plural of {סוּס}: ___ "horses".'), answer: 'סוּסִים', hint: T('It is the most common masculine ending.'), explanation: T('The ending {־ִים} is added to the word, which does not change.') },
    { kind: 'choose', prompt: T('What does the ending of {יָדַיִם} show?'), options: [T('a pair'), T('a single thing'), T('a question')], answer: 0, explanation: T('{־ַיִם} is the dual, the number for what comes in twos.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'בֵּן', b: 'בָּנִים' }, { a: 'בַּת', b: 'בָּנוֹת' }, { a: 'אִשָּׁה', b: 'נָשִׁים' }, { a: 'עִיר', b: 'עָרִים' }], answer: [0, 1, 2, 3], explanation: T('These plurals are irregular: learn them together with the singular.') },
  ],
};
