import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Dizer «se»'),
  subtitle: T('行けば (ikeba), 行ったら (ittara), 行くなら (iku nara)'),
  section: T('O verbo'),
  bibleRef: ['1CO.13.2', 'ROM.8.31', 'LUK.22.42'],
  body: C(`O japonês tem várias maneiras de dizer «se», todas no fim da condição. {もし} (moshi) pode abrir a frase para avisar que vem um «se».

## {ば} (ba)

O u final vira e: {行く} (iku) dá {行けば} (ikeba) «se for». No grupo 2, {食べる} (taberu) dá {食べれば} (tabereba). {する} (suru) dá {すれば} (sureba) e {来る} (kuru) dá {来れば} (kureba). No adjetivo, {い} (i) vira {ければ} (kereba): {高ければ} (takakereba) «se for alto».

## {たら} (tara)

É o passado com {ら} (ra): {来たら} (kitara) «se vier, quando vier». É muito comum na conversa.

## {と} (to)

Liga um fato ao que acontece em seguida, como na natureza: {春になると花が咲く} (haru ni naru to hana ga saku) «quando chega a primavera, as flores se abrem».

## {なら} (nara)

É «se é o caso que»: {行くなら} (iku nara) «se é que você vai». Vai direto depois do nome: {水なら} (mizu nara) «se é água». {ならば} (naraba) é a forma mais formal.

## «Se não»

{ない} (nai) dá {なければ} (nakereba): {愛がなければ} (ai ga nakereba) «se não há amor».`),
  vocab: [
    V('もし', 'もし', 'moshi, se'),
    V('なら', 'なら', 'nara, se é o caso'),
    V('春', '春', 'haru, primavera'),
    V('花', '花', 'hana, flor'),
    V('咲く', '咲く', 'saku, abrir (flor)'),
    V('味方', '味方', 'mikata, aliado, quem está do nosso lado'),
    V('無', '無', 'mu, nada'),
    V('等しい', '等しい', 'hitoshii, igual'),
    V('上げる', '上げる', 'ageru, levantar'),
  ],
  rules: [
    { n: '1', text: T('{ば} (ba): u vira e. {行く} (iku), {行けば} (ikeba).') },
    { n: '2', text: T('{たら} (tara): passado + {ら} (ra).') },
    { n: '3', text: T('«Se não»: {なければ} (nakereba).') },
  ],
  notes: [
    { label: T('De «se não» a «é preciso»'), text: T('{なければならない} (nakereba naranai), ao pé da letra «se não for assim, não dá», quer dizer «é preciso»: {行かなければならない} (ikanakereba naranai) «é preciso ir». Está em João 3:14.') },
  ],
  examples: [
    { text: 'もし愛がなければ、わたしは無に等しい', translit: 'Moshi ai ga nakereba, watashi wa mu ni hitoshii.', gloss: T('Se não há amor, sou igual a nada.') },
    { text: 'もし、神がわたしたちの味方であるなら', translit: 'Moshi, Kami ga watashitachi no mikata de aru nara.', gloss: T('Se Deus está do nosso lado.') },
    { text: '父よ、みこころならば', translit: 'Chichi yo, mikokoro naraba.', gloss: T('Pai, se é a tua vontade.') },
  ],
  tables: [
    { caption: T('Quatro maneiras de dizer «se»'), head: [T('Verbo'), 'ば (ba)', 'たら (tara)', 'と (to)', 'なら (nara)'], rows: [['行く (iku)', '行けば (ikeba)', '行ったら (ittara)', '行くと (iku to)', '行くなら (iku nara)'], ['食べる (taberu)', '食べれば (tabereba)', '食べたら (tabetara)', '食べると (taberu to)', '食べるなら (taberu nara)'], ['する (suru)', 'すれば (sureba)', 'したら (shitara)', 'すると (suru to)', 'するなら (suru nara)'], ['来る (kuru)', '来れば (kureba)', '来たら (kitara)', '来ると (kuru to)', '来るなら (kuru nara)']] },
  ],
  exercise: { kind: 'choose', prompt: T('A forma em {ば} (ba) de {行く} (iku) é:'), options: [T('行けば (ikeba)'), T('行くば (ikuba)'), T('行きば (ikiba)')], answer: 0, explanation: T('O u final vira e antes de {ば} (ba).') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {食べる} (taberu) «comer» na forma em {ば} (ba), em hiragana: ___'), answer: ['たべれば', '食べれば'], hint: T('A última letra troca o u por e, e depois vem a terminação.'), explanation: T('{る} (ru) vira {れ} (re) e entra {ば} (ba): {食べれば} (tabereba) «se comer».') },
    { kind: 'choose', prompt: T('{水がなければ} (mizu ga nakereba) quer dizer:'), options: [T('se não há água'), T('se há água'), T('não havia água')], answer: 0, explanation: T('{なければ} (nakereba) é o «se» de {ない} (nai) «não há».') },
    { kind: 'match', prompt: T('Ligue a palavra à sua forma em {ば} (ba).'), pairs: [{ a: 'する (suru)', b: 'すれば (sureba)' }, { a: '来る (kuru)', b: '来れば (kureba)' }, { a: '飲む (nomu)', b: '飲めば (nomeba)' }, { a: '高い (takai)', b: '高ければ (takakereba)' }], answer: [0, 1, 2, 3], explanation: T('Nos verbos o u vira e; no adjetivo {い} (i) vira {ければ} (kereba).') },
  ],
};
