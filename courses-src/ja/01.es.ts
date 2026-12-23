import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Las tres escrituras'),
  subtitle: T('神 (kami), かみ (kami), イエス (Iesu)'),
  section: T('Escritura'),
  bibleRef: ['1JN.4.8', 'JHN.14.6'],
  body: C(`El japonés mezcla tres escrituras en la misma frase. Mira {イエスは神の子です} (Iesu wa Kami no ko desu) «Jesús es el Hijo de Dios».

## Quién hace qué

El {katakana} escribe nombres y palabras de fuera: {イエス} (Iesu) «Jesús». El {kanji} escribe ideas: {神} (kami) «Dios», {子} (ko) «hijo». El {hiragana}, de trazos curvos, escribe las palabritas de enlace y las terminaciones: {は} (wa), {の} (no), {です} (desu) «es».

## Sin espacios

Las palabras van pegadas. El cambio de una escritura a otra ayuda a ver dónde empieza cada palabra.

## Tiempos

Cada letra de {hiragana} o {katakana} suele valer un tiempo, todos de la misma duración. {ことば} (kotoba) «palabra» tiene tres: ko, to, ba.

## Los sonidos

Las vocales son cinco: a, i, u, e, o, como en español. La raya de arriba marca la vocal larga, que dura dos tiempos: {とお} (tō) «diez». La h es un soplo suave, como en «hello» del inglés. La r es un toque leve, como en «caro».

## El romaji

La escritura con nuestras letras se llama romaji. Aquí va entre paréntesis, al lado del japonés.`),
  vocab: [
    V('神', '神', 'kami, Dios'),
    V('子', '子', 'ko, hijo, niño'),
    V('人', '人', 'hito, persona'),
    V('言葉', '言葉', 'kotoba, palabra'),
    V('愛', '愛', 'ai, amor'),
    V('道', '道', 'michi, camino'),
    V('光', '光', 'hikari, luz'),
    V('命', '命', 'inochi, vida'),
  ],
  rules: [
    { n: '1', text: T('{hiragana}: palabritas de enlace y terminaciones.') },
    { n: '2', text: T('{katakana}: nombres y palabras de fuera.') },
    { n: '3', text: T('{kanji}: el núcleo de sentido de muchas palabras.') },
  ],
  notes: [
    { label: T('Una letra, dos sonidos'), text: T('{は} se lee ha dentro de las palabras. Cuando es la palabrita que marca de qué trata la frase, se lee wa: {神は} (Kami wa) «en cuanto a Dios».') },
  ],
  examples: [
    { text: '神は愛である', translit: 'Kami wa ai de aru.', gloss: T('Dios es amor.') },
    { text: 'わたしは道であり', translit: 'Watashi wa michi de ari.', gloss: T('Yo soy el camino.') },
    { text: 'イエスは神の子です。', translit: 'Iesu wa Kami no ko desu.', gloss: T('Jesús es el Hijo de Dios.') },
  ],
  tables: [
    { caption: T('Las tres escrituras'), head: [T('Escritura'), T('Ejemplo'), T('Uso principal')], rows: [['hiragana', 'の (no), です (desu)', T('enlaces y terminaciones')], ['katakana', 'イエス (Iesu)', T('nombres y palabras de fuera')], ['kanji', '神 (kami), 子 (ko)', T('núcleo de sentido')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {イエスは神の子です} (Iesu wa Kami no ko desu), ¿qué está en {katakana}?'), options: [T('神 (kami)'), T('イエス (Iesu)'), T('です (desu)')], answer: 1, explanation: T('{イエス} (Iesu) es un nombre venido de fuera, por eso va en {katakana}.') },
  exercises: [
    { kind: 'fill', prompt: T('Copia el kanji de «Dios», que se lee kami: ___'), answer: ['神', 'かみ'], hint: T('Un solo kanji, la primera palabra del vocabulario.'), explanation: T('{神} (kami) es el kanji de «Dios» en las Biblias japonesas.') },
    { kind: 'choose', prompt: T('¿Cuántos tiempos tiene {ことば} (kotoba)?'), options: [T('2'), T('3'), T('6')], answer: 1, explanation: T('Son tres letras de {hiragana}: ko, to, ba.') },
    { kind: 'match', prompt: T('Une el kanji con su sentido.'), pairs: [{ a: '神 (kami)', b: T('Dios') }, { a: '道 (michi)', b: T('camino') }, { a: '光 (hikari)', b: T('luz') }, { a: '命 (inochi)', b: T('vida') }], answer: [0, 1, 2, 3], explanation: T('Son cuatro palabras centrales del Evangelio de Juan.') },
  ],
};
