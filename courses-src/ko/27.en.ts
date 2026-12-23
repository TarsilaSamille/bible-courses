import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Place, destination and person: {에}, {에서}, {에게}'),
  subtitle: T('집에, 집에서, 친구에게'),
  section: T('Particles'),
  bibleRef: ['MAT.6.10', 'JHN.2.1', 'PSA.136.1'],
  body: C(`English uses "in", "to" and "from". Korean chooses the particle by looking at the verb and the noun: is it a place or a person?

## Being and going: e

{에} (e) marks where something is, where one is going and when: {집에 있어요} (jibe isseoyo) "is at home", {교회에 가요} (gyohoee gayo) "goes to church", {아침에} (achime) "in the morning".

## Acting and leaving: eseo

{에서} (eseo) marks where the action happens and where one comes from: {집에서 읽어요} (jibeseo ilgeoyo) "reads at home", {한국에서 왔어요} (hangugeseo wasseoyo) "came from Korea". Compare: with {있다} (itda) "be", {에}; with {읽다} (ikda) "read", {에서}.

## To someone: ege, hante, kke

For people and animals, "to" is {에게} (ege) in writing and {한테} (hante) in speech: {친구에게 줘요} (chinguege jwoyo) "I give it to my friend". For someone you respect, {께} (kke): {하나님께 기도해요} (hananimkke gidohaeyo) "I pray to God".

## From someone: egeseo

"Receive from someone" uses {에게서} (egeseo) or {한테서} (hanteseo): {친구에게서 들었어요} (chinguegeseo deureosseoyo) "I heard it from a friend". With respect, {께} (kke) is used here too.`),
  vocab: [
    V('에', '에', 'at, to (place, time)'),
    V('에서', '에서', 'at (action); from (origin)'),
    V('에게', '에게', 'to (person)'),
    V('한테', '한테', 'to (person, in speech)'),
    V('께', '께', 'to (respectful)'),
    V('한국', '한국', 'Korea'),
    V('받다', '받다', 'to receive'),
    V('감사하다', '감사하다', 'to thank, to give thanks'),
    V('뜻', '뜻', 'will; meaning'),
    V('혼인', '혼인', 'wedding, marriage'),
  ],
  rules: [
    { n: '1', text: T('{에}: being, going, time. {에서}: action, origin.') },
    { n: '2', text: T('For people: {에게} (writing), {한테} (speech), {께} (respect).') },
    { n: '3', text: T('From a person: {에게서}, {한테서}.') },
  ],
  notes: [
    { label: T('Time without a particle'), text: T('{오늘} (oneul), {어제} (eoje), {내일} (naeil) and {지금} (jigeum) do not take {에} (e). Days, hours and parts of the day do: {세 시에} (se sie) "at three".') },
  ],
  examples: [
    { text: '뜻이 하늘에서 이룬 것 같이 땅에서도 이루어지이다', translit: 'tteusi haneureseo irun geot gachi ttangeseodo irueojiida', gloss: T('May your will be done on earth also, as in heaven.') },
    { text: '갈릴리 가나에 혼인이 있어', translit: 'gallilli ganae honini isseo', gloss: T('There was a wedding in Cana of Galilee.') },
    { text: '여호와께 감사하라', translit: 'yeohowakke gamsahara', gloss: T('Give thanks to Jehovah.') },
  ],
  tables: [
    { caption: T('Which particle to use'), head: [T('Relation'), T('Place'), T('Person')], rows: [[T('be at, be with'), '집에 있어요 (jibe isseoyo)', '친구에게 있어요 (chinguege isseoyo)'], [T('go to, give to'), '집에 가요 (jibe gayo)', '친구에게 줘요 (chinguege jwoyo)'], [T('act at'), '집에서 읽어요 (jibeseo ilgeoyo)', T('not used')], [T('come from, hear from'), '집에서 왔어요 (jibeseo wasseoyo)', '친구에게서 들었어요 (chinguegeseo deureosseoyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I study at school" is:'), options: [T('학교에서 공부해요'), T('학교에 공부해요'), T('학교에게 공부해요')], answer: 0, explanation: T('Studying is an action, and the place of an action takes {에서} (eseo).') },
  exercises: [
    { kind: 'fill', prompt: T('Write "God" with the respectful particle that means "to": ___ 기도해요. ("I pray to God.")'), answer: ['하나님께', '하느님께'], hint: T('It is not {에게} (ege) but the form for someone you respect.'), explanation: T('{께} (kke) plays the role of {에게} (ege) when the person is owed respect: {하나님께} (hananimkke).') },
    { kind: 'choose', prompt: T('Why do we say {집에 있어요} (jibe isseoyo), with {에}?'), options: [T('{있다} says where one is'), T('{집} ends in a consonant'), T('{집} is a person')], answer: 0, explanation: T('With {있다} (itda), the place takes {에}; {에서} is for actions. {에} does not change with the final sound.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: '교회에 가요', b: T('goes to church') }, { a: '교회에서 와요', b: T('comes from church') }, { a: '친구에게 줘요', b: T('gives to a friend') }, { a: '친구에게서 들어요', b: T('hears from a friend') }], answer: [0, 1, 2, 3], explanation: T('The particle and the verb together give the direction.') },
  ],
};
