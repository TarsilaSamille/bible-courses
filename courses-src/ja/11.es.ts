import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Los dos tipos de adjetivo'),
  subtitle: T('新しい (atarashii), 静かな (shizuka na)'),
  section: T('Adjetivos y grados'),
  bibleRef: ['JHN.10.11', 'JHN.13.34', 'GEN.1.31'],
  body: C(`El japonés tiene dos tipos de adjetivo. Los dos van antes del nombre y no tienen género ni plural.

## Los que terminan en {い} (i)

{新しい} (atarashii) «nuevo», {大きい} (ōkii) «grande». Van directamente antes del nombre: {新しい本} (atarashii hon) «libro nuevo». Solos ya hacen la frase: {本は新しい} (hon wa atarashii) «el libro es nuevo».

## Cambian como los verbos

La {い} final cae y entra otra terminación. Negativa: {新しくない} (atarashikunai) «no es nuevo». Pasado: {新しかった} (atarashikatta) «era nuevo». Pasado negativo: {新しくなかった} (atarashikunakatta).

## El caso de «bueno»

{良い} (yoi) «bueno» se dice {いい} (ii) en la conversación. Las otras formas salen de {良い}: {良くない} (yokunai), {良かった} (yokatta).

## Los que piden {な} (na)

{静か} (shizuka) «tranquilo» necesita {な} antes del nombre: {静かな人} (shizuka na hito) «persona tranquila». Al final de la frase se apoya en el verbo «ser»: {海は静かです} (umi wa shizuka desu) «el mar está tranquilo». La negativa es {静かではない} (shizuka de wa nai).`),
  vocab: [
    V('新しい', '新しい', 'atarashii, nuevo'),
    V('大きい', '大きい', 'ōkii, grande'),
    V('小さい', '小さい', 'chiisai, pequeño'),
    V('良い', '良い', 'yoi, bueno'),
    V('高い', '高い', 'takai, alto'),
    V('軽い', '軽い', 'karui, ligero'),
    V('静か', '静か', 'shizuka, tranquilo, silencioso'),
    V('忠実', '忠実', 'chūjitsu, fiel'),
    V('柔和', '柔和', 'nyūwa, manso'),
  ],
  rules: [
    { n: '1', text: T('En {い} (i): negativa {くない} (kunai), pasado {かった} (katta).') },
    { n: '2', text: T('Del otro tipo: {な} (na) antes del nombre, {です} (desu) al final.') },
    { n: '3', text: T('«Bueno» en pasado: {良かった} (yokatta).') },
  ],
  notes: [
    { label: T('Para ser cortés'), text: T('Añade {です} (desu) al adjetivo en {い} (i): {新しいです} (atarashii desu), {新しかったです} (atarashikatta desu). El pasado queda en el adjetivo, no en {です}.') },
  ],
  examples: [
    { text: 'わたしはよい羊飼である', translit: 'Watashi wa yoi hitsujikai de aru.', gloss: T('Yo soy el buen pastor.') },
    { text: 'わたしは、新しいいましめをあなたがたに与える', translit: 'Watashi wa, atarashii imashime o anatagata ni ataeru.', gloss: T('Yo os doy un mandamiento nuevo.') },
    { text: 'それは、はなはだ良かった', translit: 'Sore wa, hanahada yokatta.', gloss: T('Aquello era muy bueno.') },
  ],
  tables: [
    { caption: T('Las cuatro formas'), head: [T('Forma'), '新しい (atarashii)', '静か (shizuka)'], rows: [[T('es'), '新しい (atarashii)', '静かだ (shizuka da)'], [T('no es'), '新しくない (atarashikunai)', '静かではない (shizuka de wa nai)'], [T('era'), '新しかった (atarashikatta)', '静かだった (shizuka datta)'], [T('no era'), '新しくなかった (atarashikunakatta)', '静かではなかった (shizuka de wa nakatta)'], [T('antes del nombre'), '新しい本 (atarashii hon)', '静かな人 (shizuka na hito)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «no es grande», de {大きい} (ōkii)?'), options: [T('大きいない (ōkiinai)'), T('大きなくい (ōkinakui)'), T('大きくない (ōkikunai)')], answer: 2, explanation: T('La {い} (i) final pasa a {く} (ku) antes de {ない} (nai).') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {高い} (takai) «alto» en el pasado simple afirmativo («era alto»), en hiragana: ___'), answer: ['たかかった', '高かった'], hint: T('Quita la {い} (i) y pon la terminación del pasado.'), explanation: T('{い} (i) sale y entra {かった} (katta): {高かった} (takakatta).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «persona tranquila»?'), options: [T('静かい人 (shizukai hito)'), T('人静かな (hito shizuka na)'), T('静かな人 (shizuka na hito)')], answer: 2, explanation: T('{静か} (shizuka) no termina en {い} (i), por eso pide {な} (na) antes del nombre.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: '小さい (chiisai)', b: T('es pequeño') }, { a: '小さくない (chiisakunai)', b: T('no es pequeño') }, { a: '小さかった (chiisakatta)', b: T('era pequeño') }, { a: '小さくなかった (chiisakunakatta)', b: T('no era pequeño') }], answer: [0, 1, 2, 3], explanation: T('{くない} (kunai) niega, {かった} (katta) lleva al pasado, y {くなかった} (kunakatta) hace las dos cosas.') },
  ],
};
