import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('All the particles and Matthew 5:14-16'),
  subtitle: T('너희는 세상의 빛이라'),
  section: T('Readings'),
  bibleRef: ['MAT.5.14', 'MAT.5.16'],
  body: C(`Two verses of Matthew bring together almost everything you have learned about particles.

## Verse 14, first part

{너희는 세상의 빛이라} (neohuineun sesangui bichira) "you are the light of the world". {너희는} is the topic, {세상의} is "of the world" and {빛이라} is "is light", with the solemn {-라} (-ra).

## Verse 14, second part

{산위에 있는 동네가 숨기우지 못할 것이요} (sanwie inneun dongnega sumgiuji motal geosiyo) "the town that is on a mountain cannot be hidden". {산위에 있는} describes {동네} (dongne) "town, village", which is the subject, with {가} (ga). {-지 못할} (-ji motal) is the negation of possibility.

## Verse 16

{너희 빛을 사람 앞에 비취게 하여} (neohui bicheul saram ape bichwige hayeo) "making your light shine before people". {빛을} is the object; {앞에} is "before, in front of". {-게 하다} (-ge hada) means "make, cause to". Then {너희 착한 행실을 보고} (neohui chakan haengsireul bogo) "seeing your good deeds". {하늘에 계신 너희 아버지께} (haneure gyesin neohui abeojikke) is "to your Father who is in heaven": {에} for the place, {께} for the one who receives the honor. {영광을 돌리게 하라} (yeonggwangeul dollige hara) is "make them give glory".

## A way of reading

Find the verb at the end, then the particles and, last, what describes each noun.`),
  vocab: [
    V('앞', '앞', 'front'),
    V('비취다', '비취다', 'to shine (old spelling)'),
    V('착하다', '착하다', 'to be good, kind'),
    V('행실', '행실', 'conduct, deeds'),
    V('영광', '영광', 'glory'),
    V('돌리다', '돌리다', 'to give, to return'),
    V('숨기다', '숨기다', 'to hide'),
    V('위', '위', 'top, above'),
    V('동네', '동네', 'village, town'),
    V('등불', '등불', 'lamp, lamplight'),
  ],
  rules: [
    { n: '1', text: T('Verb first: it is at the end of the sentence.') },
    { n: '2', text: T('Then the particles: they give the role of each noun.') },
    { n: '3', text: T('{-게 하다}: make something happen.') },
  ],
  notes: [
    { label: T('God\'s "being" somewhere'), text: T('In {하늘에 계신 아버지} (haneure gyesin abeoji) "Father who is in heaven", {계시다} (gyesida) is used, the respectful form of {있다} (itda). This is how the Lord\'s Prayer begins in Matthew 6:9: {하늘에 계신 우리 아버지여} (haneure gyesin uri abeojiyeo).') },
  ],
  examples: [
    { text: '너희는 세상의 빛이라', translit: 'neohuineun sesangui bichira', gloss: T('You are the light of the world.') },
    { text: '너희 빛을 사람 앞에 비취게 하여', translit: 'neohui bicheul saram ape bichwige hayeo', gloss: T('Making your light shine before people.') },
    { text: '하늘에 계신 너희 아버지께 영광을 돌리게 하라', translit: 'haneure gyesin neohui abeojikke yeonggwangeul dollige hara', gloss: T('Make them give glory to your Father who is in heaven.') },
  ],
  tables: [
    { caption: T('The particles together'), head: [T('Particle'), T('Function'), T('Example')], rows: [['은/는', T('topic, contrast'), '너희는 (neohuineun)'], ['이/가', T('subject'), '동네가 (dongnega)'], ['을/를', T('object'), '빛을 (bicheul)'], ['의 (ui)', T('owner'), '세상의 (sesangui)'], ['에 (e)', T('place, destination, time'), '하늘에 (haneure)'], ['에서 (eseo)', T('place of action, origin'), '집에서 (jibeseo)'], ['에게, 한테 (ege, hante)', T('to someone'), '친구에게 (chinguege)'], ['께 (kke)', T('to someone, respectful'), '아버지께 (abeojikke)'], ['께서 (kkeseo)', T('subject, respectful'), '예수께서 (yesukkeseo)'], ['(으)로', T('direction, means'), '길로 (gillo)'], ['부터, 까지 (buteo, kkaji)', T('from, until'), '지금부터 (jigeumbuteo)'], ['과/와, 하고 (gwa/wa, hago)', T('and, with'), '하늘과 땅 (haneulgwa ttang)'], ['도, 만, 마다 (do, man, mada)', T('also, only, every'), '너희도 (neohuido)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {아버지께 영광을 돌리다} (abeojikke yeonggwangeul dollida), who receives the glory?'), options: [T('the people'), T('the Father'), T('it is not said')], answer: 1, explanation: T('{께} (kke) marks, with respect, the person to whom something is given.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "light" with the object particle, as in verse 16: 너희 ___ 사람 앞에 비취게 하여.'), answer: '빛을', hint: T('The noun is {빛} (bit), with a final consonant.'), explanation: T('After a consonant, the object takes {을} (eul): {빛을} (bicheul).') },
    { kind: 'choose', prompt: T('In {산위에 있는 동네가} (sanwie inneun dongnega), what is the subject?'), options: [T('산'), T('동네'), T('위')], answer: 1, explanation: T('{가} is on {동네} (dongne); {산위에 있는} only describes where the town is.') },
    { kind: 'match', prompt: T('Match the word with the function of its particle.'), pairs: [{ a: '너희는', b: T('topic') }, { a: '빛을', b: T('object') }, { a: '세상의', b: T('owner') }, { a: '하늘에', b: T('place') }], answer: [0, 1, 2, 3], explanation: T('With the particles in hand, the sentence opens up piece by piece.') },
  ],
};
