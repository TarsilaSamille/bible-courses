import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Passive and causative'),
  subtitle: T('呼ばれる (yobareru), 飲ませる (nomaseru)'),
  section: T('The verb'),
  bibleRef: ['MAT.5.9', 'MAT.7.7', 'JHN.4.7'],
  body: C(`Two endings change the role each person has in the action. The passive says that someone receives the action. The causative says that someone makes or lets another act.

## The passive

Group 1: the vowel becomes a and {れる} (reru) is added. {呼ぶ} (yobu) "to call" gives {呼ばれる} (yobareru) "to be called"; {救う} (sukuu) "to save" gives {救われる} (sukuwareru) "to be saved". Group 2: {られる} (rareru), as in {与えられる} (ataerareru) "to be given". {する} (suru) gives {される} (sareru) and {来る} (kuru) gives {来られる} (korareru).

The one who acts takes {に} (ni) or, in formal texts, {によって} (ni yotte).

## The causative

Group 1: vowel a and {せる} (seru). {飲む} (nomu) "to drink" gives {飲ませる} (nomaseru) "to give someone a drink". Group 2: {させる} (saseru), as in {食べさせる} (tabesaseru) "to feed". {する} (suru) gives {させる} (saseru) and {来る} (kuru) gives {来させる} (kosaseru).

## Passive or respect?

The passive ending is also the ending of respect. {神は言われた} (Kami wa iwareta) is "God said". Look at who is at the center of the sentence: if it is an honored person who acts, it is respect.`),
  vocab: [
    V('呼ぶ', '呼ぶ', 'yobu, to call'),
    V('救う', '救う', 'sukuu, to save'),
    V('呼ばれる', '呼ぶ', 'yobareru, to be called'),
    V('与えられる', '与える', 'ataerareru, to be given'),
    V('飲ませる', '飲む', 'nomaseru, to give a drink'),
    V('食べさせる', '食べる', 'tabesaseru, to feed'),
    V('求める', '求める', 'motomeru, to ask, to seek'),
    V('平和', '平和', 'heiwa, peace'),
    V('母', '母', 'haha, mother'),
  ],
  rules: [
    { n: '1', text: T('Passive: a + {れる} (reru) in group 1, {られる} (rareru) in group 2.') },
    { n: '2', text: T('Causative: a + {せる} (seru) in group 1, {させる} (saseru) in group 2.') },
    { n: '3', text: T('In the passive, the one who acts takes {に} (ni).') },
  ],
  notes: [
    { label: T('In {う} (u), a w comes in'), text: T('Verbs in {う} (u) take wa, as in the negative: {言う} (iu), {言わない} (iwanai), {言われる} (iwareru), {言わせる} (iwaseru).') },
  ],
  examples: [
    { text: '彼らは神の子と呼ばれるであろう', translit: 'Karera wa Kami no ko to yobareru de arō.', gloss: T('They will be called children of God.') },
    { text: '求めよ、そうすれば、与えられるであろう', translit: 'Motomeyo, sō sureba, ataerareru de arō.', gloss: T('Ask, and it will be given to you.') },
    { text: '水を飲ませて下さい', translit: 'Mizu o nomasete kudasai.', gloss: T('Give me a drink of water.') },
  ],
  tables: [
    { caption: T('Passive and causative'), head: [T('Dictionary'), T('Passive'), T('Causative')], rows: [['呼ぶ (yobu)', '呼ばれる (yobareru)', '呼ばせる (yobaseru)'], ['飲む (nomu)', '飲まれる (nomareru)', '飲ませる (nomaseru)'], ['言う (iu)', '言われる (iwareru)', '言わせる (iwaseru)'], ['食べる (taberu)', '食べられる (taberareru)', '食べさせる (tabesaseru)'], ['する (suru)', 'される (sareru)', 'させる (saseru)'], ['来る (kuru)', '来られる (korareru)', '来させる (kosaseru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"To be called", from {呼ぶ} (yobu), is:'), options: [T('呼ばせる (yobaseru)'), T('呼ばない (yobanai)'), T('呼ばれる (yobareru)')], answer: 2, explanation: T('{れる} (reru) makes the passive; {せる} (seru) makes the causative; {ない} (nai) negates.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {救う} (sukuu) "to save" in the passive, plain non-past, in hiragana: ___'), answer: ['すくわれる', '救われる'], hint: T('It is group 1 and ends in {う} (u), so a w comes in.'), explanation: T('{う} (u) becomes {わ} (wa) and {れる} (reru) is added: {救われる} (sukuwareru) "to be saved".') },
    { kind: 'choose', prompt: T('In {母は子供にパンを食べさせる} (haha wa kodomo ni pan o tabesaseru), who eats?'), options: [T('the mother'), T('nobody'), T('the child')], answer: 2, explanation: T('In the causative, {は} (wa) shows who brings about the action and {に} (ni) shows who carries it out.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: '飲む (nomu)', b: T('to drink') }, { a: '飲まれる (nomareru)', b: T('to be drunk by someone') }, { a: '飲ませる (nomaseru)', b: T('to give a drink') }, { a: '飲まない (nomanai)', b: T('not to drink') }], answer: [0, 1, 2, 3], explanation: T('The three longer forms come from the same base, noma.') },
  ],
};
