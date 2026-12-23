import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('I, you, we'),
  subtitle: T('나, 저, 너, 우리'),
  section: T('Pronouns'),
  bibleRef: ['MAT.5.8', 'MAT.5.14', 'PSA.100.3'],
  body: C(`The Korean pronoun shows the relation between speaker and listener. That is why there is more than one "I".

## Two words for "I"

{나} (na) is the ordinary "I", with friends, with children and in writing. {저} (jeo) is the humble "I", used with strangers, with older people and at work. A beginner should prefer {저}.

## Forms with a particle

With the subject particle both change: {나} gives {내가} (naega) and {저} gives {제가} (jega). "My" is {내} (nae) or, humbly, {제} (je): {제 이름} (je ireum) "my name".

## Speaking to the other person

{너} (neo) is "you" only for friends and younger people. With others, Korean usually uses the name or the title: {선생님} (seonsaengnim) "teacher", even when speaking to the teacher. {당신} (dangsin) exists, but between strangers it can sound rude.

## We and he

{우리} (uri) is "we" and also "our": {우리 집} (uri jip) "our house". Many people say {우리} where English would say "my". {그} (geu) "he" and {그녀} (geunyeo) "she" belong more to writing than to speech.`),
  vocab: [
    V('나', '나', 'I (plain)'),
    V('저', '저', 'I (humble)'),
    V('너', '너', 'you (familiar)'),
    V('너희', '너희', 'you (familiar, several people)'),
    V('우리', '우리', 'we, our'),
    V('내', '내', 'my (plain)'),
    V('제', '제', 'my (humble)'),
    V('그', '그', 'he; that'),
    V('당신', '당신', 'you (limited use)'),
    V('선생님', '선생님', 'teacher'),
  ],
  rules: [
    { n: '1', text: T('{나} is the plain "I"; {저} is the humble "I".') },
    { n: '2', text: T('With the subject particle: {내가} and {제가}.') },
    { n: '3', text: T('To address someone with respect, use the title or the name.') },
  ],
  notes: [
    { label: T('{저} in the older Bible'), text: T('In the KRV version, {저} (jeo) and {저희} (jeohui) often mean "he" and "they", an old use: {저희가 하나님을 볼 것임이요} (jeohuiga hananimeul bol geosimiyo) is "they will see God" (Matthew 5:8). Today {저희} is the humble "we".') },
  ],
  examples: [
    { text: '저는 물이 좋아요.', translit: 'jeoneun muri joayo.', gloss: T('I like water.') },
    { text: '너희는 세상의 빛이라', translit: 'neohuineun sesangui bichira', gloss: T('You are the light of the world.') },
    { text: '우리는 그의 것이니', translit: 'urineun geuui geosini', gloss: T('We are his.') },
  ],
  tables: [
    { caption: T('The pronouns and their forms'), head: [T('Pronoun'), T('Topic'), T('Subject'), T('Possessive')], rows: [['나 (na)', '나는 (naneun)', '내가 (naega)', '내 (nae)'], ['저 (jeo)', '저는 (jeoneun)', '제가 (jega)', '제 (je)'], ['너 (neo)', '너는 (neoneun)', '네가 (nega)', '네 (ne)'], ['우리 (uri)', '우리는 (urineun)', '우리가 (uriga)', '우리 (uri)']] },
  ],
  exercise: { kind: 'choose', prompt: T('With an older stranger, which "I" do you use?'), options: [T('나'), T('너'), T('저')], answer: 2, explanation: T('{저} (jeo) is the humble "I". {나} (na) is for people close to you, and {너} (neo) means "you".') },
  exercises: [
    { kind: 'fill', prompt: T('Write the humble "I" together with the subject particle: ___ 읽어요 ("I read").'), answer: '제가', hint: T('The pronoun changes its vowel before {가} (ga).'), explanation: T('{저} (jeo) does not stay the same before {가} (ga): the form is {제가} (jega).') },
    { kind: 'choose', prompt: T('What does {우리 집} (uri jip) mean?'), options: [T('his house'), T('their house'), T('our house')], answer: 2, explanation: T('{우리} (uri) is "we" and, before a noun, "our".') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning today.'), pairs: [{ a: '저', b: T('I, humble') }, { a: '너', b: T('you, familiar') }, { a: '우리', b: T('we') }, { a: '그', b: T('he') }], answer: [0, 1, 2, 3], explanation: T('In the older Bible {저} (jeo) can be "he"; today it is the humble "I".') },
  ],
};
