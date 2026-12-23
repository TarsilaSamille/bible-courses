import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Reading: Psalm 23'),
  subtitle: T('여호와는 나의 목자시니'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`The psalm is in the solemn tone of the KRV. The parts, however, are ones you already know.

## Verse 1

{여호와는 나의 목자시니} (yeohowaneun naui mokjasini): {여호와는} is the topic and {목자시니} is {목자} (mokja) "shepherd" + "to be" with respect + {니} (ni), which links to the next clause. {내가 부족함이 없으리로다} (naega bujokami eopseuriroda): {부족함} "lack" is a noun made from {부족하다} (bujokada) "be lacking", and {없으리로다} is {없다} (eopda) in the solemn future. Meaning: "I will have no lack".

## Verse 2

{그가 나를 푸른 초장에 누이시며} (geuga nareul pureun chojange nuisimyeo): {나를} is the object and {푸른} "green" describes {초장} (chojang) "pasture". {누이시며} is "makes lie down", with respect, and {-며} (-myeo) means "and".

## Verse 3

{의의 길로 인도하시는도다} (uiui gillo indohasineundoda) "he guides along the path of righteousness". In {의의}, the first syllable is the noun {의} (ui) "righteousness" and the second is the particle "of". {길로} shows the way along which one goes.

## Verse 4

{주께서 나와 함께 하심이라} (jukkeseo nawa hamkke hasimira) "for the Lord is with me". Until now God was spoken of as "he"; now the psalmist turns to him and calls him {주} (ju) "Lord".`),
  vocab: [
    V('목자', '목자', 'shepherd'),
    V('부족하다', '부족하다', 'to be lacking'),
    V('푸르다', '푸르다', 'to be green, blue'),
    V('초장', '초장', 'pasture'),
    V('영혼', '영혼', 'soul'),
    V('의', '의', 'righteousness'),
    V('인도하다', '인도하다', 'to guide'),
    V('골짜기', '골짜기', 'valley'),
    V('잔', '잔', 'cup'),
    V('영원히', '영원히', 'forever'),
  ],
  rules: [
    { n: '1', text: T('{-시니}: "to be" with respect + link.') },
    { n: '2', text: T('{-(으)ㅁ} makes a noun from the verb: {부족함}.') },
    { n: '3', text: T('{-로다} and {-도다} are solemn endings for statements.') },
  ],
  notes: [
    { label: T('The same verse in today\'s language'), text: T('In conversation, verse 1 could be: {여호와는 제 목자세요. 저는 부족함이 없어요.} (yeohowaneun je mokjaseyo. jeoneun bujokami eopseoyo.) What changes are the endings and the pronoun {나} (na), which becomes the humble {저} (jeo).') },
  ],
  examples: [
    { text: '여호와는 나의 목자시니', translit: 'yeohowaneun naui mokjasini', gloss: T('Jehovah is my shepherd.') },
    { text: '내 영혼을 소생시키시고', translit: 'nae yeonghoneul sosaengsikisigo', gloss: T('He revives my soul.') },
    { text: '내 잔이 넘치나이다', translit: 'nae jani neomchinaida', gloss: T('My cup overflows.') },
    { text: '내가 여호와의 집에 영원히 거하리로다', translit: 'naega yeohowaui jibe yeongwonhi geohariroda', gloss: T('I will dwell in the house of Jehovah forever.') },
  ],
  tables: [
    { caption: T('Words of Psalm 23 in parts'), head: [T('Text'), T('Parts'), T('Meaning')], rows: [['여호와는 (yeohowaneun)', T('noun + topic'), T('Jehovah')], ['나를 (nareul)', T('pronoun + object'), T('me')], ['푸른 초장에 (pureun chojange)', T('adjective + noun + {에}'), T('in green pasture')], ['의의 길로 (uiui gillo)', T('noun + {의} + noun + {로}'), T('along the path of righteousness')], ['주께서 (jukkeseo)', T('noun + respectful subject'), T('the Lord')], ['잔이 (jani)', T('noun + subject'), T('the cup')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {목자시니} (mokjasini), what does {시} show?'), options: [T('past tense'), T('respect for Jehovah'), T('negation')], answer: 1, explanation: T('It is the respectful piece {-시-} (-si-), joined to the verb "to be".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "cup" with the subject particle, as in verse 5: 내 ___ 넘치나이다.'), answer: '잔이', hint: T('The noun is {잔} (jan), with a final consonant.'), explanation: T('After a consonant, the subject takes {이} (i): {잔이} (jani).') },
    { kind: 'choose', prompt: T('In {의의 길} (uiui gil), what is the second syllable {의}?'), options: [T('the noun "righteousness"'), T('the particle "of"'), T('a verb ending')], answer: 1, explanation: T('The first is the noun "righteousness"; the second links it to {길} (gil) "path".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '목자', b: T('shepherd') }, { a: '초장', b: T('pasture') }, { a: '영혼', b: T('soul') }, { a: '골짜기', b: T('valley') }], answer: [0, 1, 2, 3], explanation: T('All four appear in verses 1 to 4.') },
  ],
};
