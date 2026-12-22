import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Leitura: as bem-aventuranças'),
  subtitle: T('Berbahagialah orang yang…'),
  section: T('Leituras'),
  bibleRef: ['MAT.5.3-10'],
  body: C(`Oito versículos que começam igual: {Berbahagialah orang yang …}. Em seis deles (5:4-9) segue {karena mereka akan …}; o primeiro e o último terminam com {karena merekalah yang empunya Kerajaan Sorga} «porque deles é o Reino dos céus».

## A primeira metade

{berbahagialah} vem de {bahagia} «feliz», com {ber-} e {-lah}, e abre a frase para dar destaque: «felizes são». {orang yang} é «os que»: sem plural marcado, porque o contexto basta.

## A segunda metade

{karena} «porque» e depois {mereka akan} «eles vão». Em três delas o verbo é passivo: {dihibur} «ser consolados», {dipuaskan} «ser saciados», {disebut} «ser chamados». Quem age é Deus, e o texto deixa isso no ar, como faz o grego.

## Expressões

{lemah lembut} «manso»: duas palavras parecidas que juntas formam uma ideia. {murah hati} «misericordioso» é, ao pé da letra, «de coração generoso»; {suci hati} é «de coração puro».`),
  vocab: [
    V('bahagia', 'bahagia', 'feliz'),
    V('berdukacita', 'dukacita', 'estar de luto, sofrer'),
    V('lemah lembut', 'lembut', 'manso'),
    V('haus', 'haus', 'com sede'),
    V('murah hati', 'murah', 'misericordioso'),
    V('suci', 'suci', 'puro, santo'),
    V('damai', 'damai', 'paz'),
    V('disebut', 'sebut', 'ser chamado'),
    V('memiliki', 'milik', 'possuir'),
    V('beroleh', 'oleh', 'obter'),
  ],
  rules: [
    { n: '1', text: T('{orang yang} + verbo ou adjetivo = «os que, quem».') },
    { n: '2', text: T('Passiva sem {oleh}: o autor fica subentendido.') },
    { n: '3', text: T('{akan} antes do verbo mantém a promessa no futuro.') },
  ],
  notes: [
    { label: T('Hati em expressões'), text: T('{hati} «coração» entra em muitas: {rendah hati} «humilde», {sakit hati} «magoado», {hati-hati} «cuidado!».') },
  ],
  examples: [
    { text: 'Berbahagialah orang yang berdukacita, karena mereka akan dihibur.', gloss: T('Felizes os que choram, porque serão consolados.') },
    { text: 'Berbahagialah orang yang lemah lembut', gloss: T('Felizes os mansos') },
    { text: 'karena mereka akan melihat Allah', gloss: T('Porque verão a Deus.') },
  ],
  tables: [
    { caption: T('As promessas'), head: [T('Quem'), T('Promessa'), T('Voz')], rows: [['yang berdukacita', 'akan dihibur', T('passiva')], ['yang lemah lembut', 'akan memiliki bumi', T('ativa')], ['yang lapar dan haus', 'akan dipuaskan', T('passiva')], ['yang suci hatinya', 'akan melihat Allah', T('ativa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {mereka akan dihibur}, quem consola?'), options: [T('eles mesmos'), T('Deus, sem ser citado'), T('os discípulos')], answer: 1, explanation: T('A passiva sem {oleh} esconde o autor, e na Bíblia isso costuma apontar para Deus.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Berbahagialah ___ yang membawa damai».'), answer: 'orang', hint: T('«Pessoa».'), explanation: T('{orang yang} é «os que», o molde de todas as bem-aventuranças.') },
    { kind: 'choose', prompt: T('{murah hati} é:'), options: [T('triste'), T('misericordioso'), T('barato')], answer: 1, explanation: T('{murah} sozinho pode ser «barato», mas com {hati} é «generoso de coração».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'lapar', b: T('com fome') }, { a: 'haus', b: T('com sede') }, { a: 'damai', b: T('paz') }, { a: 'suci', b: T('puro') }], answer: [0, 1, 2, 3], explanation: T('As quatro estão em Mateus 5:6-9.') },
  ],
};
