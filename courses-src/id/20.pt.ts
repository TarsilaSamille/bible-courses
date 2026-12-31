import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Ordens, pedidos e proibições'),
  subtitle: T('datanglah, tolong, jangan, janganlah'),
  section: T('O verbo'),
  bibleRef: ['LUK.2.10', 'MAT.11.28', 'MAT.7.7', 'ROM.12.2'],
  body: C(`Para mandar, basta o verbo. Verbos com {meN-} perdem o prefixo quando têm objeto: {membaca} vira {baca buku ini!} «leia este livro!». Verbos com {ber-} ficam inteiros: {berdoalah!} «ore!».

## Pedir com educação

{tolong} «por favor» pede ajuda: {tolong buka pintu} «abra a porta, por favor». {silakan} convida: {silakan duduk} «sente-se, por favor». {mari} chama para fazer junto: {mari kita berdoa} «vamos orar».

## Proibir

{jangan} antes do verbo é «não faça»: {jangan takut} «não tenha medo». No tom solene, {-lah} se cola em {jangan}, não no verbo: {janganlah gelisah}.

## tidak ou jangan

{tidak} informa: {dia tidak takut} «ele não tem medo». {jangan} manda: {jangan takut!} «não tema!».

## Deve

{hendaklah} é «que se faça, deve», comum nas cartas do Novo Testamento.`),
  vocab: [
    V('jangan', 'jangan', 'não (proibição)'),
    V('takut', 'takut', 'ter medo'),
    V('tolong', 'tolong', 'por favor (ajuda)'),
    V('silakan', 'silakan', 'por favor (convite)'),
    V('mari', 'mari', 'vamos'),
    V('buka', 'buka', 'abrir'),
    V('hendaklah', 'hendak', 'deve, que se faça'),
    V('mintalah', 'minta', 'pedi!'),
    V('carilah', 'cari', 'buscai!'),
  ],
  rules: [
    { n: '1', text: T('Ordem: verbo simples, com ou sem {-lah}.') },
    { n: '2', text: T('Proibição: {jangan} + verbo; solene, {janganlah} + verbo.') },
    { n: '3', text: T('{tolong} pede ajuda; {silakan} oferece ou convida.') },
  ],
  notes: [
    { label: T('Marilah'), text: T('{marilah} é o {mari} da Bíblia: «vinde». Com {kita} depois, é «façamos».') },
  ],
  examples: [
    { text: 'Jangan takut', gloss: T('Não tenham medo.') },
    { text: 'Marilah kepada-Ku', gloss: T('Vinde a mim.') },
    { text: 'Janganlah kamu menjadi serupa dengan dunia ini', gloss: T('Não vos conformeis com este mundo.') },
    { text: 'Tolong buka pintu.', gloss: T('Abra a porta, por favor.') },
  ],
  tables: [
    { caption: T('Mandar, pedir, proibir'), head: [T('Função'), T('Palavra'), T('Exemplo')], rows: [[T('ordem'), '-lah', 'datanglah!'], [T('pedido'), 'tolong', 'tolong baca ini'], [T('convite'), 'silakan', 'silakan masuk'], [T('proibição'), 'jangan', 'jangan pergi!']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não tenha medo!» é:'), options: [T('Tidak takut!'), T('Bukan takut!'), T('Jangan takut!')], answer: 2, explanation: T('É uma proibição, e proibição pede {jangan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Deixe solene: «___ gelisah» («não vos aflijais»).'), answer: 'Janganlah', hint: T('A palavra que proíbe, com a partícula solene.'), explanation: T('{-lah} se cola à palavra que proíbe, não ao verbo.') },
    { kind: 'choose', prompt: T('Você oferece uma cadeira. Diz:'), options: [T('Tolong duduk'), T('Jangan duduk'), T('Silakan duduk')], answer: 2, explanation: T('{silakan} convida. {tolong} pareceria um pedido de favor.') },
    { kind: 'match', prompt: T('Ligue a ordem ao sentido.'), pairs: [{ a: 'Mintalah!', b: T('Pedi!') }, { a: 'Carilah!', b: T('Buscai!') }, { a: 'Pergilah!', b: T('Ide!') }, { a: 'Datanglah!', b: T('Vinde!') }], answer: [0, 1, 2, 3], explanation: T('As duas primeiras estão em Mateus 7:7.') },
  ],
};
