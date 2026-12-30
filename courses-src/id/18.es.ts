import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Haber, mucho y comparar'),
  subtitle: T('ada, banyak, lebih … daripada, paling'),
  section: T('La frase'),
  bibleRef: ['JHN.1.4', 'JHN.21.15', 'REV.21.4'],
  body: C(`{ada} es «haber, existir, estar»: {ada masalah} «hay un problema», {dia ada di rumah} «él está en casa». Lo contrario es {tidak ada} «no hay».

## ada y adalah

Parecen hermanas, pero hacen trabajos distintos. {ada} dice que algo existe o está en un lugar. {adalah} une dos nombres: «A es B». {adalah} se niega con {bukan}.

## Cantidad

{banyak} «mucho, muchos», {sedikit} «poco», {beberapa} «algunos», {semua} y {segala} «todo, todos». Todos van antes del nombre: {banyak orang}, {beberapa hari}.

## Más, menos, igual

{lebih besar daripada} «más grande que», {kurang besar} «menos grande, no lo bastante grande», {paling besar} «el más grande». Para la igualdad, {se-} se une al adjetivo: {sebesar rumah} «del tamaño de una casa». Para «muy», usa {sangat} antes o {sekali} después: {sangat baik}, {baik sekali}.`),
  vocab: [
    V('ada', 'ada', 'haber, existir, estar'),
    V('sedikit', 'sedikit', 'poco'),
    V('beberapa', 'beberapa', 'algunos'),
    V('segala', 'segala', 'todo, todos'),
    V('lebih', 'lebih', 'más'),
    V('daripada', 'daripada', 'que (comparación)'),
    V('kurang', 'kurang', 'menos'),
    V('sangat', 'sangat', 'muy (antes)'),
    V('sekali', 'sekali', 'muy (después)'),
    V('masalah', 'masalah', 'problema'),
  ],
  rules: [
    { n: '1', text: T('{ada} = existe o está; {adalah} = es, entre nombres.') },
    { n: '2', text: T('«No hay» se dice {tidak ada}.') },
    { n: '3', text: T('Comparar: {lebih} + adjetivo + {daripada}.') },
  ],
  notes: [
    { label: T('Dari pada en la Biblia'), text: T('La Terjemahan Baru escribe {dari pada} separado. La ortografía actual lo une: {daripada}.') },
  ],
  examples: [
    { text: 'Dalam Dia ada hidup', gloss: T('En él estaba la vida.') },
    { text: 'lebih dari pada mereka ini', gloss: T('más que estos') },
    { text: 'maut tidak akan ada lagi', gloss: T('Ya no habrá muerte.') },
  ],
  tables: [
    { caption: T('Comparar'), head: [T('Grado'), T('Forma'), T('Sentido')], rows: [[T('más'), 'lebih besar daripada', T('más grande que')], [T('igual'), 'sebesar', T('tan grande como')], [T('el más'), 'paling besar, terbesar', T('el más grande')], [T('muy'), 'sangat besar, besar sekali', T('muy grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«No hay pan» empieza con:'), options: [T('tidak ada'), T('bukan ada'), T('tidak adalah')], answer: 0, explanation: T('{ada} es verbo, y los verbos se niegan con {tidak}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Langit ___ besar daripada bumi» («el cielo es más grande que la tierra»).'), answer: 'lebih', hint: T('«Más».'), explanation: T('{lebih} va antes del adjetivo y {daripada} antes del segundo término.') },
    { kind: 'choose', prompt: T('¿Dónde está la intensidad en {baik sekali}?'), options: [T('en {sekali}, después del adjetivo'), T('en {baik}, antes'), T('no hay intensidad')], answer: 0, explanation: T('{sekali} va después; {sangat} hace lo mismo, pero va antes.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'banyak', b: T('muchos') }, { a: 'sedikit', b: T('poco') }, { a: 'beberapa', b: T('algunos') }, { a: 'semua', b: T('todos') }], answer: [0, 1, 2, 3], explanation: T('Todas van antes del nombre.') },
  ],
};
