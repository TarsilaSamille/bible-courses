import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Dizer como: o advérbio'),
  subtitle: T('dengan cepat, perlahan-lahan, sering'),
  section: T('A frase'),
  bibleRef: ['PRO.3.5', 'MAT.28.20'],
  body: C(`O adjetivo já serve de advérbio, sem terminação: {dia berjalan cepat} «ele anda rápido».

## Três maneiras de deixar claro

A mais comum é {dengan} + adjetivo ou nome: {dengan cepat} «com rapidez, rapidamente», {dengan segenap hati} «de todo o coração». A segunda é {secara}, em textos formais: {secara rohani} «espiritualmente». A terceira é repetir: {perlahan-lahan} «devagarinho», {baik-baik} «direitinho».

## Com que frequência

{selalu} «sempre», {sering} «muitas vezes», {kadang-kadang} «às vezes», {jarang} «raramente», {tidak pernah} «nunca». Esses vêm antes do verbo: {dia selalu berdoa} «ele sempre ora».

## Onde fica

O advérbio de modo vai depois do verbo e do objeto. O de frequência, antes. E {hanya} «só» fica logo antes daquilo que limita: {hanya Allah} «só Deus».`),
  vocab: [
    V('cepat', 'cepat', 'rápido'),
    V('dengan cepat', 'cepat', 'rapidamente'),
    V('perlahan-lahan', 'perlahan', 'devagar'),
    V('selalu', 'selalu', 'sempre'),
    V('sering', 'sering', 'muitas vezes'),
    V('kadang-kadang', 'kadang', 'às vezes'),
    V('jarang', 'jarang', 'raramente'),
    V('pernah', 'pernah', 'já alguma vez'),
    V('hanya', 'hanya', 'só'),
    V('segenap', 'segenap', 'todo, inteiro'),
  ],
  rules: [
    { n: '1', text: T('Modo: {dengan} + adjetivo, depois do verbo.') },
    { n: '2', text: T('Frequência: antes do verbo. Na Bíblia, {senantiasa} «sempre» também pode vir depois.') },
    { n: '3', text: T('«Nunca» é {tidak pernah}.') },
  ],
  notes: [
    { label: T('Cepatnya não é «rapidamente»'), text: T('{cepatnya} é «a rapidez dele» ou «que rápido!». E {secepatnya} é «o mais rápido possível».') },
  ],
  examples: [
    { text: 'Percayalah kepada Tuhan dengan segenap hatimu', gloss: T('Confia no Senhor de todo o teu coração.') },
    { text: 'Aku menyertai kamu senantiasa', gloss: T('Estou sempre convosco.') },
    { text: 'Dia tidak pernah datang.', gloss: T('Ele nunca veio.') },
  ],
  tables: [
    { caption: T('Com que frequência'), head: [T('Palavra'), T('Sentido')], rows: [['selalu', T('sempre')], ['sering', T('muitas vezes')], ['kadang-kadang', T('às vezes')], ['jarang', T('raramente')], ['tidak pernah', T('nunca')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Rapidamente» se diz:'), options: [T('cepatnya'), T('dengan cepat'), T('tercepat')], answer: 1, explanation: T('{dengan} + adjetivo faz o advérbio. {tercepat} é «o mais rápido».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dia ___ berdoa» («ele sempre ora»).'), answer: 'selalu', hint: T('Frequência máxima.'), explanation: T('Advérbio de frequência vem antes do verbo.') },
    { kind: 'choose', prompt: T('Qual frase diz «ele nunca bebe»?'), options: [T('Dia pernah minum'), T('Dia tidak pernah minum'), T('Dia belum minum')], answer: 1, explanation: T('{pernah} é «alguma vez»; com {tidak} vira «nunca». {belum} seria «ainda não».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'hanya', b: T('só') }, { a: 'jarang', b: T('raramente') }, { a: 'perlahan-lahan', b: T('devagar') }, { a: 'cepat', b: T('rápido') }], answer: [0, 1, 2, 3], explanation: T('{jarang} é o contrário de {sering}; {cepat}, de {perlahan-lahan}.') },
  ],
};
