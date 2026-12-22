import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Lectura: las bienaventuranzas'),
  subtitle: T('Berbahagialah orang yang…'),
  section: T('Lecturas'),
  bibleRef: ['MAT.5.3-10'],
  body: C(`Ocho versículos que empiezan igual: {Berbahagialah orang yang …}. En seis de ellos (5:4-9) sigue {karena mereka akan …}; el primero y el último terminan con {karena merekalah yang empunya Kerajaan Sorga} «porque de ellos es el reino de los cielos».

## La primera mitad

{berbahagialah} viene de {bahagia} «feliz», con {ber-} y {-lah}, y abre la frase para destacar: «dichosos son». {orang yang} es «los que»: sin plural marcado, porque basta el contexto.

## La segunda mitad

{karena} «porque» y luego {mereka akan} «ellos van a». En tres de ellas el verbo es pasivo: {dihibur} «ser consolados», {dipuaskan} «ser saciados», {disebut} «ser llamados». Quien actúa es Dios, y el texto lo deja sin decir, como hace el griego.

## Expresiones

{lemah lembut} «manso»: dos palabras parecidas que juntas forman una idea. {murah hati} «misericordioso» es, literalmente, «de corazón generoso»; {suci hati} es «de corazón puro».`),
  vocab: [
    V('bahagia', 'bahagia', 'feliz'),
    V('berdukacita', 'dukacita', 'estar de duelo'),
    V('lemah lembut', 'lembut', 'manso'),
    V('haus', 'haus', 'con sed'),
    V('murah hati', 'murah', 'misericordioso'),
    V('suci', 'suci', 'puro, santo'),
    V('damai', 'damai', 'paz'),
    V('disebut', 'sebut', 'ser llamado'),
    V('memiliki', 'milik', 'poseer'),
    V('beroleh', 'oleh', 'obtener'),
  ],
  rules: [
    { n: '1', text: T('{orang yang} + verbo o adjetivo = «los que, quien».') },
    { n: '2', text: T('Pasiva sin {oleh}: el autor se sobrentiende.') },
    { n: '3', text: T('{akan} antes del verbo mantiene la promesa en el futuro.') },
  ],
  notes: [
    { label: T('Hati en expresiones'), text: T('{hati} «corazón» entra en muchas: {rendah hati} «humilde», {sakit hati} «dolido», {hati-hati} «¡cuidado!».') },
  ],
  examples: [
    { text: 'Berbahagialah orang yang berdukacita, karena mereka akan dihibur.', gloss: T('Dichosos los que lloran, porque serán consolados.') },
    { text: 'Berbahagialah orang yang lemah lembut', gloss: T('Dichosos los mansos') },
    { text: 'karena mereka akan melihat Allah', gloss: T('Porque verán a Dios.') },
  ],
  tables: [
    { caption: T('Las promesas'), head: [T('Quién'), T('Promesa'), T('Voz')], rows: [['yang berdukacita', 'akan dihibur', T('pasiva')], ['yang lemah lembut', 'akan memiliki bumi', T('activa')], ['yang lapar dan haus', 'akan dipuaskan', T('pasiva')], ['yang suci hatinya', 'akan melihat Allah', T('activa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {mereka akan dihibur}, ¿quién consuela?'), options: [T('ellos mismos'), T('Dios, sin ser nombrado'), T('los discípulos')], answer: 1, explanation: T('La pasiva sin {oleh} esconde al autor, y en la Biblia eso suele señalar a Dios.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Berbahagialah ___ yang membawa damai».'), answer: 'orang', hint: T('«Persona».'), explanation: T('{orang yang} es «los que», el molde de todas las bienaventuranzas.') },
    { kind: 'choose', prompt: T('{murah hati} es:'), options: [T('triste'), T('misericordioso'), T('barato')], answer: 1, explanation: T('{murah} solo puede ser «barato», pero con {hati} es «generoso de corazón».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'lapar', b: T('con hambre') }, { a: 'haus', b: T('con sed') }, { a: 'damai', b: T('paz') }, { a: 'suci', b: T('puro') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro están en Mateo 5:6-9.') },
  ],
};
