import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Haver, muito e comparar'),
  subtitle: T('ada, banyak, lebih … daripada, paling'),
  section: T('A frase'),
  bibleRef: ['JHN.1.4', 'JHN.21.15', 'REV.21.4'],
  body: C(`{ada} é «haver, existir, estar»: {ada masalah} «há um problema», {dia ada di rumah} «ele está em casa». O contrário é {tidak ada} «não há».

## ada e adalah

Parecem irmãs, mas fazem trabalhos diferentes. {ada} diz que algo existe ou está num lugar. {adalah} liga dois nomes: «A é B». {adalah} se nega com {bukan}.

## Quantidade

{banyak} «muito, muitos», {sedikit} «pouco», {beberapa} «alguns», {semua} e {segala} «todo, todos». Todos vêm antes do nome: {banyak orang}, {beberapa hari}.

## Mais, menos, igual

{lebih besar daripada} «maior que», {kurang besar} «menos grande, não grande o bastante», {paling besar} «o maior». Para igualdade, {se-} cola no adjetivo: {sebesar rumah} «do tamanho de uma casa». Com «muito» de intensidade, use {sangat} antes ou {sekali} depois: {sangat baik}, {baik sekali}.`),
  vocab: [
    V('ada', 'ada', 'haver, existir, estar'),
    V('sedikit', 'sedikit', 'pouco'),
    V('beberapa', 'beberapa', 'alguns'),
    V('segala', 'segala', 'todo, todos'),
    V('lebih', 'lebih', 'mais'),
    V('daripada', 'daripada', 'do que'),
    V('kurang', 'kurang', 'menos'),
    V('sangat', 'sangat', 'muito (antes)'),
    V('sekali', 'sekali', 'muito (depois)'),
    V('masalah', 'masalah', 'problema'),
  ],
  rules: [
    { n: '1', text: T('{ada} = existe ou está; {adalah} = é, entre nomes.') },
    { n: '2', text: T('«Não há» se diz {tidak ada}.') },
    { n: '3', text: T('Comparar: {lebih} + adjetivo + {daripada}.') },
  ],
  notes: [
    { label: T('Dari pada na Bíblia'), text: T('A Terjemahan Baru escreve {dari pada} separado. A ortografia atual junta: {daripada}.') },
  ],
  examples: [
    { text: 'Dalam Dia ada hidup', gloss: T('Nele estava a vida.') },
    { text: 'lebih dari pada mereka ini', gloss: T('Mais do que estes') },
    { text: 'maut tidak akan ada lagi', gloss: T('Não haverá mais morte.') },
  ],
  tables: [
    { caption: T('Comparar'), head: [T('Grau'), T('Forma'), T('Sentido')], rows: [[T('mais'), 'lebih besar daripada', T('maior que')], [T('igual'), 'sebesar', T('tão grande quanto')], [T('o mais'), 'paling besar, terbesar', T('o maior')], [T('muito'), 'sangat besar, besar sekali', T('muito grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não há pão» começa com:'), options: [T('tidak ada'), T('bukan ada'), T('tidak adalah')], answer: 0, explanation: T('{ada} é verbo, e verbo se nega com {tidak}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Langit ___ besar daripada bumi» («o céu é maior que a terra»).'), answer: 'lebih', hint: T('«Mais».'), explanation: T('{lebih} vem antes do adjetivo e {daripada} antes do segundo termo.') },
    { kind: 'choose', prompt: T('Onde está a intensidade em {baik sekali}?'), options: [T('em {sekali}, depois do adjetivo'), T('em {baik}, antes'), T('não há intensidade')], answer: 0, explanation: T('{sekali} vem depois; {sangat} faz o mesmo papel, mas vem antes.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'banyak', b: T('muitos') }, { a: 'sedikit', b: T('pouco') }, { a: 'beberapa', b: T('alguns') }, { a: 'semua', b: T('todos') }], answer: [0, 1, 2, 3], explanation: T('Todas ficam antes do nome.') },
  ],
};
