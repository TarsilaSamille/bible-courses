import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Saying no'),
  subtitle: T('안 가요, 못 가요, 가지 마세요'),
  section: T('The verb'),
  bibleRef: ['ISA.41.10', '1CO.13.4', 'JHN.14.6'],
  body: C(`Korean separates "I don't" from "I can't", and it has a form of its own for forbidding.

## The simple no

{안} (an) comes right before the verb: {안 가요} (an gayo) "I am not going". In verbs made of noun + {하다} (hada) it goes in the middle: {공부 안 해요} (gongbu an haeyo) "I do not study".

## Not being able

{못} (mot) also comes before the verb and says that something is not possible: {못 가요} (mot gayo) "I cannot go".

## The long form

{-지 않다} (-ji anta) has the same meaning as {안}, in a more written tone: {가지 않아요} (gaji anayo) "I am not going". With {못}, the long form is {-지 못하다} (-ji motada): {가지 못해요} (gaji motaeyo) "I cannot go".

## Not existing, not being

The opposite of {있다} (itda) is {없다} (eopda): {물이 없어요} (muri eopseoyo) "there is no water". The opposite of {이다} (ida) is {아니다} (anida): {책이 아니에요} (chaegi anieyo) "it is not a book".

## Forbidding

{-지 마세요} (-ji maseyo) asks someone not to do something: {가지 마세요} (gaji maseyo) "please do not go".`),
  vocab: [
    V('안', '안', 'not'),
    V('못', '못', 'cannot'),
    V('않다', '않다', 'not (long form)'),
    V('못하다', '못하다', 'to be unable'),
    V('없다', '없다', 'to not exist, to not have'),
    V('아니다', '아니다', 'to not be'),
    V('두려워하다', '두려워하다', 'to fear'),
    V('자랑하다', '자랑하다', 'to boast'),
    V('울다', '울다', 'to cry'),
    V('말다', '말다', 'to not do (in a prohibition)'),
  ],
  rules: [
    { n: '1', text: T('{안} negates; {못} says it is not possible.') },
    { n: '2', text: T('{있다} is negated with {없다}, and {이다} with {아니다}.') },
    { n: '3', text: T('To forbid, use {-지 마세요}, not {안}.') },
  ],
  notes: [
    { label: T('Prohibition in the KRV'), text: T('The older Bible uses {말라} (malla), from the same verb {말다} (malda) that is in {마세요} (maseyo): {두려워 말라} (duryeowo malla) "do not fear" (Isaiah 41:10). Speaking to someone today, it would be {두려워하지 마세요} (duryeowohaji maseyo).') },
  ],
  examples: [
    { text: '저는 오늘 학교에 안 가요.', translit: 'jeoneun oneul hakgyoe an gayo.', gloss: T('I am not going to school today.') },
    { text: '두려워 말라 내가 너와 함께 함이니라', translit: 'duryeowo malla naega neowa hamkke haminira', gloss: T('Do not fear, for I am with you.') },
    { text: '사랑은 자랑하지 아니하며', translit: 'sarangeun jaranghaji anihamyeo', gloss: T('Love does not boast.') },
    { text: '울지 마세요.', translit: 'ulji maseyo.', gloss: T('Please do not cry.') },
  ],
  tables: [
    { caption: T('Five ways to negate'), head: [T('Idea'), T('Short form'), T('Long form')], rows: [[T('I am not going'), '안 가요 (an gayo)', '가지 않아요 (gaji anayo)'], [T('I cannot go'), '못 가요 (mot gayo)', '가지 못해요 (gaji motaeyo)'], [T('there is none'), '없어요 (eopseoyo)', T('none')], [T('it is not a book'), '책이 아니에요 (chaegi anieyo)', T('none')], [T('do not go!'), T('none'), '가지 마세요 (gaji maseyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I cannot go" (it is impossible for me) is:'), options: [T('안 가요'), T('가지 마세요'), T('못 가요')], answer: 2, explanation: T('{못} (mot) says it is not possible. {안 가요} (an gayo) only negates, and {가지 마세요} (gaji maseyo) forbids.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the opposite of {있어요} (isseoyo), in one word: 물이 ___. ("There is no water.")'), answer: '없어요', hint: T('The dictionary verb is {없다} (eopda).'), explanation: T('{있다} (itda) has an opposite of its own, {없다} (eopda), with {-어요} (-eoyo) in the present.') },
    { kind: 'choose', prompt: T('Where does {안} (an) go in {기도해요} (gidohaeyo) "I pray"?'), options: [T('기도해요 안'), T('기도해 안 요'), T('기도 안 해요')], answer: 2, explanation: T('In verbs made of noun + {하다} (hada), {안} (an) stands between the noun and {하다} (hada).') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: '안 먹어요', b: T('I do not eat') }, { a: '못 먹어요', b: T('I cannot eat') }, { a: '먹지 마세요', b: T('do not eat') }, { a: '빵이 아니에요', b: T('it is not bread') }], answer: [0, 1, 2, 3], explanation: T('Each negation has its use: negate, say it is impossible, forbid, and say that something is not.') },
  ],
};
