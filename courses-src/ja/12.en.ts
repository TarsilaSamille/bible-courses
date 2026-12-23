import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Comparing and using adverbs'),
  subtitle: T('もっと (motto), 最も (mottomo), いつも (itsumo)'),
  section: T('Adjectives and degree'),
  bibleRef: ['1CO.13.13', 'PHP.4.4', 'JHN.6.35'],
  body: C(`To compare, the Japanese adjective does not change. The degree comes from a word beside it.

## More than

{より} (yori) means "than" and goes after the noun you compare with: {山は木より高い} (yama wa ki yori takai) "the mountain is higher than the tree". The one that is greater takes {は} (wa); the one that loses takes {より}.

## More and most

{もっと} (motto) is "more": {もっと大きい} (motto ōkii) "bigger". {一番} (ichiban) and the more formal {最も} (mottomo) are "the most": {一番大きい} (ichiban ōkii) "the biggest".

## Very

{とても} (totemo) adds force: {とても良い} (totemo yoi) "very good".

## How often

{いつも} (itsumo) "always", {時々} (tokidoki) "sometimes". Some go with a negative: {あまり} (amari) "not much", {決して} (kesshite) "by no means".

## From adjective to adverb

{い} (i) becomes {く} (ku): {早い} (hayai) "early, quick" gives {早く} (hayaku). The other kind takes {に} (ni): {静かに} (shizuka ni) "quietly".

The adverb stands before the verb or the adjective.`),
  vocab: [
    V('より', 'より', 'yori, than'),
    V('もっと', 'もっと', 'motto, more'),
    V('一番', '一番', 'ichiban, the most'),
    V('最も', '最も', 'mottomo, the most (formal)'),
    V('とても', 'とても', 'totemo, very'),
    V('いつも', 'いつも', 'itsumo, always'),
    V('時々', '時々', 'tokidoki, sometimes'),
    V('決して', '決して', 'kesshite, by no means (with a negative)'),
    V('早い', '早い', 'hayai, early, quick'),
    V('喜ぶ', '喜ぶ', 'yorokobu, to rejoice'),
  ],
  rules: [
    { n: '1', text: T('The one that is more + {は} (wa), the one that is less + {より} (yori), adjective.') },
    { n: '2', text: T('{い} (i) becomes {く} (ku) to make an adverb.') },
    { n: '3', text: T('{決して} (kesshite) and {あまり} (amari) need a negative.') },
  ],
  notes: [
    { label: T('An old relative of "big"'), text: T('1 Corinthians 13:13 has {大いなる} (ōinaru) "great", a literary form. Today people say {大きい} (ōkii).') },
  ],
  examples: [
    { text: '最も大いなるものは、愛である', translit: 'Mottomo ōinaru mono wa, ai de aru.', gloss: T('The greatest is love.') },
    { text: '主にあっていつも喜びなさい', translit: 'Shu ni atte itsumo yorokobinasai.', gloss: T('Rejoice always in the Lord.') },
    { text: 'わたしに来る者は決して飢えることがなく', translit: 'Watashi ni kuru mono wa kesshite ueru koto ga naku.', gloss: T('Whoever comes to me will by no means go hungry.') },
  ],
  tables: [
    { caption: T('Useful adverbs'), head: [T('Adverb'), T('Meaning'), T('With which verb')], rows: [['いつも (itsumo)', T('always'), T('affirmative or negative')], ['時々 (tokidoki)', T('sometimes'), T('usually affirmative')], ['あまり (amari)', T('not much'), T('negative')], ['決して (kesshite)', T('by no means'), T('negative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence says that John is bigger than Peter?'), options: [T('ヨハネはペテロより大きい (Yohane wa Petero yori ōkii)'), T('ペテロはヨハネより大きい (Petero wa Yohane yori ōkii)'), T('ヨハネはペテロと大きい (Yohane wa Petero to ōkii)')], answer: 0, explanation: T('{より} (yori) goes after the smaller one, here {ペテロ} (Petero).') },
  exercises: [
    { kind: 'fill', prompt: T('Turn {早い} (hayai) into the adverb "early, quickly", in hiragana: ___'), answer: ['はやく', '早く'], hint: T('Only the last letter changes.'), explanation: T('{い} (i) becomes {く} (ku): {早く} (hayaku).') },
    { kind: 'choose', prompt: T('Which phrase means "does not eat much"?'), options: [T('あまり食べない (amari tabenai)'), T('いつも食べる (itsumo taberu)'), T('決して食べない (kesshite tabenai)')], answer: 0, explanation: T('{あまり} (amari) with a negative verb is "not much"; {決して} (kesshite) is "by no means".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'いつも (itsumo)', b: T('always') }, { a: '時々 (tokidoki)', b: T('sometimes') }, { a: 'もっと (motto)', b: T('more') }, { a: '最も (mottomo)', b: T('the most') }], answer: [0, 1, 2, 3], explanation: T('The first two are about frequency; the other two are about degree.') },
  ],
};
