import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Words that came from Chinese'),
  subtitle: T('천국, 성경, 생명'),
  section: T('Writing'),
  bibleRef: ['LUK.1.35', 'MAT.5.3', 'GEN.1.1'],
  body: C(`A large part of Korean vocabulary came from Chinese. The Chinese characters used in Korean are called {한자} (hanja). Today almost everything is written in Hangul, but the building blocks of those words are still there.

## Each syllable has a meaning

{천국} (cheonguk) "kingdom of heaven" joins {天} (cheon) "heaven" and {國} (guk) "country". Learn one syllable and you recognize other words: {천사} (cheonsa) "angel" is "one sent from heaven".

## One reading for each character

As a rule, each character has a single reading in Korean. The same syllable, however, can come from different characters: {천} (cheon) is "heaven" in {천국} (cheonguk) and "thousand" in {오천} (ocheon) "five thousand".

## The native word beside it

Many ideas have both forms. On its own, "sky" is the native word {하늘} (haneul); inside compounds it is {천}. "Person" is {사람} (saram), but in {한국인} (hangugin) "Korean person" you see {인} (in).

## A useful family

{聖} (seong) "holy" forms {성경} (seonggyeong) "Bible", {성령} (seongnyeong) "Holy Spirit" and {성도} (seongdo) "saint, church member".`),
  vocab: [
    V('한자', '한자', 'Chinese characters'),
    V('천국', '천국', 'kingdom of heaven'),
    V('천사', '천사', 'angel'),
    V('성령', '성령', 'Holy Spirit'),
    V('성도', '성도', 'saint, believer'),
    V('영생', '영생', 'eternal life'),
    V('태초', '태초', 'the very beginning'),
    V('한국인', '한국인', 'Korean person'),
    V('자녀', '자녀', 'children'),
    V('여자', '여자', 'woman'),
  ],
  rules: [
    { n: '1', text: T('In words from Chinese, each syllable usually has a meaning of its own.') },
    { n: '2', text: T('On its own, an idea often uses the native word; in compounds, the Chinese syllable.') },
    { n: '3', text: T('The same syllable can come from different characters.') },
  ],
  notes: [
    { label: T('When the reading changes at the start'), text: T('In South Korea some characters lose their first sound at the start of a word. {女} "woman" is {녀} (nyeo) in {자녀} (janyeo) "children", but {여} (yeo) in {여자} (yeoja) "woman".') },
  ],
  examples: [
    { text: '성령이 네게 임하시고', translit: 'seongnyeongi nege imhasigo', gloss: T('The Holy Spirit will come upon you.') },
    { text: '천국이 저희 것임이요', translit: 'cheongugi jeohui geosimiyo', gloss: T('The kingdom of heaven is theirs.') },
    { text: '태초에 하나님이 천지를 창조하시니라', translit: 'taechoe hananimi cheonjireul changjohasinira', gloss: T('In the beginning God created heaven and earth.') },
  ],
  tables: [
    { caption: T('Characters and their words'), head: [T('Character'), T('Reading'), T('Meaning'), T('Native word'), T('In a compound')], rows: [['天', '천 (cheon)', T('heaven'), '하늘 (haneul)', '천사 (cheonsa)'], ['國', '국 (guk)', T('country'), '나라 (nara)', '한국 (hanguk)'], ['人', '인 (in)', T('person'), '사람 (saram)', '한국인 (hangugin)'], ['水', '수 (su)', T('water'), '물 (mul)', '생수 (saengsu)'], ['火', '화 (hwa)', T('fire'), '불 (bul)', '화산 (hwasan)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What meaning do {천국} (cheonguk) "kingdom of heaven" and {천사} (cheonsa) "angel" share?'), options: [T('heaven'), T('thousand'), T('holy')], answer: 0, explanation: T('Both start with {天}, read {천} (cheon). "Thousand" is read the same way, but is another character.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Hangul the native word that corresponds to {天} "heaven": ___'), answer: '하늘', hint: T('It has two syllables and starts with {ㅎ} (h).'), explanation: T('On its own, "heaven" is {하늘} (haneul); {천} (cheon) appears inside compounds.') },
    { kind: 'choose', prompt: T('How does an ordinary Korean text write {천국} (cheonguk) today?'), options: [T('in Hangul'), T('only in characters'), T('in Latin letters')], answer: 0, explanation: T('The word came from Chinese, but the ordinary script today is Hangul.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '성경', b: T('Bible') }, { a: '성령', b: T('Holy Spirit') }, { a: '천사', b: T('angel') }, { a: '천국', b: T('kingdom of heaven') }], answer: [0, 1, 2, 3], explanation: T('{성} (seong) "holy" links the first two; {천} (cheon) "heaven" links the other two.') },
  ],
};
