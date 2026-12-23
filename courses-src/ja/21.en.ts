import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Saying "if"'),
  subtitle: T('行けば (ikeba), 行ったら (ittara), 行くなら (iku nara)'),
  section: T('The verb'),
  bibleRef: ['1CO.13.2', 'ROM.8.31', 'LUK.22.42'],
  body: C(`Japanese has several ways to say "if", all at the end of the condition. {もし} (moshi) can open the sentence to warn that an "if" is coming.

## {ば} (ba)

The final u becomes e: {行く} (iku) gives {行けば} (ikeba) "if one goes". In group 2, {食べる} (taberu) gives {食べれば} (tabereba). {する} (suru) gives {すれば} (sureba) and {来る} (kuru) gives {来れば} (kureba). In adjectives, {い} (i) becomes {ければ} (kereba): {高ければ} (takakereba) "if it is high".

## {たら} (tara)

It is the past with {ら} (ra): {来たら} (kitara) "if he comes, when he comes". It is very common in conversation.

## {と} (to)

It links a fact to what follows from it, as in nature: {春になると花が咲く} (haru ni naru to hana ga saku) "when spring comes, the flowers bloom".

## {なら} (nara)

It is "if it is the case that": {行くなら} (iku nara) "if you are going". It goes right after a noun: {水なら} (mizu nara) "if it is water". {ならば} (naraba) is the more formal form.

## "If not"

{ない} (nai) gives {なければ} (nakereba): {愛がなければ} (ai ga nakereba) "if there is no love".`),
  vocab: [
    V('もし', 'もし', 'moshi, if'),
    V('なら', 'なら', 'nara, if it is the case'),
    V('春', '春', 'haru, spring'),
    V('花', '花', 'hana, flower'),
    V('咲く', '咲く', 'saku, to bloom'),
    V('味方', '味方', 'mikata, ally, one on our side'),
    V('無', '無', 'mu, nothing'),
    V('等しい', '等しい', 'hitoshii, equal'),
    V('上げる', '上げる', 'ageru, to raise'),
  ],
  rules: [
    { n: '1', text: T('{ば} (ba): u becomes e. {行く} (iku), {行けば} (ikeba).') },
    { n: '2', text: T('{たら} (tara): past + {ら} (ra).') },
    { n: '3', text: T('"If not": {なければ} (nakereba).') },
  ],
  notes: [
    { label: T('From "if not" to "must"'), text: T('{なければならない} (nakereba naranai), literally "if not, it will not do", means "must": {行かなければならない} (ikanakereba naranai) "one must go". It is in John 3:14.') },
  ],
  examples: [
    { text: 'もし愛がなければ、わたしは無に等しい', translit: 'Moshi ai ga nakereba, watashi wa mu ni hitoshii.', gloss: T('If there is no love, I am equal to nothing.') },
    { text: 'もし、神がわたしたちの味方であるなら', translit: 'Moshi, Kami ga watashitachi no mikata de aru nara.', gloss: T('If God is on our side.') },
    { text: '父よ、みこころならば', translit: 'Chichi yo, mikokoro naraba.', gloss: T('Father, if it is your will.') },
  ],
  tables: [
    { caption: T('Four ways to say "if"'), head: [T('Verb'), 'ば (ba)', 'たら (tara)', 'と (to)', 'なら (nara)'], rows: [['行く (iku)', '行けば (ikeba)', '行ったら (ittara)', '行くと (iku to)', '行くなら (iku nara)'], ['食べる (taberu)', '食べれば (tabereba)', '食べたら (tabetara)', '食べると (taberu to)', '食べるなら (taberu nara)'], ['する (suru)', 'すれば (sureba)', 'したら (shitara)', 'すると (suru to)', 'するなら (suru nara)'], ['来る (kuru)', '来れば (kureba)', '来たら (kitara)', '来ると (kuru to)', '来るなら (kuru nara)']] },
  ],
  exercise: { kind: 'choose', prompt: T('The {ば} (ba) form of {行く} (iku) is:'), options: [T('行けば (ikeba)'), T('行くば (ikuba)'), T('行きば (ikiba)')], answer: 0, explanation: T('The final u becomes e before {ば} (ba).') },
  exercises: [
    { kind: 'fill', prompt: T('Put {食べる} (taberu) "to eat" in the {ば} (ba) form, in hiragana: ___'), answer: ['たべれば', '食べれば'], hint: T('The last letter changes u to e, and then comes the ending.'), explanation: T('{る} (ru) becomes {れ} (re) and {ば} (ba) is added: {食べれば} (tabereba) "if one eats".') },
    { kind: 'choose', prompt: T('{水がなければ} (mizu ga nakereba) means:'), options: [T('if there is no water'), T('if there is water'), T('there was no water')], answer: 0, explanation: T('{なければ} (nakereba) is the "if" form of {ない} (nai) "there is not".') },
    { kind: 'match', prompt: T('Match the word with its {ば} (ba) form.'), pairs: [{ a: 'する (suru)', b: 'すれば (sureba)' }, { a: '来る (kuru)', b: '来れば (kureba)' }, { a: '飲む (nomu)', b: '飲めば (nomeba)' }, { a: '高い (takai)', b: '高ければ (takakereba)' }], answer: [0, 1, 2, 3], explanation: T('In verbs u becomes e; in the adjective {い} (i) becomes {ければ} (kereba).') },
  ],
};
