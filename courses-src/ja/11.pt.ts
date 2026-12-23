import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Os dois tipos de adjetivo'),
  subtitle: T('新しい (atarashii), 静かな (shizuka na)'),
  section: T('Adjetivos e graus'),
  bibleRef: ['JHN.10.11', 'JHN.13.34', 'GEN.1.31'],
  body: C(`O japonês tem dois tipos de adjetivo. Os dois vêm antes do nome e não têm gênero nem plural.

## Os que terminam em {い} (i)

{新しい} (atarashii) «novo», {大きい} (ōkii) «grande». Vão direto antes do nome: {新しい本} (atarashii hon) «livro novo». Sozinhos já fazem a frase: {本は新しい} (hon wa atarashii) «o livro é novo».

## Eles mudam como verbos

O {い} final cai e entra outra terminação. Negativa: {新しくない} (atarashikunai) «não é novo». Passado: {新しかった} (atarashikatta) «era novo». Passado negativo: {新しくなかった} (atarashikunakatta).

## O caso de «bom»

{良い} (yoi) «bom» na conversa se diz {いい} (ii). As outras formas saem de {良い}: {良くない} (yokunai), {良かった} (yokatta).

## Os que pedem {な} (na)

{静か} (shizuka) «calmo» precisa de {な} antes do nome: {静かな人} (shizuka na hito) «pessoa calma». No fim da frase ele se apoia no verbo «ser»: {海は静かです} (umi wa shizuka desu) «o mar está calmo». A negativa é {静かではない} (shizuka de wa nai).`),
  vocab: [
    V('新しい', '新しい', 'atarashii, novo'),
    V('大きい', '大きい', 'ōkii, grande'),
    V('小さい', '小さい', 'chiisai, pequeno'),
    V('良い', '良い', 'yoi, bom'),
    V('高い', '高い', 'takai, alto'),
    V('軽い', '軽い', 'karui, leve'),
    V('静か', '静か', 'shizuka, calmo, silencioso'),
    V('忠実', '忠実', 'chūjitsu, fiel'),
    V('柔和', '柔和', 'nyūwa, manso'),
  ],
  rules: [
    { n: '1', text: T('Em {い} (i): negativa {くない} (kunai), passado {かった} (katta).') },
    { n: '2', text: T('Do outro tipo: {な} (na) antes do nome, {です} (desu) no fim.') },
    { n: '3', text: T('«Bom» no passado: {良かった} (yokatta).') },
  ],
  notes: [
    { label: T('Para ser educado'), text: T('Junte {です} (desu) ao adjetivo em {い} (i): {新しいです} (atarashii desu), {新しかったです} (atarashikatta desu). O passado fica no adjetivo, não em {です}.') },
  ],
  examples: [
    { text: 'わたしはよい羊飼である', translit: 'Watashi wa yoi hitsujikai de aru.', gloss: T('Eu sou o bom pastor.') },
    { text: 'わたしは、新しいいましめをあなたがたに与える', translit: 'Watashi wa, atarashii imashime o anatagata ni ataeru.', gloss: T('Eu vos dou um mandamento novo.') },
    { text: 'それは、はなはだ良かった', translit: 'Sore wa, hanahada yokatta.', gloss: T('Aquilo era muito bom.') },
  ],
  tables: [
    { caption: T('As quatro formas'), head: [T('Forma'), '新しい (atarashii)', '静か (shizuka)'], rows: [[T('é'), '新しい (atarashii)', '静かだ (shizuka da)'], [T('não é'), '新しくない (atarashikunai)', '静かではない (shizuka de wa nai)'], [T('era'), '新しかった (atarashikatta)', '静かだった (shizuka datta)'], [T('não era'), '新しくなかった (atarashikunakatta)', '静かではなかった (shizuka de wa nakatta)'], [T('antes do nome'), '新しい本 (atarashii hon)', '静かな人 (shizuka na hito)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «não é grande», de {大きい} (ōkii)?'), options: [T('大きいない (ōkiinai)'), T('大きなくい (ōkinakui)'), T('大きくない (ōkikunai)')], answer: 2, explanation: T('O {い} (i) final vira {く} (ku) antes de {ない} (nai).') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {高い} (takai) «alto» no passado simples afirmativo («era alto»), em hiragana: ___'), answer: ['たかかった', '高かった'], hint: T('Tire o {い} (i) e ponha a terminação do passado.'), explanation: T('{い} (i) sai e entra {かった} (katta): {高かった} (takakatta).') },
    { kind: 'choose', prompt: T('Como se diz «pessoa calma»?'), options: [T('静かい人 (shizukai hito)'), T('人静かな (hito shizuka na)'), T('静かな人 (shizuka na hito)')], answer: 2, explanation: T('{静か} (shizuka) não termina em {い} (i), por isso pede {な} (na) antes do nome.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: '小さい (chiisai)', b: T('é pequeno') }, { a: '小さくない (chiisakunai)', b: T('não é pequeno') }, { a: '小さかった (chiisakatta)', b: T('era pequeno') }, { a: '小さくなかった (chiisakunakatta)', b: T('não era pequeno') }], answer: [0, 1, 2, 3], explanation: T('{くない} (kunai) nega, {かった} (katta) leva ao passado, e {くなかった} (kunakatta) faz as duas coisas.') },
  ],
};
