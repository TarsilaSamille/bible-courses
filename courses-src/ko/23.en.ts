import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Thing, time and possibility: nouns that depend on others'),
  subtitle: T('것, 수, 때, 번'),
  section: T('The noun'),
  bibleRef: ['PHP.4.13', 'ROM.5.8', '1CO.13.7'],
  body: C(`Some short nouns do not stand alone. They need a verb or a number before them, and together they form very useful expressions.

## geot: thing, act

After a verb with {-는} (-neun), {것} (geot) turns the action into a noun: {읽는 것} (ingneun geot) "reading", {노래하는 것} (noraehaneun geot) "singing". In speech it often becomes {거} (geo).

## su: possibility

{-ㄹ 수 있다} (-l su itda), or {-을 수 있다} (-eul su itda) after a consonant, means "can": {할 수 있어요} (hal su isseoyo) "I can do it". For "cannot", change it to {없다} (eopda): {할 수 없어요} (hal su eopseoyo).

## ttae: moment

{-ㄹ 때} (-l ttae) or {-을 때} (-eul ttae) means "when": {기도할 때} (gidohal ttae) "when I pray". It also joins {그} (geu): {그때} (geuttae) "at that time".

## ttaemun: cause

{때문에} (ttaemune) after a noun means "because of": {비 때문에} (bi ttaemune) "because of the rain".

## More counters

{번} (beon) counts times: {세 번} (se beon) "three times". {잔} (jan) counts cups and glasses: {물 한 잔} (mul han jan) "a glass of water".`),
  vocab: [
    V('것', '것', 'thing, act of'),
    V('수', '수', 'possibility'),
    V('때', '때', 'time, moment'),
    V('때문', '때문', 'cause'),
    V('번', '번', 'time (occasion)'),
    V('잔', '잔', 'cup, glass'),
    V('모든', '모든', 'all, every'),
    V('죄인', '죄인', 'sinner'),
    V('아직', '아직', 'still, yet'),
    V('바라다', '바라다', 'to hope, to wish'),
  ],
  rules: [
    { n: '1', text: T('{-는} + {것}: the action becomes a noun.') },
    { n: '2', text: T('{-(으)ㄹ} + {수} + {있다/없다}: can, cannot.') },
    { n: '3', text: T('{-(으)ㄹ} + {때}: when. Noun + {때문에}: because of.') },
  ],
  notes: [
    { label: T('Two ways to say "cannot"'), text: T('{못 가요} (mot gayo) and {갈 수 없어요} (gal su eopseoyo) mean almost the same. The first is shorter and common in speech; the second stresses that there is no possibility.') },
  ],
  examples: [
    { text: '내가 모든 것을 할 수 있느니라', translit: 'naega modeun geoseul hal su inneunira', gloss: T('I can do all things.') },
    { text: '우리가 아직 죄인 되었을 때에', translit: 'uriga ajik joein doeeosseul ttaee', gloss: T('When we were still sinners.') },
    { text: '모든 것을 참으며 모든 것을 믿으며', translit: 'modeun geoseul chameumyeo modeun geoseul mideumyeo', gloss: T('It endures all things, believes all things.') },
    { text: '성경을 세 번 읽었어요.', translit: 'seonggyeongeul se beon ilgeosseoyo.', gloss: T('I have read the Bible three times.') },
  ],
  tables: [
    { caption: T('Expressions with dependent nouns'), head: [T('Meaning'), T('With {가다}'), T('With {먹다}')], rows: [[T('the act of'), '가는 것 (ganeun geot)', '먹는 것 (meongneun geot)'], [T('can'), '갈 수 있다 (gal su itda)', '먹을 수 있다 (meogeul su itda)'], [T('cannot'), '갈 수 없다 (gal su eopda)', '먹을 수 없다 (meogeul su eopda)'], [T('when'), '갈 때 (gal ttae)', '먹을 때 (meogeul ttae)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "when I read"?'), options: [T('읽는 것'), T('읽을 수'), T('읽을 때')], answer: 2, explanation: T('{때} (ttae) is the moment; {읽을} (ilgeul) is {읽다} (ikda) with {-을} (-eul).') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in one syllable, in Hangul: 저는 할 ___ 있어요. ("I can do it.")'), answer: '수', hint: T('It is the noun that means "possibility".'), explanation: T('{-ㄹ 수 있다} (-l su itda) is "can", literally "there is a possibility of".') },
    { kind: 'choose', prompt: T('What does {친구 때문에} (chingu ttaemune) mean?'), options: [T('when the friend comes'), T('for the friend'), T('because of the friend')], answer: 2, explanation: T('{때문에} (ttaemune) after a noun gives the cause.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '두 번', b: T('twice') }, { a: '두 잔', b: T('two glasses') }, { a: '두 권', b: T('two books') }, { a: '두 명', b: T('two people') }], answer: [0, 1, 2, 3], explanation: T('The number is the same; the counter tells what is counted.') },
  ],
};
