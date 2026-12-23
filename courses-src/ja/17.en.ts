import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The clause before the noun'),
  subtitle: T('信じる者 (shinjiru mono), 来た人 (kita hito)'),
  section: T('The verb'),
  bibleRef: ['JHN.3.16', 'MAT.5.14', 'ROM.8.28', 'PSA.121.2'],
  body: C(`In "the person who came", English puts the description after the noun and links it with "who". Japanese puts the whole clause before the noun, with no linking word.

## How it works

{来た} (kita) is "came". In front of {人} (hito) "person", we get {来た人} (kita hito) "the person who came". In the same way, {信じる者} (shinjiru mono) is "the one who believes".

## With more pieces

The clause in front can have particles: {水を飲む人} (mizu o nomu hito) "the person who drinks water". The verb usually stays in the plain form, even in a polite text.

## A verb that becomes a noun

{こと} (koto) "fact, thing" turns the action into a noun: {信じること} (shinjiru koto) "believing, the act of believing".

## Being able to

With {こと} you also say what is possible: {見ることができる} (miru koto ga dekiru) "to be able to see". The negative is {見ることができない} (miru koto ga dekinai).

## How to read

If a noun comes right after a plain verb, the clause up to that point describes that noun. Read the noun first, then go back.`),
  vocab: [
    V('者', '者', 'mono, the one who, person'),
    V('こと', 'こと', 'koto, fact, thing'),
    V('できる', 'できる', 'dekiru, to be able, to be possible'),
    V('御子', '御子', 'miko, the Son (of God)'),
    V('隠れる', '隠れる', 'kakureru, to be hidden'),
    V('愛する', '愛する', 'aisuru, to love'),
    V('造る', '造る', 'tsukuru, to make, to create'),
    V('助け', '助け', 'tasuke, help'),
  ],
  rules: [
    { n: '1', text: T('Clause + noun: the clause describes the noun.') },
    { n: '2', text: T('Verb + {こと} (koto): the action becomes a noun.') },
    { n: '3', text: T('Verb + {ことができる} (koto ga dekiru): to be able to do.') },
  ],
  notes: [
    { label: T('{が} (ga) or {の} (no) inside the clause'), text: T('In the clause that describes, the one who acts takes {が} (ga), and sometimes {の} (no): {神が造った人} (Kami ga tsukutta hito) and {神の造った人} (Kami no tsukutta hito) are both "the person whom God made".') },
  ],
  examples: [
    { text: '御子を信じる者', translit: 'miko o shinjiru mono', gloss: T('The one who believes in the Son.') },
    { text: '山の上にある町は隠れることができない', translit: 'Yama no ue ni aru machi wa kakureru koto ga dekinai.', gloss: T('A town that is on top of a mountain cannot be hidden.') },
    { text: '神を愛する者たち', translit: 'Kami o aisuru monotachi', gloss: T('Those who love God.') },
    { text: '天と地を造られた主から来る', translit: 'Ten to chi o tsukurareta Shu kara kuru.', gloss: T('It comes from the Lord, who made heaven and earth.') },
  ],
  tables: [
    { caption: T('The description comes first'), head: [T('Japanese'), T('Reading'), T('Meaning')], rows: [['来る人', 'kuru hito', T('the person who comes')], ['来ない人', 'konai hito', T('the person who does not come')], ['来た人', 'kita hito', T('the person who came')], ['パンを食べる子供', 'pan o taberu kodomo', T('the child who eats bread')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "the person who came"?'), options: [T('人が来た (hito ga kita)'), T('来る人 (kuru hito)'), T('来た人 (kita hito)')], answer: 2, explanation: T('The verb in the past goes before the noun. {人が来た} (hito ga kita) is the full sentence "a person came".') },
  exercises: [
    { kind: 'fill', prompt: T('"The person who drinks water": {水} (mizu) {を} (o) {飲む} (nomu) ___. The kanji for "person", read hito.'), answer: ['人', 'ひと'], hint: T('A single kanji, two strokes.'), explanation: T('The noun described comes at the end, after the clause that describes it.') },
    { kind: 'choose', prompt: T('{見ることができない} (miru koto ga dekinai) means:'), options: [T('does not want to see'), T('can see'), T('cannot see')], answer: 2, explanation: T('{できない} (dekinai) is the negative of {できる} (dekiru) "to be possible".') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '信じる者 (shinjiru mono)', b: T('the one who believes') }, { a: '信じない者 (shinjinai mono)', b: T('the one who does not believe') }, { a: '信じた者 (shinjita mono)', b: T('the one who believed') }, { a: '信じること (shinjiru koto)', b: T('the act of believing') }], answer: [0, 1, 2, 3], explanation: T('{者} (mono) is the person; {こと} (koto) is the action.') },
  ],
};
