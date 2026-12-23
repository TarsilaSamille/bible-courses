import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Reading: two passages from the Psalms'),
  subtitle: T('주의 말씀은 내 발에 등이요'),
  section: T('Readings'),
  bibleRef: ['PSA.119.105', 'PSA.121.1-2'],
  body: C(`Read slowly, looking first for the particles and then for the verb at the end.

## Psalm 119:105

{주의 말씀은 내 발에 등이요 내 길에 빛이니이다} (juui malsseumeun nae bare deungiyo nae gire bichiniida). The topic is {주의 말씀은} "the word of the Lord": {의} (ui) links the owner to the thing. Then come two equal halves. {내 발에} is "to my feet" and {내 길에} is "on my path". Each half closes with "to be": {등이요} "is a lamp, and" and {빛이니이다} "is a light".

## Psalm 121:1

{내가 산을 향하여 눈을 들리라} (naega saneul hyanghayeo nuneul deullira) "I will lift my eyes toward the mountains". {내가} is the subject, {눈을} is the object and {들리라} is {들다} (deulda) "lift" with the solemn future {-리라} (-rira). Then comes the question: {나의 도움이 어디서 올꼬} (naui doumi eodiseo olkko) "where will my help come from?". {나의} is the long form of {내} (nae) "my".

## Psalm 121:2

{나의 도움이 천지를 지으신 여호와에게서로다} (naui doumi cheonjireul jieusin yeohowaegeseoroda). {천지를 지으신} "who made heaven and earth" comes before {여호와} (yeohowa) "Jehovah" and describes him. {에게서} (egeseo) means "from", speaking of someone.`),
  vocab: [
    V('주', '주', 'Lord'),
    V('여호와', '여호와', 'Jehovah'),
    V('발', '발', 'foot'),
    V('등', '등', 'lamp'),
    V('눈', '눈', 'eye'),
    V('들다', '들다', 'to lift'),
    V('도움', '도움', 'help'),
    V('천지', '천지', 'heaven and earth'),
    V('어디', '어디', 'where'),
    V('짓다', '짓다', 'to make, to build'),
  ],
  rules: [
    { n: '1', text: T('{의} links the owner to the thing: {주의 말씀}.') },
    { n: '2', text: T('{나의} is the long form of {내}.') },
    { n: '3', text: T('What describes comes before what is described.') },
  ],
  notes: [
    { label: T('Solemn endings in this text'), text: T('{-니이다} (-niida) is an old and very respectful ending, used here when speaking to God. {-로다} (-roda) states something with feeling. {-ㄹ꼬} (-lkko) asks oneself a question. Today one would say {빛입니다} (bichimnida) "it is a light".') },
  ],
  examples: [
    { text: '주의 말씀은 내 발에 등이요', translit: 'juui malsseumeun nae bare deungiyo', gloss: T('The word of the Lord is a lamp to my feet.') },
    { text: '내가 산을 향하여 눈을 들리라', translit: 'naega saneul hyanghayeo nuneul deullira', gloss: T('I will lift my eyes toward the mountains.') },
    { text: '나의 도움이 어디서 올꼬', translit: 'naui doumi eodiseo olkko', gloss: T('Where will my help come from?') },
  ],
  tables: [
    { caption: T('Psalm 119:105 in parts'), head: [T('Text'), T('Analysis'), T('Meaning')], rows: [['주의 (juui)', T('owner + {의}'), T('of the Lord')], ['말씀은 (malsseumeun)', T('noun + topic'), T('the word')], ['내 발에 (nae bare)', T('"my" + noun + {에}'), T('to my feet')], ['등이요 (deungiyo)', T('noun + "to be" + "and"'), T('is a lamp, and')], ['내 길에 (nae gire)', T('"my" + noun + {에}'), T('on my path')], ['빛이니이다 (bichiniida)', T('noun + solemn "to be"'), T('is a light')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In Psalm 119:105, what is the topic of the sentence?'), options: [T('내 발'), T('내 길'), T('주의 말씀')], answer: 2, explanation: T('{은} marks {주의 말씀} (juui malsseum) as the topic; the other two take {에} (e).') },
  exercises: [
    { kind: 'fill', prompt: T('Write "eye" with the object particle, as in Psalm 121:1: ___ 들리라.'), answer: '눈을', hint: T('The noun ends in {ㄴ} (n).'), explanation: T('After a consonant, the object takes {을}: {눈을} (nuneul).') },
    { kind: 'choose', prompt: T('In {천지를 지으신 여호와} (cheonjireul jieusin yeohowa), what does {천지를 지으신} do?'), options: [T('it is the subject of the sentence'), T('it asks a question'), T('it describes Jehovah')], answer: 2, explanation: T('It is a description, "who made heaven and earth", placed before the noun.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '발', b: T('foot') }, { a: '눈', b: T('eye') }, { a: '길', b: T('way') }, { a: '도움', b: T('help') }], answer: [0, 1, 2, 3], explanation: T('All of them are in the two psalms you read.') },
  ],
};
