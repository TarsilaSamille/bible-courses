import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Reading: Psalm 23'),
  subtitle: T('主はわたしの牧者 (Shu wa watashi no bokusha)'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Read each verse looking first for the verb at the end.

## The shepherd (v. 1)

{主はわたしの牧者であって} (Shu wa watashi no bokusha de atte): {であって} is {である} (de aru) in the {て} (te) form, "is my shepherd and…". Then comes {わたしには乏しいことがない} (watashi ni wa toboshii koto ga nai), literally "for me there is no lack".

## The care (v. 2-3)

{緑の牧場} (midori no makiba) is "green pasture". {伏させ} (fusase) is causative: he makes me lie down. {伴われる} (tomonawareru) and {導かれる} (michibikareru) look passive, but the Lord is the one who acts. It is the form of respect: "he takes me with him", "he leads me".

## The turn (v. 4)

Up to here the psalm speaks about the Lord. In verse 4 it begins to speak to him: {あなたがわたしと共におられるからです} (anata ga watashi to tomo ni orareru kara desu) "because you are with me". The tone becomes polite: {恐れません} (osoremasen) "I do not fear".

## The table and the house (v. 5-6)

{わたしの杯はあふれます} (watashi no sakazuki wa afuremasu) "my cup overflows". The end looks ahead: {住むでしょう} (sumu deshō) "I will live". {でしょう} is the polite form of {であろう} (de arō).`),
  vocab: [
    V('牧者', '牧者', 'bokusha, shepherd'),
    V('乏しい', '乏しい', 'toboshii, scarce, lacking'),
    V('緑', '緑', 'midori, green'),
    V('牧場', '牧場', 'makiba, pasture'),
    V('魂', '魂', 'tamashii, soul'),
    V('谷', '谷', 'tani, valley'),
    V('恐れる', '恐れる', 'osoreru, to fear'),
    V('導く', '導く', 'michibiku, to lead'),
    V('杯', '杯', 'sakazuki, cup'),
    V('住む', '住む', 'sumu, to live (somewhere)'),
  ],
  rules: [
    { n: '1', text: T('Look at who acts: passive and respect have the same ending.') },
    { n: '2', text: T('{から} (kara) at the end of a clause is "because".') },
    { n: '3', text: T('{でしょう} (deshō) is the polite {であろう} (de arō).') },
  ],
  notes: [
    { label: T('Another reading of the same kanji'), text: T('{牧場} is read {まきば} (makiba) in the psalm, a kun reading. For a stock farm today the on reading is common, {ぼくじょう} (bokujō).') },
  ],
  examples: [
    { text: '主はわたしの牧者であって、わたしには乏しいことがない', translit: 'Shu wa watashi no bokusha de atte, watashi ni wa toboshii koto ga nai.', gloss: T('The Lord is my shepherd, and I lack nothing.') },
    { text: '主はわたしを緑の牧場に伏させ、いこいのみぎわに伴われる', translit: 'Shu wa watashi o midori no makiba ni fusase, ikoi no migiwa ni tomonawareru.', gloss: T('The Lord makes me lie down in a green pasture and takes me with him to the water\'s edge, a place of rest.') },
    { text: 'わざわいを恐れません。あなたがわたしと共におられるからです', translit: 'Wazawai o osoremasen. Anata ga watashi to tomo ni orareru kara desu.', gloss: T('I do not fear any harm, because you are with me.') },
    { text: 'わたしはとこしえに主の宮に住むでしょう', translit: 'Watashi wa tokoshie ni Shu no miya ni sumu deshō.', gloss: T('I will live forever in the house of the Lord.') },
  ],
  tables: [
    { caption: T('The verbs of the psalm'), head: [T('Verse'), T('Form'), 'Base', T('What it is')], rows: [['2', '伏させ (fusase)', '伏す (fusu)', T('causative')], ['2', '伴われる (tomonawareru)', '伴う (tomonau)', T('respect')], ['3', '導かれる (michibikareru)', '導く (michibiku)', T('respect')], ['4', '恐れません (osoremasen)', '恐れる (osoreru)', T('polite negative')], ['5', 'あふれます (afuremasu)', 'あふれる (afureru)', T('polite')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In verse 3, {導かれる} (michibikareru) means:'), options: [T('he is led by me'), T('he leads, said with respect'), T('he does not lead')], answer: 1, explanation: T('The one who acts is {主} (Shu) "the Lord", and {わたしを} (watashi o) receives the action. The ending shows honor.') },
  exercises: [
    { kind: 'fill', prompt: T('"Because you are with me": {あなたがわたしと共におられる} (anata ga watashi to tomo ni orareru) ___ {です} (desu). Two hiragana letters.'), answer: 'から', hint: T('It is the word that gives the reason.'), explanation: T('{から} (kara) after the verb gives the reason for not fearing.') },
    { kind: 'choose', prompt: T('What changes in verse 4?'), options: [T('the Lord begins to speak'), T('the psalm begins to speak to the Lord'), T('the psalm begins to speak to the sheep')], answer: 1, explanation: T('{あなた} (anata) "you" appears, said to the Lord.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '牧者 (bokusha)', b: T('shepherd') }, { a: '魂 (tamashii)', b: T('soul') }, { a: '谷 (tani)', b: T('valley') }, { a: '杯 (sakazuki)', b: T('cup') }], answer: [0, 1, 2, 3], explanation: T('They appear in verses 1, 3, 4 and 5, in that order.') },
  ],
};
