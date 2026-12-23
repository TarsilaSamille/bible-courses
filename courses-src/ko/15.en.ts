import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Asking, requesting, inviting'),
  subtitle: T('-아요?, -세요, -네요, -지요?'),
  section: T('The sentence'),
  bibleRef: ['JHN.21.16', '1JN.4.7', 'JHN.13.34'],
  body: C(`The verb ending also shows the intention: asking, requesting, inviting or reacting.

## Asking

In everyday talk, just raise your voice: {가요?} (gayo?). In the formal tone, use {까} (kka): {갑니까?} (gamnikka?) "do you go?".

## Asking politely for something

{-세요} (-seyo) after a vowel and {-으세요} (-euseyo) after a consonant: {앉으세요} (anjeuseyo) "please sit down". It is the same respectful form that comes from {-시-} (-si-); the context shows whether it is a request or a description.

## Inviting

{-ㅂ시다} (-psida) after a vowel and {-읍시다} (-eupsida) after a consonant mean "let us…": {기도합시다} (gidohapsida) "let us pray". It is common for someone leading a group. Among people who know each other, {가요} (gayo) can also be "let's go".

## Reacting

{-네요} (-neyo) shows surprise or discovery: {비가 오네요} (biga oneyo) "oh, it is raining". {-지요?} (-jiyo?), in speech {-죠?} (-jyo?), looks for agreement: {좋지요?} (jochiyo?) "it is good, isn't it?".`),
  vocab: [
    V('앉으세요', '앉다', 'please sit down'),
    V('오세요', '오다', 'please come'),
    V('주다', '주다', 'to give'),
    V('서로', '서로', 'one another'),
    V('같이', '같이', 'together'),
    V('노래하다', '노래하다', 'to sing'),
    V('질문', '질문', 'question'),
    V('대답하다', '대답하다', 'to answer'),
    V('들어오다', '들어오다', 'to come in'),
    V('정말', '정말', 'really'),
  ],
  rules: [
    { n: '1', text: T('Request: {-세요} or {-으세요}.') },
    { n: '2', text: T('Invitation: {-ㅂ시다} or {-읍시다}.') },
    { n: '3', text: T('Formal question: {다} becomes {까}.') },
  ],
  notes: [
    { label: T('A caution about {-ㅂ시다}'), text: T('Said to one older person, {-ㅂ시다} can sound lacking in respect. It is safer to ask: {같이 갈까요?} (gachi galkkayo?) "shall we go together?".') },
  ],
  examples: [
    { text: '네가 나를 사랑하느냐', translit: 'nega nareul saranghaneunya', gloss: T('Do you love me?') },
    { text: '우리가 서로 사랑하자', translit: 'uriga seoro saranghaja', gloss: T('Let us love one another.') },
    { text: '서로 사랑하라', translit: 'seoro saranghara', gloss: T('Love one another.') },
    { text: '여기 앉으세요.', translit: 'yeogi anjeuseyo.', gloss: T('Please sit here.') },
  ],
  tables: [
    { caption: T('The same intention today and in the KRV'), head: [T('Intention'), T('Today'), T('In the KRV')], rows: [[T('question'), '사랑합니까? (saranghamnikka?)', '사랑하느냐 (saranghaneunya)'], [T('request, command'), '사랑하세요 (saranghaseyo)', '사랑하라 (saranghara)'], [T('invitation'), '사랑합시다 (saranghapsida)', '사랑하자 (saranghaja)'], [T('statement'), '사랑합니다 (saranghamnida)', '사랑하느니라 (saranghaneunira)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you invite a group to pray?'), options: [T('기도합시다'), T('기도합니다'), T('기도합니까?')], answer: 0, explanation: T('{-ㅂ시다} is "let us". The other two are a statement and a question.') },
  exercises: [
    { kind: 'fill', prompt: T('Write {오다} (oda) "come" as a polite request, with {-세요} (-seyo): 교회에 ___. ("Please come to church.")'), answer: '오세요', hint: T('The stem ends in a vowel.'), explanation: T('After a vowel, {-세요} (-seyo) attaches straight to the stem {오} (o).') },
    { kind: 'choose', prompt: T('You notice just now that it is raining and comment on it. What do you say?'), options: [T('비가 오네요'), T('비가 옵시다'), T('비가 오지 마세요')], answer: 0, explanation: T('{-네요} (-neyo) shows that you have just noticed something.') },
    { kind: 'match', prompt: T('Match the form with its intention.'), pairs: [{ a: '읽습니까?', b: T('question') }, { a: '읽으세요', b: T('request') }, { a: '읽읍시다', b: T('invitation') }, { a: '읽네요', b: T('surprise') }], answer: [0, 1, 2, 3], explanation: T('The verb is the same, {읽다} (ikda) "read"; the ending gives the intention.') },
  ],
};
