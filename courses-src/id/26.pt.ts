import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Leitura: Gênesis 1:1-5'),
  subtitle: T('Jadilah terang'),
  section: T('Leituras'),
  bibleRef: ['GEN.1.1-5'],
  body: C(`O começo da Bíblia usa quase tudo o que o curso já mostrou.

## Versículo 1

{menciptakan} «criar» vem de {cipta}, com {meN-} e {-kan}. {langit dan bumi} é «céu e terra».

## Versículo 2

{belum berbentuk} é «ainda sem forma»: {belum}, porque a forma viria. {kosong} é «vazia». {Roh Allah} é «o Espírito de Deus», com o dono depois.

## Versículo 3

{Berfirmanlah Allah}: verbo na frente com {-lah}, estilo de narrativa. {Jadilah terang} é «haja luz». E o resultado: {lalu terang itu jadi} «então a luz surgiu», com {itu} porque a luz já foi citada.

## Versículos 4 e 5

{dipisahkan-Nyalah} «ele separou»: passiva com {di-}, {-Nya} como autor e {-lah} de destaque. {menamai} «dar nome a» vem de {nama}, com {-i}. No fim, {hari pertama} «o primeiro dia».`),
  vocab: [
    V('berbentuk', 'bentuk', 'ter forma'),
    V('kosong', 'kosong', 'vazio'),
    V('gelap', 'gelap', 'escuro, trevas'),
    V('Roh', 'roh', 'Espírito'),
    V('air', 'air', 'água'),
    V('jadi', 'jadi', 'surgir, tornar-se'),
    V('dipisahkan', 'pisah', 'ser separado'),
    V('menamai', 'nama', 'dar nome a'),
    V('menutupi', 'tutup', 'cobrir'),
  ],
  rules: [
    { n: '1', text: T('{-Nya} depois de {di-} é o autor: «por ele».') },
    { n: '2', text: T('A narrativa bíblica muitas vezes põe o verbo na frente com {-lah}.') },
    { n: '3', text: T('{lalu} e {maka} encadeiam os fatos: «então».') },
  ],
  notes: [
    { label: T('Jadilah'), text: T('A mesma palavra {jadilah} é «haja», em Gênesis, e «faça-se», no Pai-Nosso.') },
  ],
  examples: [
    { text: 'Bumi belum berbentuk dan kosong', gloss: T('A terra ainda estava sem forma e vazia.') },
    { text: 'Lalu terang itu jadi.', gloss: T('E houve luz.') },
    { text: 'Dan Allah menamai terang itu siang', gloss: T('Deus chamou à luz dia.') },
  ],
  tables: [
    { caption: T('Verbos de Gênesis 1'), head: [T('Forma'), T('Raiz'), T('Partes')], rows: [['menciptakan', 'cipta', 'meN- + -kan'], ['menutupi', 'tutup', 'meN- + -i'], ['dipisahkan', 'pisah', 'di- + -kan'], ['menamai', 'nama', 'meN- + -i']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {belum} em {belum berbentuk}?'), options: [T('porque é proibição'), T('porque nega um nome'), T('porque a forma ainda viria')], answer: 2, explanation: T('{belum} é «ainda não», e espera que aconteça depois.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «___ terang» («haja luz»).'), answer: 'Jadilah', hint: T('«Surgir», em forma de ordem solene.'), explanation: T('É a ordem de {jadi} «surgir», com {-lah}.') },
    { kind: 'choose', prompt: T('Quem é o autor em {dipisahkan-Nya}?'), options: [T('a luz'), T('a escuridão'), T('Deus')], answer: 2, explanation: T('{-Nya} com maiúscula aponta para Deus como quem separou.') },
    { kind: 'match', prompt: T('Ligue os opostos do capítulo.'), pairs: [{ a: 'terang', b: 'gelap' }, { a: 'siang', b: 'malam' }, { a: 'langit', b: 'bumi' }, { a: 'petang', b: 'pagi' }], answer: [0, 1, 2, 3], explanation: T('O capítulo inteiro se constrói sobre pares.') },
  ],
};
