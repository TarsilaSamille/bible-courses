import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('The missing subject and Bible formulas'),
  subtitle: T('看哪！ · 阿们 · 直到永远'),
  section: T('The sentence'),
  bibleRef: ['LUK.15.20', 'MAT.7.7', 'JHN.1.29'],
  body: C(`In Chinese the subject can be left out when we already know who it is. The verb gives no clue, because it does not change; the context helps.

## The same person goes on

In Luke 15:20 we read {于是起来，往他父亲那里去} (yúshì qǐlái, wǎng tā fùqīn nàlǐ qù): "so he got up and went to his father". Two verbs and no subject. It is the younger son, who was speaking in the verse before. When the person changes, they are usually named: right after, {他父亲} (tā fùqīn) appears.

## In commands and advice

The subject may be missing: {不要怕} (bùyào pà). But it may also stay: {你们祈求} (nǐmen qíqiú) "ask".

## Formulas

{看哪} (kàn na) "behold, look" draws attention. {有福了} (yǒu fú le) "blessed" closes the first part of each Beatitude. {愿你们平安} (yuàn nǐmen píng'ān) "peace be with you" is a greeting. {直到永远} (zhídào yǒngyuǎn) "forever" ends psalms and prayers. {阿们} (āmen) "amen" only copies the sound.

## {吧} (ba)

At the end of the sentence {吧} (ba) makes the command softer: {走吧} (zǒu ba) "go on, walk".`),
  vocab: [
    V('于是', '于是', 'then, so (yúshì)'),
    V('起来', '起来', 'to get up (qǐlái)'),
    V('往', '往', 'toward (wǎng)'),
    V('看哪', '看哪', 'behold (kàn na)'),
    V('阿们', '阿们', 'amen (āmen)'),
    V('永远', '永远', 'forever (yǒngyuǎn)'),
    V('直到', '直到', 'until (zhídào)'),
    V('祈求', '祈求', 'to ask (in prayer) (qíqiú)'),
    V('寻找', '寻找', 'to seek (xúnzhǎo)'),
    V('叩门', '叩门', 'to knock at the door (kòu mén)'),
    V('吧', '吧', 'softens the command (ba)'),
  ],
  rules: [
    { n: '1', text: T('If the person is the same as in the sentence before, the subject may be missing.') },
    { n: '2', text: T('If the person changes, they are usually named.') },
    { n: '3', text: T('The verb alone does not say who acts: go back to the last person named.') },
  ],
  notes: [
    { label: T('How {哪} (nǎ) is read'), text: T('In {看哪} (kàn na) the second character is a short exclamation, na. It is the same drawing as in {哪里} (nǎlǐ) "where?", with another role.') },
  ],
  examples: [
    { text: '于是起来，往他父亲那里去。', translit: 'Yúshì qǐlái, wǎng tā fùqīn nàlǐ qù.', gloss: T('So he got up and went to his father.') },
    { text: '你们祈求，就给你们；寻找，就寻见；叩门，就给你们开门。', translit: 'Nǐmen qíqiú, jiù gěi nǐmen; xúnzhǎo, jiù xúnjiàn; kòu mén, jiù gěi nǐmen kāi mén.', gloss: T('Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.') },
    { text: '看哪，神的羔羊，除去…世人罪孽的！', translit: 'Kàn na, Shén de gāoyáng, chúqù… shìrén zuìniè de!', gloss: T('Look, the Lamb of God, who takes away the sin of the world!') },
  ],
  tables: [
    { caption: T('Bible formulas'), head: [T('Formula'), T('Meaning'), T('Where it appears')], rows: [['看哪 (kàn na)', T('behold'), T('John 1:29')], ['有福了 (yǒu fú le)', T('blessed'), T('Matthew 5:3')], ['愿你们平安 (yuàn nǐmen píng\'ān)', T('peace be with you'), T('John 20:19')], ['直到永远 (zhídào yǒngyuǎn)', T('forever'), T('Psalm 23:6')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {于是起来，往他父亲那里去} (yúshì qǐlái, wǎng tā fùqīn nàlǐ qù), who gets up?'), options: [T('the younger son, named before'), T('the father'), T('the servants')], answer: 0, explanation: T('The subject is missing because it is still the person who was speaking. The father is the destination.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "amen", in two characters: "直到永远。___！"'), answer: ['阿们', '阿們', '阿门', '阿門'], hint: T('The characters only imitate the sound; the second is the one in the plural "we".'), explanation: T('{阿们} (āmen) comes from Hebrew by sound, and the meaning of the characters does not count.') },
    { kind: 'choose', prompt: T('What does {吧} (ba) do in {走吧} (zǒu ba)?'), options: [T('softens the command'), T('negates the command'), T('puts the verb in the past')], answer: 0, explanation: T('{吧} (ba) at the end sounds like an invitation or encouragement.') },
    { kind: 'match', prompt: T('Match the verb with its meaning, as in Matthew 7:7.'), pairs: [{ a: '祈求 (qíqiú)', b: T('to ask') }, { a: '寻找 (xúnzhǎo)', b: T('to seek') }, { a: '叩门 (kòu mén)', b: T('to knock') }], answer: [0, 1, 2], explanation: T('After each verb comes {就} (jiù) and the result.') },
  ],
};
