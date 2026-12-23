import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Decir «si»'),
  subtitle: T('行けば (ikeba), 行ったら (ittara), 行くなら (iku nara)'),
  section: T('El verbo'),
  bibleRef: ['1CO.13.2', 'ROM.8.31', 'LUK.22.42'],
  body: C(`El japonés tiene varias maneras de decir «si», todas al final de la condición. {もし} (moshi) puede abrir la frase para avisar de que viene un «si».

## {ば} (ba)

La u final pasa a e: {行く} (iku) da {行けば} (ikeba) «si va». En el grupo 2, {食べる} (taberu) da {食べれば} (tabereba). {する} (suru) da {すれば} (sureba) y {来る} (kuru) da {来れば} (kureba). En el adjetivo, {い} (i) pasa a {ければ} (kereba): {高ければ} (takakereba) «si es alto».

## {たら} (tara)

Es el pasado con {ら} (ra): {来たら} (kitara) «si viene, cuando venga». Es muy común en la conversación.

## {と} (to)

Une un hecho con lo que ocurre a continuación, como en la naturaleza: {春になると花が咲く} (haru ni naru to hana ga saku) «cuando llega la primavera, las flores se abren».

## {なら} (nara)

Es «si es el caso que»: {行くなら} (iku nara) «si es que vas». Va directamente después del nombre: {水なら} (mizu nara) «si es agua». {ならば} (naraba) es la forma más formal.

## «Si no»

{ない} (nai) da {なければ} (nakereba): {愛がなければ} (ai ga nakereba) «si no hay amor».`),
  vocab: [
    V('もし', 'もし', 'moshi, si'),
    V('なら', 'なら', 'nara, si es el caso'),
    V('春', '春', 'haru, primavera'),
    V('花', '花', 'hana, flor'),
    V('咲く', '咲く', 'saku, florecer'),
    V('味方', '味方', 'mikata, aliado, quien está de nuestra parte'),
    V('無', '無', 'mu, nada'),
    V('等しい', '等しい', 'hitoshii, igual'),
    V('上げる', '上げる', 'ageru, levantar'),
  ],
  rules: [
    { n: '1', text: T('{ば} (ba): u pasa a e. {行く} (iku), {行けば} (ikeba).') },
    { n: '2', text: T('{たら} (tara): pasado + {ら} (ra).') },
    { n: '3', text: T('«Si no»: {なければ} (nakereba).') },
  ],
  notes: [
    { label: T('De «si no» a «es necesario»'), text: T('{なければならない} (nakereba naranai), literalmente «si no es así, no va bien», quiere decir «es necesario»: {行かなければならない} (ikanakereba naranai) «es necesario ir». Está en Juan 3:14.') },
  ],
  examples: [
    { text: 'もし愛がなければ、わたしは無に等しい', translit: 'Moshi ai ga nakereba, watashi wa mu ni hitoshii.', gloss: T('Si no hay amor, soy igual a nada.') },
    { text: 'もし、神がわたしたちの味方であるなら', translit: 'Moshi, Kami ga watashitachi no mikata de aru nara.', gloss: T('Si Dios está de nuestra parte.') },
    { text: '父よ、みこころならば', translit: 'Chichi yo, mikokoro naraba.', gloss: T('Padre, si es tu voluntad.') },
  ],
  tables: [
    { caption: T('Cuatro maneras de decir «si»'), head: [T('Verbo'), 'ば (ba)', 'たら (tara)', 'と (to)', 'なら (nara)'], rows: [['行く (iku)', '行けば (ikeba)', '行ったら (ittara)', '行くと (iku to)', '行くなら (iku nara)'], ['食べる (taberu)', '食べれば (tabereba)', '食べたら (tabetara)', '食べると (taberu to)', '食べるなら (taberu nara)'], ['する (suru)', 'すれば (sureba)', 'したら (shitara)', 'すると (suru to)', 'するなら (suru nara)'], ['来る (kuru)', '来れば (kureba)', '来たら (kitara)', '来ると (kuru to)', '来るなら (kuru nara)']] },
  ],
  exercise: { kind: 'choose', prompt: T('La forma en {ば} (ba) de {行く} (iku) es:'), options: [T('行けば (ikeba)'), T('行くば (ikuba)'), T('行きば (ikiba)')], answer: 0, explanation: T('La u final pasa a e antes de {ば} (ba).') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {食べる} (taberu) «comer» en la forma en {ば} (ba), en hiragana: ___'), answer: ['たべれば', '食べれば'], hint: T('La última letra cambia la u por e, y después viene la terminación.'), explanation: T('{る} (ru) pasa a {れ} (re) y entra {ば} (ba): {食べれば} (tabereba) «si come».') },
    { kind: 'choose', prompt: T('{水がなければ} (mizu ga nakereba) quiere decir:'), options: [T('si no hay agua'), T('si hay agua'), T('no había agua')], answer: 0, explanation: T('{なければ} (nakereba) es el «si» de {ない} (nai) «no hay».') },
    { kind: 'match', prompt: T('Une la palabra con su forma en {ば} (ba).'), pairs: [{ a: 'する (suru)', b: 'すれば (sureba)' }, { a: '来る (kuru)', b: '来れば (kureba)' }, { a: '飲む (nomu)', b: '飲めば (nomeba)' }, { a: '高い (takai)', b: '高ければ (takakereba)' }], answer: [0, 1, 2, 3], explanation: T('En los verbos la u pasa a e; en el adjetivo {い} (i) pasa a {ければ} (kereba).') },
  ],
};
