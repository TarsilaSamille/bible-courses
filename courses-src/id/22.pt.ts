import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Preposições'),
  subtitle: T('di, ke, dari, pada, kepada, untuk, dengan'),
  section: T('A frase'),
  bibleRef: ['PSA.23.2', 'MAT.28.19', 'JHN.14.6'],
  body: C(`Três preposições cuidam do lugar: {di} «em», {ke} «para», {dari} «de, vindo de». {di rumah} «em casa», {ke rumah} «para casa», {dari rumah} «de casa».

## Com pessoas e com tempo

Para pessoas, {ke} vira {kepada}: {kepada Allah} «a Deus». Para tempo e ideias, usa-se {pada}: {pada hari ini} «neste dia».

## Para, com, por

{untuk} «para (finalidade)», {bagi} «para, em favor de», {dengan} «com», {tanpa} «sem», {oleh} «por», {tentang} «sobre (assunto)».

## Dentro, em cima, entre

Junta-se {di}, {ke} ou {dari} a uma palavra de posição: {di dalam} «dentro de», {di atas} «em cima de», {di bawah} «debaixo de», {di antara} «entre», {di depan} «na frente de». {ke dalam} é «para dentro», {dari atas} é «de cima».

Todas se escrevem separadas do nome.`),
  vocab: [
    V('ke', 'ke', 'para (lugar)'),
    V('dari', 'dari', 'de, vindo de'),
    V('kepada', 'kepada', 'a, para (pessoa)'),
    V('untuk', 'untuk', 'para (finalidade)'),
    V('bagi', 'bagi', 'para, em favor de'),
    V('tanpa', 'tanpa', 'sem'),
    V('tentang', 'tentang', 'sobre (assunto)'),
    V('dalam', 'dalam', 'dentro, em'),
    V('atas', 'atas', 'cima'),
    V('antara', 'antara', 'entre'),
    V('bawah', 'bawah', 'baixo'),
  ],
  rules: [
    { n: '1', text: T('Lugar: {di} parado, {ke} indo, {dari} vindo.') },
    { n: '2', text: T('Pessoa: {kepada}, não {ke}.') },
    { n: '3', text: T('Preposição se escreve separada; prefixo {di-} se escreve junto.') },
  ],
  notes: [
    { label: T('Daripada'), text: T('{daripada} junta {dari} e {pada} e hoje serve para comparar: «do que». Para origem, use {dari}.') },
  ],
  examples: [
    { text: 'Ia membimbing aku ke air yang tenang', gloss: T('Guia-me a águas tranquilas.') },
    { text: 'baptislah mereka dalam nama Bapa dan Anak dan Roh Kudus', gloss: T('Batizai-os em nome do Pai, do Filho e do Espírito Santo.') },
    { text: 'Buku itu di atas meja.', gloss: T('O livro está em cima da mesa.') },
  ],
  tables: [
    { caption: T('Lugar em três direções'), head: [T('Posição'), T('Onde'), T('Para onde'), T('De onde')], rows: [[T('casa'), 'di rumah', 'ke rumah', 'dari rumah'], [T('dentro'), 'di dalam', 'ke dalam', 'dari dalam'], [T('cima'), 'di atas', 'ke atas', 'dari atas']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Orar a Deus» é:'), options: [T('berdoa ke Allah'), T('berdoa kepada Allah'), T('berdoa di Allah')], answer: 1, explanation: T('Deus é pessoa, e com pessoas {ke} vira {kepada}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Yesus pergi ___ Yerusalem» («Jesus foi para Jerusalém»).'), answer: 'ke', hint: T('Lugar, em movimento.'), explanation: T('{ke} marca o destino quando é um lugar.') },
    { kind: 'choose', prompt: T('Qual está escrito certo?'), options: [T('dirumah'), T('di rumah'), T('di-rumah')], answer: 1, explanation: T('{di} de lugar fica separado. Só o prefixo da passiva se junta.') },
    { kind: 'match', prompt: T('Ligue a preposição ao sentido.'), pairs: [{ a: 'tanpa', b: T('sem') }, { a: 'tentang', b: T('sobre (assunto)') }, { a: 'di antara', b: T('entre') }, { a: 'di bawah', b: T('debaixo de') }], answer: [0, 1, 2, 3], explanation: T('As duas últimas são {di} mais uma palavra de posição.') },
  ],
};
