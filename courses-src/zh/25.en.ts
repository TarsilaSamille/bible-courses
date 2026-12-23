import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Reading: Psalm 23:1-4'),
  subtitle: T('耶和华是我的牧者'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-4'],
  body: C(`Psalm 23 uses short sentences and, up to verse 3, hardly any linking words.

## Verse 1

{耶和华是我的牧者} (Yēhéhuá shì wǒ de mùzhě) is A {是} (shì) B: "the Lord is my shepherd". {牧者} (mùzhě) is "one who shepherds". Then comes {我必不致缺乏} (wǒ bì bùzhì quēfá): {必} (bì) gives certainty, {不致} (bùzhì) is "not come to the point of", and the verb "to lack" has no object.

## Verse 2

{他使我躺卧在青草地上} (tā shǐ wǒ tǎngwò zài qīng cǎodì shàng): {他} (tā) acts, {我} (wǒ) lies down. The place comes after the verb, with {在} (zài)… {上} (shàng). In the second half the subject is missing: {领我} (lǐng wǒ)… "leads me". It is still {他} (tā).

## Verse 3

{引导我走义路} (yǐndǎo wǒ zǒu yì lù): {我} (wǒ) is led and is the one who walks. Before it stands the reason, {为自己的名} (wèi zìjǐ de míng) "for his own name".

## Verse 4

{虽然} (suīrán)… {也} (yě) is "even though… still". And here something changes: up to verse 3 the psalm spoke about {他} (tā); now it speaks to {你} (nǐ): {你与我同在} (nǐ yǔ wǒ tóng zài) "you are with me". At the end {都} (dōu) gathers the rod and the staff: both give comfort.`),
  vocab: [
    V('耶和华', '耶和华', 'the LORD, Yahweh (Yēhéhuá)'),
    V('牧者', '牧者', 'shepherd (mùzhě)'),
    V('缺乏', '缺乏', 'to lack (quēfá)'),
    V('躺卧', '躺卧', 'to lie down (tǎngwò)'),
    V('青草地', '青草地', 'green pasture (qīng cǎodì)'),
    V('领', '领', 'to lead (lǐng)'),
    V('灵魂', '灵魂', 'soul (línghún)'),
    V('引导', '引导', 'to guide (yǐndǎo)'),
    V('义路', '义路', 'right path (yì lù)'),
    V('与', '与', 'with, and (written) (yǔ)'),
    V('同在', '同在', 'to be together with (tóng zài)'),
    V('都', '都', 'all, both (dōu)'),
  ],
  rules: [
    { n: '1', text: T('A subject stated once holds for the following clauses, until it changes.') },
    { n: '2', text: T('{都} (dōu) stands before the verb and gathers what came before.') },
    { n: '3', text: T('{与} (yǔ)… {同在} (tóng zài): to be with someone.') },
  ],
  notes: [
    { label: T('Reason and benefit: {为} (wèi)'), text: T('{为} (wèi) shows the reason or the one who benefits: in John 10:11 the shepherd {为羊舍命} (wèi yáng shě mìng), "gives his life for the sheep".') },
  ],
  examples: [
    { text: '耶和华是我的牧者，我必不致缺乏。', translit: 'Yēhéhuá shì wǒ de mùzhě, wǒ bì bùzhì quēfá.', gloss: T('The Lord is my shepherd; I shall not want.') },
    { text: '他使我躺卧在青草地上，领我在可安歇的水边。', translit: 'Tā shǐ wǒ tǎngwò zài qīng cǎodì shàng, lǐng wǒ zài kě ānxiē de shuǐ biān.', gloss: T('He makes me lie down in green pastures; he leads me beside restful waters.') },
    { text: '为自己的名引导我走义路。', translit: 'Wèi zìjǐ de míng yǐndǎo wǒ zǒu yì lù.', gloss: T('He guides me on right paths for his own name.') },
    { text: '我虽然行过死荫的幽谷，也不怕遭害，因为你与我同在', translit: 'Wǒ suīrán xíngguò sǐyìn de yōugǔ, yě bù pà zāo hài, yīnwèi nǐ yǔ wǒ tóng zài', gloss: T('Even though I pass through the valley of the shadow of death, I fear no harm, for you are with me.') },
  ],
  tables: [
    { caption: T('Who does each verb'), head: [T('Verse'), T('Verb'), T('Who acts'), T('Is it written?')], rows: [['1', '缺乏 (quēfá)', '我 (wǒ)', T('yes')], ['2', '使 (shǐ)', '他 (tā)', T('yes')], ['2', '领 (lǐng)', '他 (tā)', T('no')], ['3', '引导 (yǐndǎo)', '他 (tā)', T('no')], ['3', '走 (zǒu)', '我 (wǒ)', T('yes, as the object of 引导 (yǐndǎo)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('To whom does the psalm speak in verse 4?'), options: [T('to the sheep'), T('to God, called 你 (nǐ)'), T('to the enemies')], answer: 1, explanation: T('In verses 1 to 3 God is {他} (tā); in verse 4 he becomes {你} (nǐ).') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "to make": "他___我躺卧在青草地上" ("he makes me lie down in green pastures"), as in verse 2.'), answer: '使', hint: T('It also appears in "angel".'), explanation: T('{使} (shǐ) + {我} (wǒ) + what I do.') },
    { kind: 'choose', prompt: T('Who is the subject of {领我} (lǐng wǒ) "leads me", in verse 2?'), options: [T('我 (wǒ)'), T('他 (tā), stated in the clause before'), T('青草地 (qīng cǎodì)')], answer: 1, explanation: T('The subject is not repeated because it stays the same.') },
    { kind: 'match', prompt: T('Match the words of the psalm with their meaning.'), pairs: [{ a: '牧者 (mùzhě)', b: T('shepherd') }, { a: '灵魂 (línghún)', b: T('soul') }, { a: '义路 (yì lù)', b: T('right path') }, { a: '同在 (tóng zài)', b: T('to be with') }], answer: [0, 1, 2, 3], explanation: T('{路} (lù) "road" and {在} (zài) "to be at" were already known and help to guess the new ones.') },
  ],
};
