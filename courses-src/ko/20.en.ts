import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('The parts of the verb in order'),
  subtitle: T('가 + 시 + 었 + 습니다'),
  section: T('The verb'),
  bibleRef: ['JHN.3.16', 'JHN.1.2'],
  body: C(`A long Korean verb is a row of small parts, and their order is fixed.

## The row

First the stem, then respect {-시-} (-si-), then tense {-었-} (-eot-), and finally the ending that sets the tone. {가} (ga) + {시} (si) + {었} (eot) + {습니다} (seumnida) merges into {가셨습니다} (gasyeotseumnida) "went", said with respect.

## When si and eo merge

{시} (si) + {어} (eo) becomes {셔} (syeo). That is why you see {가셨어요} (gasyeosseoyo), {하셨어요} (hasyeosseoyo), {읽으셨어요} (ilgeusyeosseoyo). When you find {셨} (syeot) in a verb, think: respect + past.

## The part -get-

{-겠-} (-get-) comes after respect and past, before the ending. It shows intention or a guess: {제가 하겠습니다} (jega hagetseumnida) "I will do it, leave it to me".

## Stems that change

Some verbs change their last letter before a vowel. {듣다} (deutda) "hear" gives {들어요} (deureoyo), {돕다} (dopda) "help" gives {도와요} (dowayo), {부르다} (bureuda) "call" gives {불러요} (bulleoyo), {짓다} (jitda) "build" gives {지어요} (jieoyo). Before a consonant they go back to normal: {듣고} (deutgo), {돕고} (dopgo). A stem in {ㄹ} (l), on the other hand, loses that letter before {ㄴ} (n), {ㅂ} (b) and {ㅅ} (s): {열다} (yeolda) "open" gives {엽니다} (yeomnida), and {알다} (alda) "know" gives {아세요} (aseyo).`),
  vocab: [
    V('가셨습니다', '가다', 'went (respectful, formal)'),
    V('주셨습니다', '주다', 'gave (respectful, formal)'),
    V('보내다', '보내다', 'to send'),
    V('창조하다', '창조하다', 'to create'),
    V('돕다', '돕다', 'to help'),
    V('부르다', '부르다', 'to call; to sing'),
    V('듣다', '듣다', 'to hear'),
    V('짓다', '짓다', 'to build'),
    V('독생자', '독생자', 'only begotten son'),
    V('구원하다', '구원하다', 'to save'),
  ],
  rules: [
    { n: '1', text: T('Order: stem + respect + tense + {-겠-} + ending.') },
    { n: '2', text: T('{-시-} + {-었-} = {-셨-}.') },
    { n: '3', text: T('Verbs like {듣다} change the last letter only before a vowel.') },
  ],
  notes: [
    { label: T('Doing a favor'), text: T('A verb in {-아/-어} (-a/-eo) + {주다} (juda) means "do for someone": {읽어 주세요} (ilgeo juseyo) "please read it for me". It is the most common way to ask a favor.') },
  ],
  examples: [
    { text: '하나님께서 세상을 창조하셨습니다.', translit: 'hananimkkeseo sesangeul changjohasyeotseumnida.', gloss: T('God created the world.') },
    { text: '독생자를 주셨으니', translit: 'doksaengjareul jusyeosseuni', gloss: T('He gave his only begotten Son.') },
    { text: '그가 태초에 하나님과 함께 계셨고', translit: 'geuga taechoe hananimgwa hamkke gyesyeotgo', gloss: T('He was with God in the beginning.') },
  ],
  tables: [
    { caption: T('The row of parts'), head: [T('Stem'), T('Respect'), T('Past'), T('Ending'), T('Result')], rows: [['가 (ga)', '시 (si)', '었', '습니다 (seumnida)', '가셨습니다 (gasyeotseumnida)'], ['읽 (ik)', '으시 (eusi)', '었', '어요 (eoyo)', '읽으셨어요 (ilgeusyeosseoyo)'], ['하 (ha)', '시 (si)', '었', '다 (da)', '하셨다 (hasyeotda)'], ['가 (ga)', T('none'), '았', '어요 (eoyo)', '갔어요 (gasseoyo)']] },
    { caption: T('Stems that change before a vowel'), head: [T('Dictionary'), T('Before a vowel'), T('Before a consonant')], rows: [['듣다 (deutda)', '들어요 (deureoyo)', '듣고 (deutgo)'], ['돕다 (dopda)', '도와요 (dowayo)', '돕고 (dopgo)'], ['부르다 (bureuda)', '불러요 (bulleoyo)', '부르고 (bureugo)'], ['짓다 (jitda)', '지어요 (jieoyo)', '짓고 (jitgo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {셨} (syeot) show in {오셨어요} (osyeosseoyo)?'), options: [T('only future'), T('negation and past'), T('respect and past')], answer: 2, explanation: T('It is {시} (si), for respect, merged with {었} (eot), for the past.') },
  exercises: [
    { kind: 'fill', prompt: T('Write {하다} (hada) "do" with respect and in the past, in the everyday tone: 목사님께서 말씀을 ___. ("The pastor spoke.")'), answer: '하셨어요', hint: T('Stem + {시} (si) + past + {어요} (eoyo).'), explanation: T('{하} (ha) + {시} (si) + {었어요} (eosseoyo) merges into {하셨어요} (hasyeosseoyo).') },
    { kind: 'choose', prompt: T('What is the everyday present of {듣다} (deutda) "hear"?'), options: [T('듣어요'), T('듣아요'), T('들어요')], answer: 2, explanation: T('Before a vowel, the {ㄷ} (d) of this verb becomes {ㄹ} (l).') },
    { kind: 'match', prompt: T('Match the verb with its everyday form.'), pairs: [{ a: '돕다', b: '도와요' }, { a: '부르다', b: '불러요' }, { a: '짓다', b: '지어요' }, { a: '주다', b: '줘요' }], answer: [0, 1, 2, 3], explanation: T('The first three change the stem; in {줘요} (jwoyo) the vowels simply merge.') },
  ],
};
