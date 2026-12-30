import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Plain, polite and respectful'),
  subtitle: T('言う (iu), 言います (iimasu), おっしゃる (ossharu)'),
  section: T('The verb'),
  bibleRef: ['JHN.14.5-6', 'JHN.20.15', 'MAT.8.25'],
  body: C(`Japanese shows in the verb how people stand in relation to each other. There are three main paths.

## Plain

This is the dictionary form, with {だ} (da) or the written {である} (de aru): {言う} (iu) "to say". It is used among friends, in narrative and in written texts.

## Polite

This is the form in {です} (desu) and {ます} (masu): {言います} (iimasu). It shows courtesy to the listener.

## Respectful

It honors the person you are talking about. Some verbs have a word of their own: {おっしゃる} (ossharu) "to say", {いらっしゃる} (irassharu) "to go, to come, to be", {くださる} (kudasaru) "to give to me, to us".

Another path is an ending: {言われる} (iwareru), {来られる} (korareru).

## In the Bible

Many translations honor God and Jesus through the verb. In John 14, Jesus {言われた} (iwareta) and Thomas {言った} (itta): both "said", but only the first is given honor.

## Prefixes of respect

{お} (o) and {ご} (go) are added to words: {お名前} (onamae) "your name". For what belongs to God, Bibles use {み} (mi): {み名} (mina) "the Name".`),
  vocab: [
    V('おっしゃる', 'おっしゃる', 'ossharu, to say (respectful)'),
    V('いらっしゃる', 'いらっしゃる', 'irassharu, to go, to come, to be (respectful)'),
    V('くださる', 'くださる', 'kudasaru, to give to me, to us (respectful)'),
    V('言われた', '言う', 'iwareta, said (with honor)'),
    V('名前', '名前', 'namae, name'),
    V('名', '名', 'na, name (literary)'),
    V('主', '主', 'shu, Lord'),
    V('助ける', '助ける', 'tasukeru, to help, to save'),
    V('どうぞ', 'どうぞ', 'dōzo, please'),
  ],
  rules: [
    { n: '1', text: T('{ます} (masu) is courtesy to the listener.') },
    { n: '2', text: T('The respectful form honors the one who does the action.') },
    { n: '3', text: T('You do not use a respectful form about yourself.') },
  ],
  notes: [
    { label: T('Lowering yourself to honor'), text: T('There is also a humble form, for one\'s own actions: {申す} (mōsu) "to say", {いただく} (itadaku) "to receive". The speaker steps lower and so honors the other.') },
  ],
  examples: [
    { text: 'トマスはイエスに言った', translit: 'Tomasu wa Iesu ni itta.', gloss: T('Thomas said to Jesus.') },
    { text: 'イエスは彼に言われた', translit: 'Iesu wa kare ni iwareta.', gloss: T('Jesus said to him.') },
    { text: 'どうぞ、おっしゃって下さい', translit: 'Dōzo, osshatte kudasai.', gloss: T('Please tell me.') },
    { text: '主よ、お助けください', translit: 'Shu yo, otasuke kudasai.', gloss: T('Lord, save us!') },
  ],
  tables: [
    { caption: T('Three paths'), head: [T('Meaning'), T('Plain'), T('Polite'), T('Respectful')], rows: [[T('to say'), '言う (iu)', '言います (iimasu)', 'おっしゃる (ossharu)'], [T('to go, to be'), '行く (iku), いる (iru)', '行きます (ikimasu), います (imasu)', 'いらっしゃる (irassharu)'], [T('to eat'), '食べる (taberu)', '食べます (tabemasu)', '召し上がる (meshiagaru)'], [T('to give me'), 'くれる (kureru)', 'くれます (kuremasu)', 'くださる (kudasaru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In John 14:6, why does it read {イエスは彼に言われた} (Iesu wa kare ni iwareta), and not {言った} (itta)?'), options: [T('to honor Jesus'), T('because it is future'), T('because it is negative')], answer: 0, explanation: T('{言われた} (iwareta) is past, with the ending that shows respect for the one who speaks.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {食べる} (taberu) "to eat" in the polite form, affirmative, in hiragana: ___'), answer: ['たべます', '食べます'], hint: T('It is the form of courtesy to the listener.'), explanation: T('{食べる} (taberu) is group 2: {る} (ru) drops and {ます} (masu) comes in.') },
    { kind: 'choose', prompt: T('Which is the respectful verb for "to say"?'), options: [T('おっしゃる (ossharu)'), T('申す (mōsu)'), T('言う (iu)')], answer: 0, explanation: T('{申す} (mōsu) is humble, for one\'s own action; {言う} (iu) is plain.') },
    { kind: 'match', prompt: T('Match the plain verb with the respectful one.'), pairs: [{ a: '言う (iu)', b: 'おっしゃる (ossharu)' }, { a: '行く (iku)', b: 'いらっしゃる (irassharu)' }, { a: '食べる (taberu)', b: '召し上がる (meshiagaru)' }, { a: 'くれる (kureru)', b: 'くださる (kudasaru)' }], answer: [0, 1, 2, 3], explanation: T('The meaning is the same; what changes is the honor given to the one who acts.') },
  ],
};
