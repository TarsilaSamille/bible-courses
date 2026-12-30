import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Past, future and ongoing action'),
  subtitle: T('갔어요, 갈 거예요, 가고 있어요'),
  section: T('The verb'),
  bibleRef: ['JHN.19.30', 'JHN.8.32', 'GEN.1.3'],
  body: C(`Tense goes between the stem and the ending. The ending that shows the tone stays the same.

## The past

Add {-았-} (-at-) or {-었-} (-eot-) to the stem, with the same choice of vowel as in the present: {앉다} (anda) gives {앉았어요} (anjasseoyo) "sat down", {먹다} (meokda) gives {먹었어요} (meogeosseoyo) "ate". When vowels merge: {가다} (gada) gives {갔어요} (gasseoyo), {오다} (oda) gives {왔어요} (wasseoyo). {하다} (hada) gives {했어요} (haesseoyo). The past marker is always followed by {-어요}, never {-아요}.

## The future

The common future adds {-ㄹ 거예요} (-l geoyeyo) after a vowel and {-을 거예요} (-eul geoyeyo) after a consonant: {갈 거예요} (gal geoyeyo) "will go", {먹을 거예요} (meogeul geoyeyo) "will eat".

## Ongoing action

{-고 있어요} (-go isseoyo) shows what is happening now: {읽고 있어요} (ilgo isseoyo) "I am reading". The simple present can also have this meaning.

## Formal tone

Just change the ending: {갔습니다} (gatseumnida), {갈 겁니다} (gal geomnida), {읽고 있습니다} (ilgo itseumnida).`),
  vocab: [
    V('어제', '어제', 'yesterday'),
    V('오늘', '오늘', 'today'),
    V('내일', '내일', 'tomorrow'),
    V('지금', '지금', 'now'),
    V('갔어요', '가다', 'went'),
    V('했어요', '하다', 'did'),
    V('이루다', '이루다', 'to accomplish'),
    V('만나다', '만나다', 'to meet'),
    V('자다', '자다', 'to sleep'),
    V('얻다', '얻다', 'to obtain'),
  ],
  rules: [
    { n: '1', text: T('Past: {-았어요} or {-었어요}; with {하다}, {했어요}.') },
    { n: '2', text: T('Future: {-ㄹ 거예요} after a vowel, {-을 거예요} after a consonant.') },
    { n: '3', text: T('Ongoing action: stem + {-고 있어요}.') },
  ],
  notes: [
    { label: T('The solemn future of the KRV'), text: T('In the older Bible, {-리라} (-rira) usually shows what will happen: {하리라} (harira) "will do", {얻으리라} (eodeurira) "will obtain". The past is almost the same as today\'s: {이루었다} (irueotda) "it is accomplished".') },
  ],
  examples: [
    { text: '어제 친구를 만났어요.', translit: 'eoje chingureul mannasseoyo.', gloss: T('Yesterday I met a friend.') },
    { text: '지금 성경을 읽고 있어요.', translit: 'jigeum seonggyeongeul ilgo isseoyo.', gloss: T('I am reading the Bible now.') },
    { text: '다 이루었다', translit: 'da irueotda', gloss: T('All is accomplished.') },
    { text: '진리가 너희를 자유케 하리라', translit: 'jilliga neohuireul jayuke harira', gloss: T('The truth will make you free.') },
  ],
  tables: [
    { caption: T('The tenses in the everyday tone'), head: [T('Verb'), T('Past'), T('Present'), T('Future')], rows: [['가다 (gada)', '갔어요 (gasseoyo)', '가요 (gayo)', '갈 거예요 (gal geoyeyo)'], ['먹다 (meokda)', '먹었어요 (meogeosseoyo)', '먹어요 (meogeoyo)', '먹을 거예요 (meogeul geoyeyo)'], ['하다 (hada)', '했어요 (haesseoyo)', '해요 (haeyo)', '할 거예요 (hal geoyeyo)'], ['보다 (boda)', '봤어요 (bwasseoyo)', '봐요 (bwayo)', '볼 거예요 (bol geoyeyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the past of {읽다} (ikda) "read"?'), options: [T('읽았어요'), T('읽을 거예요'), T('읽었어요')], answer: 2, explanation: T('The vowel {ㅣ} (i) takes {-었어요} (-eosseoyo). {읽을 거예요} (ilgeul geoyeyo) is future.') },
  exercises: [
    { kind: 'fill', prompt: T('Write {오다} (oda) "come" in the past, in the everyday tone: 어제 친구가 ___. ("Yesterday the friend came.")'), answer: '왔어요', hint: T('The two vowels merge, as in the present {와요} (wayo).'), explanation: T('{오} (o) + {-았어요} (-asseoyo) merges into {왔어요} (wasseoyo).') },
    { kind: 'choose', prompt: T('Which sentence fits with {내일} (naeil) "tomorrow"?'), options: [T('만났어요'), T('만나고 있어요'), T('만날 거예요')], answer: 2, explanation: T('{-ㄹ 거예요} marks the future: {만날 거예요} (mannal geoyeyo) "I will meet".') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: '잤어요', b: T('slept') }, { a: '자고 있어요', b: T('is sleeping') }, { a: '잘 거예요', b: T('will sleep') }], answer: [0, 1, 2], explanation: T('The verb is {자다} (jada): past with {-았-}, ongoing action with {-고 있어요} (-go isseoyo), future with {-ㄹ 거예요}.') },
  ],
};
