import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Prepositions'),
  subtitle: T('בַּבַּיִת, לַמֶּלֶךְ, מֵאֶרֶץ'),
  section: T('Prepositions, comparison, questions and time'),
  bibleRef: ['GEN.2.2', 'GEN.12.4', 'PSA.121.7', 'PSA.136.1'],
  body: C(`Three prepositions have a single letter and are attached to the next word: {בְּ} (be) "in, with", {כְּ} (ke) "like, as", {לְ} (le) "to, for".

## With the article

When the word has the article, its {ה} disappears and the preposition keeps the vowel: {בְּ} + {הַבַּיִת} gives {בַּבַּיִת} (babbayit) "in the house". In the same way, {לַמֶּלֶךְ} (lammelekh) "to the king". Without the article, {לְמֶלֶךְ} (lemelekh) is "to a king".

## Before a sheva

Two letters in a row with sheva do not begin a word, so the first one takes "i": {בִּדְבַר} (bidvar) "by the word of".

## "From", "out of"

{מִן} (min) can stand apart, but it is often attached and its {נ} merges into the next letter: {מִכָּל} (mikkol) "from all". Before a guttural, the vowel becomes long: {מֵאֶרֶץ} (meerets) "from the land".

## The ones that stand apart

{אֶל} (el) "to, toward", {עַל} (ʿal) "on, over", {עִם} (ʿim) "with", {תַּחַת} (taḥat) "under, in place of", {אַחֲרֵי} (aḥare) "after", {לִפְנֵי} (lifne) "before, in front of", {בֵּין} (ben) "between". They also take suffixes: {עָלַי} (ʿalay) "on me", {אַחֲרָיו} (aḥarav) "after him".`),
  vocab: [
    V('בְּ', 'בְּ', 'in, with, by'),
    V('לְ', 'לְ', 'to, for'),
    V('מִן', 'מִן', 'from, out of'),
    V('אֶל', 'אֶל', 'to, toward'),
    V('עִם', 'עִם', 'with'),
    V('תַּחַת', 'תַּחַת', 'under, in place of'),
    V('אַחֲרֵי', 'אַחֲרֵי', 'after, behind'),
    V('לִפְנֵי', 'לִפְנֵי', 'before, in front of'),
    V('בֵּין', 'בֵּין', 'between'),
    V('מָקוֹם', 'מָקוֹם', 'place'),
  ],
  rules: [
    { n: '1', text: T('{בְּ}, {כְּ}, {לְ} absorb the article: {לְ} + {הַמֶּלֶךְ} gives {לַמֶּלֶךְ}.') },
    { n: '2', text: T('{מִן} attached: dagesh in the next letter, or {מֵ} before a guttural and before {ר}.') },
    { n: '3', text: T('Before a sheva, {בְּ}, {כְּ} and {לְ} take "i".') },
  ],
  notes: [
    { label: T('Two words {אֵת}'), text: T('{אֵת} (et) can also be "with". With a suffix the two are told apart: {אִתּוֹ} (itto) is "with him", and {אֹתוֹ} (oto) is "him", direct object.') },
  ],
  examples: [
    { text: 'בַּיּוֹם הַשְּׁבִיעִי', translit: 'bayyom hashsheviʿi', gloss: T('On the seventh day.') },
    { text: 'וַיֵּלֶךְ אִתּוֹ לוֹט', translit: 'vayyelekh itto lot', gloss: T('And Lot went with him.') },
    { text: 'יְהוָה יִשְׁמָרְךָ מִכָּל־רָע', translit: 'Adonai yishmorkha mikkol raʿ', gloss: T('The Lord will keep you from all evil.') },
    { text: 'הוֹדוּ לַיהוָה כִּי־טוֹב', translit: 'hodu ladonai ki tov', gloss: T('Give thanks to the Lord, for he is good.') },
  ],
  tables: [
    { caption: T('With and without the article'), head: [T('Preposition'), T('Without article'), T('With article')], rows: [['בְּ', 'בְּבַיִת', 'בַּבַּיִת'], ['כְּ', 'כְּמֶלֶךְ', 'כַּמֶּלֶךְ'], ['לְ', 'לְמֶלֶךְ', 'לַמֶּלֶךְ'], ['לְ + א', 'לְאִישׁ', 'לָאִישׁ']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {בַּבַּיִת} mean?'), options: [T('in the house'), T('in a house'), T('from the house')], answer: 0, explanation: T('The "a" and the dagesh show that the article is in there.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {לְ} and {הַמֶּלֶךְ}: ___ "to the king".'), answer: 'לַמֶּלֶךְ', hint: T('The {ה} of the article disappears.'), explanation: T('{לְ} takes the vowel of the article, and the dagesh stays in the {מ}.') },
    { kind: 'choose', prompt: T('Which of these words contains {מִן}?'), options: [T('מֵאֶרֶץ'), T('מֶלֶךְ'), T('מָקוֹם')], answer: 0, explanation: T('It is "from the land": before {א}, the {נ} cannot double the letter and the vowel becomes {מֵ}.') },
    { kind: 'match', prompt: T('Match the preposition with its meaning.'), pairs: [{ a: 'תַּחַת', b: T('under') }, { a: 'אַחֲרֵי', b: T('after') }, { a: 'לִפְנֵי', b: T('in front of') }, { a: 'בֵּין', b: T('between') }], answer: [0, 1, 2, 3], explanation: T('{לִפְנֵי} contains {פָּנִים} "face": "to the face of", that is, in front.') },
  ],
};
