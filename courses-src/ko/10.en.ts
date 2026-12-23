import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Joining sentences: and, but, because, if'),
  subtitle: T('-고, -지만, -아서, -(으)면'),
  section: T('The sentence'),
  bibleRef: ['JHN.8.31', 'REV.3.20', '1CO.13.4'],
  body: C(`In English, "and", "but" and "if" are separate words. In Korean, these ideas are usually endings of the first verb.

## And, but

{-고} (-go) adds two actions: {책을 읽고 기도해요} (chaegeul ilgo gidohaeyo) "I read a book and pray". {-지만} (-jiman) contrasts: {작지만 좋아요} (jakjiman joayo) "it is small, but it is good".

## Because

{-아서} (-aseo) or {-어서} (-eoseo) gives the cause, with the same choice of vowel as the present; {하다} (hada) gives {해서} (haeseo): {물이 없어서 못 마셔요} (muri eopseoseo mot masyeoyo) "since there is no water, I cannot drink". The verb before it takes no past marker: {비가 와서 안 갔어요} (biga waseo an gasseoyo) "I did not go because it rained".

## If

{-면} (-myeon) comes after a vowel and after {ㄹ} (l); {-으면} (-eumyeon) after the other consonants: {가면} (gamyeon) "if I go", {먹으면} (meogeumyeon) "if I eat".

## Who shows tense and tone

The first verb is left open, and the last one closes everything. The last verb shows the tone and, often, the tense of the whole sentence: {먹고 갔어요} (meokgo gasseoyo) "ate and went".`),
  vocab: [
    V('그리고', '그리고', 'and'),
    V('하지만', '하지만', 'but, however'),
    V('그래서', '그래서', 'so, therefore'),
    V('비', '비', 'rain'),
    V('작다', '작다', 'to be small'),
    V('없다', '없다', 'to not exist'),
    V('열다', '열다', 'to open'),
    V('문', '문', 'door'),
    V('듣다', '듣다', 'to hear, to listen'),
    V('참다', '참다', 'to endure, to be patient'),
  ],
  rules: [
    { n: '1', text: T('{-고} adds, {-지만} contrasts, {-아서/-어서} gives the cause, {-(으)면} gives the condition.') },
    { n: '2', text: T('No past marker goes before {-아서/-어서}.') },
    { n: '3', text: T('The last verb closes the sentence and sets the tone.') },
  ],
  notes: [
    { label: T('Linking two separate sentences'), text: T('There are also separate words, at the start of the second sentence: {그리고} (geurigo) "and", {하지만} (hajiman) "but", {그래서} (geuraeseo) "so". {비가 와요. 그래서 안 가요.} (biga wayo. geuraeseo an gayo.) "It is raining. So I am not going."') },
  ],
  examples: [
    { text: '빵을 먹고 물을 마셨어요.', translit: 'ppangeul meokgo mureul masyeosseoyo.', gloss: T('I ate bread and drank water.') },
    { text: '너희가 내 말에 거하면', translit: 'neohuiga nae mare geohamyeon', gloss: T('If you remain in my word.') },
    { text: '내 음성을 듣고 문을 열면', translit: 'nae eumseongeul deutgo muneul yeolmyeon', gloss: T('If someone hears my voice and opens the door.') },
    { text: '사랑은 오래 참고', translit: 'sarangeun orae chamgo', gloss: T('Love endures long.') },
  ],
  tables: [
    { caption: T('The linking endings'), head: [T('Idea'), T('Ending'), T('With {먹다}'), T('With {가다}')], rows: [[T('and'), '-고 (-go)', '먹고 (meokgo)', '가고 (gago)'], [T('but'), '-지만 (-jiman)', '먹지만 (meokjiman)', '가지만 (gajiman)'], [T('because'), '-아서/-어서 (-aseo/-eoseo)', '먹어서 (meogeoseo)', '가서 (gaseo)'], [T('if'), '-면/-으면 (-myeon/-eumyeon)', '먹으면 (meogeumyeon)', '가면 (gamyeon)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which ending means "if"?'), options: [T('-지만'), T('-(으)면'), T('-고')], answer: 1, explanation: T('{-면} (-myeon) and {-으면} (-eumyeon) give the condition; {-지만} (-jiman) is "but" and {-고} (-go) is "and".') },
  exercises: [
    { kind: 'fill', prompt: T('Join {읽다} (ikda) "read" to the ending that means "and": 성경을 ___ 기도해요. ("I read the Bible and pray.")'), answer: '읽고', hint: T('Remove {-다} (-da) and add the ending to the stem, with nothing else.'), explanation: T('{-고} (-go) attaches straight to the stem: {읽고} (ilgo).') },
    { kind: 'choose', prompt: T('How do you say "I did not go because it rained"?'), options: [T('비가 왔어서 안 갔어요'), T('비가 와서 안 갔어요'), T('비가 오지만 안 갔어요')], answer: 1, explanation: T('No past marker goes before {-아서} (-aseo); only the last verb shows the tense.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: '가고', b: T('goes and…') }, { a: '가지만', b: T('goes, but…') }, { a: '가서', b: T('because (he) goes…') }, { a: '가면', b: T('if (he) goes…') }], answer: [0, 1, 2, 3], explanation: T('The stem {가} (ga) does not change; the ending tells how the sentence goes on.') },
  ],
};
