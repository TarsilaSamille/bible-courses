import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Las primeras partículas'),
  subtitle: T('은/는, 이/가, 을/를'),
  section: T('Las partículas'),
  bibleRef: ['JHN.3.16', 'JHN.8.12'],
  body: C(`En coreano, una sílaba pegada al final del nombre muestra su papel en la frase. Esa sílaba se llama partícula.

## Tres papeles

{은/는} (eun/neun) marca el tema, aquello de lo que se habla. {이/가} (i/ga) marca el sujeto, quien actúa o lo que existe. {을/를} (eul/reul) marca el objeto, lo que recibe la acción.

## Por qué dos formas

La elección depende solo del sonido final del nombre. Tras consonante: {은}, {이}, {을}. Tras vocal: {는}, {가}, {를}. Así, {물이 있어요} (muri isseoyo) «hay agua», pero {나무가 있어요} (namuga isseoyo) «hay un árbol». El sentido de la partícula es el mismo.

## Todo junto

La partícula se escribe pegada al nombre. {저는 책을 읽어요} (jeoneun chaegeul ilgeoyo) «yo leo un libro» tiene dos: {저는} es el tema y {책을} es el objeto.

## Sin artículo y sin género

El coreano no tiene «el» ni «un», y los nombres no son masculinos ni femeninos. {책} (chaek) puede ser «un libro», «el libro» o incluso «libros». El contexto decide.`),
  vocab: [
    V('물', '물', 'agua'),
    V('사람', '사람', 'persona'),
    V('하나님', '하나님', 'Dios'),
    V('저', '저', 'yo (humilde)'),
    V('있어요', '있다', 'hay, existe'),
    V('읽어요', '읽다', 'lee'),
    V('좋아요', '좋다', 'es bueno'),
    V('집', '집', 'casa'),
    V('말씀', '말씀', 'palabra (respetuoso)'),
    V('사랑', '사랑', 'amor'),
  ],
  rules: [
    { n: '1', text: T('Tras consonante: {은}, {이}, {을}.') },
    { n: '2', text: T('Tras vocal: {는}, {가}, {를}.') },
    { n: '3', text: T('La partícula va después del nombre, sin espacio.') },
  ],
  notes: [
    { label: T('¿Tema o sujeto?'), text: T('En la traducción, {은/는} e {이/가} pueden dar la misma frase. Por ahora, lee {은/는} como «en cuanto a…» e {이/가} como quien actúa o lo que hay.') },
  ],
  examples: [
    { text: '물이 좋아요.', translit: 'muri joayo.', gloss: T('El agua es buena.') },
    { text: '하나님이 세상을 이처럼 사랑하사', translit: 'hananimi sesangeul icheoreom saranghasa', gloss: T('Dios amó tanto al mundo.') },
    { text: '나는 세상의 빛이니', translit: 'naneun sesangui bichini', gloss: T('Yo soy la luz del mundo.') },
  ],
  tables: [
    { caption: T('Las tres partículas'), head: [T('Papel'), T('Tras consonante'), T('Tras vocal')], rows: [[T('tema'), '책은 (chaegeun)', '나무는 (namuneun)'], [T('sujeto'), '책이 (chaegi)', '나무가 (namuga)'], [T('objeto'), '책을 (chaegeul)', '나무를 (namureul)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la forma de sujeto de {친구} (chingu) «amigo»?'), options: [T('친구가'), T('친구이'), T('친구를')], answer: 0, explanation: T('{친구} (chingu) termina en vocal, por eso recibe {가}. {를} marcaría el objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «persona» con la partícula de sujeto: ___ 있어요 («hay una persona»).'), answer: '사람이', hint: T('El nombre {사람} (saram) termina en consonante.'), explanation: T('Tras consonante, la partícula de sujeto es {이}: {사람이} (sarami).') },
    { kind: 'choose', prompt: T('En {저는 책을 읽어요} (jeoneun chaegeul ilgeoyo), ¿qué papel tiene {책을}?'), options: [T('objeto'), T('tema'), T('sujeto')], answer: 0, explanation: T('{을} marca lo que recibe la acción: el libro es leído.') },
    { kind: 'match', prompt: T('Une el nombre con su forma de objeto.'), pairs: [{ a: '물', b: '물을' }, { a: '바다', b: '바다를' }, { a: '집', b: '집을' }, { a: '나라', b: '나라를' }], answer: [0, 1, 2, 3], explanation: T('{물} (mul) y {집} (jip) terminan en consonante y llevan {을}; {바다} (bada) y {나라} (nara) terminan en vocal y llevan {를}.') },
  ],
};
