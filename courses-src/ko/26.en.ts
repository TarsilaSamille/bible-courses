import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Topic or subject: {은/는} and {이/가}'),
  subtitle: T('말씀이 계시니라 … 말씀은'),
  section: T('Particles'),
  bibleRef: ['JHN.1.1', 'JHN.15.5', '1CO.13.4'],
  body: C(`The two particles can fall on the same noun. The difference lies in what is new in the sentence.

## Introducing: i, ga

{이/가} (i/ga) introduces something new or answers "who?" and "what?": {누가 왔어요?} (nuga wasseoyo?) "who came?", {친구가 왔어요} (chinguga wasseoyo) "it was my friend who came". The news is in the subject.

## Talking about: eun, neun

{은/는} (eun/neun) takes something already known and says something about it: {친구는 학생이에요} (chinguneun haksaengieyo) "my friend is a student". The news is in what follows.

## John 1:1 shows both

First, {태초에 말씀이 계시니라} (taechoe malsseumi gyesinira): the Word comes on stage with {이}. At the end of the verse, {이 말씀은 곧 하나님이시니라} (i malsseumeun got hananimisinira): it is already known, and the text says who it is, with {은}.

## Contrast

{은/는} also sets two things against each other: {빵은 있지만 물은 없어요} (ppangeun itjiman mureun eopseoyo) "there is bread, but there is no water".

## Inside a description

In a clause that describes a noun, the subject takes {이/가}: {제가 읽는 책} (jega ingneun chaek) "the book that I am reading".`),
  vocab: [
    V('학생', '학생', 'student'),
    V('포도나무', '포도나무', 'grapevine'),
    V('가지', '가지', 'branch'),
    V('곧', '곧', 'namely; soon'),
    V('오래', '오래', 'for a long time'),
    V('온유하다', '온유하다', 'to be gentle, kind'),
    V('계시다', '계시다', 'to be (respectful)'),
    V('형제', '형제', 'brother, brothers'),
    V('이야기', '이야기', 'story, talk'),
    V('알다', '알다', 'to know'),
  ],
  rules: [
    { n: '1', text: T('{이/가}: the news is in the subject.') },
    { n: '2', text: T('{은/는}: the news is in what is said next.') },
    { n: '3', text: T('{은/는} also marks contrast between two things.') },
  ],
  notes: [
    { label: T('Introducing yourself'), text: T('When you say who you are, use the topic: {저는 학생이에요} (jeoneun haksaengieyo) "I am a student". {제가 학생이에요} (jega haksaengieyo) answers another question: "who here is the student?".') },
  ],
  examples: [
    { text: '태초에 말씀이 계시니라', translit: 'taechoe malsseumi gyesinira', gloss: T('In the beginning was the Word.') },
    { text: '이 말씀은 곧 하나님이시니라', translit: 'i malsseumeun got hananimisinira', gloss: T('This Word was God.') },
    { text: '나는 포도나무요 너희는 가지니', translit: 'naneun podonamuyo neohuineun gajini', gloss: T('I am the vine, and you are the branches.') },
  ],
  tables: [
    { caption: T('When to use each one'), head: [T('Situation'), T('Particle'), T('Example')], rows: [[T('answer to "who?"'), '이/가', '제가 했어요 (jega haesseoyo)'], [T('something new on stage'), '이/가', '비가 와요 (biga wayo)'], [T('talking about what is known'), '은/는', '저는 학생이에요 (jeoneun haksaengieyo)'], [T('contrast'), '은/는', '빵은 있지만 물은 없어요 (ppangeun itjiman mureun eopseoyo)'], [T('subject inside a description'), '이/가', '제가 읽는 책 (jega ingneun chaek)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Someone asks "who did this?". You answer:'), options: [T('저는 했어요'), T('저를 했어요'), T('제가 했어요')], answer: 2, explanation: T('The answer to "who?" is the news, so it takes {가}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write "water" with the particle of contrast: 빵은 있지만 ___ 없어요. ("There is bread, but no water.")'), answer: '물은', hint: T('Use the same particle as in {빵은} (ppangeun).'), explanation: T('{은} on both nouns sets bread and water in contrast.') },
    { kind: 'choose', prompt: T('In John 1:1, why does {말씀} appear at the end with {은}?'), options: [T('because it ends in a vowel'), T('because it is an object'), T('because it has already been introduced')], answer: 2, explanation: T('{말씀} (malsseum) came in with {이}; afterwards, already known, it becomes the topic with {은}.') },
    { kind: 'match', prompt: T('Match the sentence with the situation.'), pairs: [{ a: '저는 학생이에요', b: T('you introduce yourself') }, { a: '제가 학생이에요', b: T('you answer "who is the student?"') }, { a: '학생이 와요', b: T('you announce that someone is coming') }], answer: [0, 1, 2], explanation: T('{는} talks about you; {가} and {이} point out who it is or who is coming.') },
  ],
};
