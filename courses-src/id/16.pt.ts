import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Nomes com ke-…-an, pe- e -an'),
  subtitle: T('kebenaran, pekerja, makanan'),
  section: T('Prefixos e sufixos'),
  bibleRef: ['JHN.8.32', 'JHN.11.25'],
  body: C(`Quatro moldes fazem nomes a partir de verbos e adjetivos. Quem os reconhece adivinha metade do vocabulário da Bíblia.

## ke-…-an: a ideia

{benar} «verdadeiro» dá {kebenaran} «verdade». {bangkit} «levantar-se» dá {kebangkitan} «ressurreição». {raja} «rei» dá {kerajaan} «reino». {baik} dá {kebaikan} «bondade».

## pe-: quem faz

{kerja} dá {pekerja} «trabalhador». Quando o verbo usa {meN-}, a nasal aparece também aqui: {menulis}, {penulis} «escritor»; {membaca}, {pembaca} «leitor».

## peN-…-an e per-…-an: a ação

{mengampuni} «perdoar» dá {pengampunan} «perdão». {berjanji} «prometer» dá {perjanjian} «promessa, aliança», como em {Perjanjian Baru} «Novo Testamento».

## -an: a coisa

{makan} dá {makanan} «comida», {minum} dá {minuman} «bebida», {tulis} dá {tulisan} «texto escrito».`),
  vocab: [
    V('kebenaran', 'benar', 'verdade, justiça'),
    V('kebangkitan', 'bangkit', 'ressurreição'),
    V('kebaikan', 'baik', 'bondade, bem'),
    V('pekerja', 'kerja', 'trabalhador'),
    V('penulis', 'tulis', 'escritor'),
    V('pengampunan', 'ampun', 'perdão'),
    V('perjanjian', 'janji', 'aliança, testamento'),
    V('minuman', 'minum', 'bebida'),
    V('tulisan', 'tulis', 'escrito'),
    V('raja', 'raja', 'rei'),
  ],
  rules: [
    { n: '1', text: T('{ke-…-an}: ideia ou qualidade.') },
    { n: '2', text: T('{pe-} ou {peN-}: quem faz.') },
    { n: '3', text: T('{-an}: a coisa que resulta.') },
  ],
  notes: [
    { label: T('Nem tudo que começa com ke-'), text: T('O {ke-} de {kedua} «segundo» faz ordinais, e {ke} separado é «para». São três coisas diferentes.') },
  ],
  examples: [
    { text: 'dan kebenaran itu akan memerdekakan kamu', gloss: T('E a verdade vos libertará.') },
    { text: 'Akulah kebangkitan dan hidup', gloss: T('Eu sou a ressurreição e a vida.') },
    { text: 'Lukas adalah penulis.', gloss: T('Lucas é escritor.') },
  ],
  tables: [
    { caption: T('Da raiz ao nome'), head: [T('Molde'), T('Raiz'), T('Nome')], rows: [['ke-…-an', 'benar', T('kebenaran (verdade)')], ['peN-', 'tulis', T('penulis (escritor)')], ['per-…-an', 'janji', T('perjanjian (aliança)')], ['-an', 'makan', T('makanan (comida)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{baca} é «ler». «Leitor» é:'), options: [T('bacaan'), T('pembaca'), T('kebacaan')], answer: 1, explanation: T('{peN-} forma quem faz, com a mesma nasal de {membaca}. {bacaan} é o que se lê.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme «verdade» a partir de {benar}: ___'), answer: 'kebenaran', hint: T('Use ke-…-an.'), explanation: T('{ke-…-an} transforma o adjetivo em ideia.') },
    { kind: 'choose', prompt: T('{minuman} é:'), options: [T('quem bebe'), T('bebida'), T('o ato de beber')], answer: 1, explanation: T('{-an} dá a coisa. Quem bebe seria {peminum}.') },
    { kind: 'match', prompt: T('Ligue o nome à raiz.'), pairs: [{ a: 'kebangkitan', b: 'bangkit' }, { a: 'pengampunan', b: 'ampun' }, { a: 'pekerja', b: 'kerja' }, { a: 'tulisan', b: 'tulis' }], answer: [0, 1, 2, 3], explanation: T('Tire o começo e o fim, e sobra a palavra do dicionário.') },
  ],
};
