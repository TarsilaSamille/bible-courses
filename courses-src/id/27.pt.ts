import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Leitura: Salmo 23'),
  subtitle: T('Tuhan adalah gembalaku'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`O salmo é curto e cheio de {-ku}: {gembalaku} «meu pastor», {jiwaku} «minha alma», {kepalaku} «minha cabeça».

## O que Deus faz

Os verbos têm {meN-} ou outra forma ativa, com {Ia} como sujeito: {Ia membaringkan aku} «ele me faz deitar», {Ia membimbing aku} «ele me guia», {Ia menyegarkan jiwaku} «ele renova a minha alma». Dois deles têm {-kan}, que aqui causa um estado: {baring} «deitar», {segar} «fresco».

## De «ele» para «tu»

No versículo 4 o salmista deixa de falar sobre Deus e passa a falar com ele: {Engkau besertaku} «tu estás comigo». {gada-Mu} e {tongkat-Mu} são «a tua vara» e «o teu cajado».

## takkan

{takkan} é a forma curta de {tidak akan}: {takkan kekurangan aku} «nada me faltará». {kekurangan} vem de {kurang} «faltar, menos».`),
  vocab: [
    V('gembalaku', 'gembala', 'meu pastor'),
    V('jiwaku', 'jiwa', 'minha alma'),
    V('membaringkan', 'baring', 'fazer deitar'),
    V('membimbing', 'bimbing', 'guiar'),
    V('menyegarkan', 'segar', 'renovar, refrescar'),
    V('menuntun', 'tuntun', 'conduzir'),
    V('bahaya', 'bahaya', 'perigo'),
    V('tongkat', 'tongkat', 'cajado'),
    V('takkan', 'takkan', 'não vai'),
    V('minyak', 'minyak', 'óleo'),
  ],
  rules: [
    { n: '1', text: T('{-ku} se cola ao que é meu.') },
    { n: '2', text: T('{-kan} com estado: fazer ficar assim.') },
    { n: '3', text: T('{takkan} = {tidak akan}, em estilo literário.') },
  ],
  notes: [
    { label: T('Beserta'), text: T('{beserta} é «junto com», e {besertaku} é «comigo». Na fala de hoje se diz {bersama saya}.') },
  ],
  examples: [
    { text: 'Ia menyegarkan jiwaku.', gloss: T('Ele renova a minha alma.') },
    { text: 'aku tidak takut bahaya, sebab Engkau besertaku', gloss: T('Não temo o perigo, porque tu estás comigo.') },
    { text: 'aku akan diam dalam rumah Tuhan sepanjang masa', gloss: T('Habitarei na casa do Senhor para sempre.') },
  ],
  tables: [
    { caption: T('Verbos do salmo'), head: [T('Forma'), T('Raiz'), T('Sentido')], rows: [['membaringkan', 'baring', T('fazer deitar')], ['membimbing', 'bimbing', T('guiar')], ['menyegarkan', 'segar', T('renovar')], ['menuntun', 'tuntun', T('conduzir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a raiz de {menuntun}?'), options: [T('tuntun'), T('nuntun'), T('untun')], answer: 0, explanation: T('O t cai depois de {meN-}, então a raiz começa com t.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «minha alma», a partir de {jiwa}: «Ia menyegarkan ___» («ele renova a minha alma»).'), answer: 'jiwaku', hint: T('O dono se cola no fim da palavra.'), explanation: T('{-ku} se junta à palavra: {jiwaku}.') },
    { kind: 'choose', prompt: T('O que muda no versículo 4?'), options: [T('o salmista passa a falar com Deus'), T('Deus passa a falar'), T('o salmista fala com o inimigo')], answer: 0, explanation: T('{Ia} «ele» dá lugar a {Engkau} «tu».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'jiwaku', b: T('minha alma') }, { a: 'kepalaku', b: T('minha cabeça') }, { a: 'tongkat-Mu', b: T('teu cajado') }, { a: 'nama-Nya', b: T('o nome dele') }], answer: [0, 1, 2, 3], explanation: T('O fim da palavra diz de quem é.') },
  ],
};
