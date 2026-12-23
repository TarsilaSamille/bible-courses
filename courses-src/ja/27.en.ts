import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('に (ni) and へ (e)'),
  subtitle: T('家にいる (ie ni iru), 父のところへ (chichi no tokoro e)'),
  section: T('Particles'),
  bibleRef: ['GEN.12.1', 'LUK.15.18', 'JHN.2.1'],
  body: C(`{に} (ni) marks a point: a place, an hour, a person. {へ}, which is read e as a particle, marks the direction.

## {に} with a place

Where something is: {家にいる} (ie ni iru) "to be at home". Where one arrives: {地に行く} (chi ni iku) "to go to the land".

## {に} with time

Fixed hours and dates: {三時に} (sanji ni) "at three", {三日目に} (mikkame ni) "on the third day". Words such as {今日} (kyō) "today" usually take no particle.

## {に} with a person

To whom something is given or said: {子供に与える} (kodomo ni ataeru) "to give to the child".

## {に} with a result

{なる} (naru) "to become" needs {に}: {王になる} (ō ni naru) "to become king".

## {へ} (e)

{へ} points the way: {父のところへ帰る} (chichi no tokoro e kaeru) "to go back to one's father". With verbs of coming and going, {に} and {へ} often both work. To say where something is, only {に}.

Before {の} (no) you use {へ}: {神への愛} (Kami e no ai) "love for God".`),
  vocab: [
    V('に', 'に', 'ni, in, at, to'),
    V('へ', 'へ', 'e, toward, to'),
    V('なる', 'なる', 'naru, to become'),
    V('家', '家', 'ie, house'),
    V('示す', '示す', 'shimesu, to show'),
    V('三日目', '三日目', 'mikkame, third day'),
    V('婚礼', '婚礼', 'konrei, wedding'),
    V('王', '王', 'ō, king'),
  ],
  rules: [
    { n: '1', text: T('Where something is: {に} (ni).') },
    { n: '2', text: T('Fixed hour: {に} (ni).') },
    { n: '3', text: T('Direction: {へ} (e); also before {の} (no).') },
  ],
  notes: [
    { label: T('At the head of a letter'), text: T('After the name of the receiver, a letter has {へ} (e): {ヨハネへ} (Yohane e) "to John". Many New Testament letters in Japanese do this.') },
  ],
  examples: [
    { text: 'わたしが示す地に行きなさい', translit: 'Watashi ga shimesu chi ni ikinasai.', gloss: T('Go to the land that I will show.') },
    { text: '三日目にガリラヤのカナに婚礼があって', translit: 'Mikkame ni Gariraya no Kana ni konrei ga atte.', gloss: T('On the third day there was a wedding at Cana in Galilee.') },
    { text: '立って、父のところへ帰って', translit: 'Tatte, chichi no tokoro e kaette.', gloss: T('I will get up, go back to my father and…') },
  ],
  tables: [
    { caption: T('The uses of に (ni)'), head: [T('Use'), T('Example'), T('Meaning')], rows: [[T('place'), '家にいる (ie ni iru)', T('to be at home')], [T('destination'), '町に行く (machi ni iku)', T('to go to the town')], [T('hour'), '三時に来る (sanji ni kuru)', T('to come at three')], [T('person'), '子供に与える (kodomo ni ataeru)', T('to give to the child')], [T('result'), '王になる (ō ni naru)', T('to become king')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "there is water in the house"?'), options: [T('家に水がある (ie ni mizu ga aru)'), T('家へ水がある (ie e mizu ga aru)'), T('家を水がある (ie o mizu ga aru)')], answer: 0, explanation: T('To say where something is you use {に} (ni); {へ} (e) is direction.') },
  exercises: [
    { kind: 'fill', prompt: T('"Comes at three": {三時} (sanji) ___ {来ます} (kimasu). One hiragana letter.'), answer: 'に', hint: T('A fixed hour is a point in time.'), explanation: T('A fixed hour takes {に} (ni).') },
    { kind: 'choose', prompt: T('How do you say "love for God"?'), options: [T('神への愛 (Kami e no ai)'), T('神にの愛 (Kami ni no ai)'), T('愛への神 (ai e no kami)')], answer: 0, explanation: T('Before {の} (no) the direction is said with {へ} (e), and the main word, {愛} (ai), comes last.') },
    { kind: 'match', prompt: T('What does {に} (ni) mark in each phrase?'), pairs: [{ a: '家にいる (ie ni iru)', b: T('place where one is') }, { a: '三時に来る (sanji ni kuru)', b: T('hour') }, { a: '子供に与える (kodomo ni ataeru)', b: T('receiver') }, { a: '王になる (ō ni naru)', b: T('result') }], answer: [0, 1, 2, 3], explanation: T('The verb and the noun show which use is in the phrase.') },
  ],
};
