import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Describir y comparar'),
  subtitle: T('커요, 아주 좋아요, 더, 가장'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['GEN.1.31', 'JHN.21.15', '1CO.13.13'],
  body: C(`En coreano, el adjetivo se comporta como un verbo. {좋다} (jota) ya quiere decir «ser bueno»; no hace falta «ser».

## El adjetivo al final de la frase

Recibe las mismas terminaciones: {책이 좋아요} (chaegi joayo) «el libro es bueno», {책이 좋았어요} (chaegi joasseoyo) «el libro era bueno». Dos cambios comunes: {크다} (keuda) «ser grande» da {커요} (keoyo), y {아름답다} (areumdapda) «ser bello» da {아름다워요} (areumdawoyo).

## Más fuerza

{아주} (aju) y {정말} (jeongmal) van antes: {아주 좋아요} (aju joayo) «es muy bueno».

## De adjetivo a adverbio

{-게} (-ge) convierte el adjetivo en modo de hacer: {크게} (keuge) «fuerte, en voz alta», {쉽게} (swipge) «fácilmente». {크게 읽으세요} (keuge ilgeuseyo) es «lea en voz alta».

## Comparar

{더} (deo) es «más». El término de la comparación lleva {보다} (boda) y va antes: {산이 집보다 더 커요} (sani jipboda deo keoyo) «el monte es más grande que la casa». Con {보다}, {더} puede faltar. «El más» es {가장} (gajang) o {제일} (jeil): {가장 좋아요} (gajang joayo) «es el mejor».`),
  vocab: [
    V('크다', '크다', 'ser grande'),
    V('아름답다', '아름답다', 'ser bello'),
    V('쉽다', '쉽다', 'ser fácil'),
    V('어렵다', '어렵다', 'ser difícil'),
    V('아주', '아주', 'muy'),
    V('더', '더', 'más'),
    V('보다', '보다', 'que (partícula de comparación)'),
    V('가장', '가장', 'el más'),
    V('제일', '제일', 'el primero, el más'),
    V('심히', '심히', 'muy (literario)'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo ya contiene «ser» y recibe terminaciones de verbo.') },
    { n: '2', text: T('Adjetivo + {-게} = adverbio de modo.') },
    { n: '3', text: T('A {보다} {더} + adjetivo: «más… que A».') },
  ],
  notes: [
    { label: T('Dos palabras {보다} (boda)'), text: T('El verbo {보다} (boda) «ver» y la partícula {보다} (boda) «que» se escriben igual. La partícula va pegada a un nombre; el verbo aparece separado y con terminación, como en {봐요} (bwayo).') },
  ],
  examples: [
    { text: '보시기에 심히 좋았더라', translit: 'bosigie simhi joatdeora', gloss: T('A sus ojos, era muy bueno.') },
    { text: '네가 이 사람들보다 나를 더 사랑하느냐', translit: 'nega i saramdeulboda nareul deo saranghaneunya', gloss: T('¿Me amas más que estos?') },
    { text: '그 중에 제일은 사랑이라', translit: 'geu junge jeireun sarangira', gloss: T('El mayor de ellos es el amor.') },
    { text: '한국어가 아주 아름다워요.', translit: 'hangugeoga aju areumdawoyo.', gloss: T('El coreano es muy bello.') },
  ],
  tables: [
    { caption: T('Un adjetivo en uso'), head: [T('Forma'), T('Con {크다}'), T('Con {쉽다}')], rows: [[T('presente'), '커요 (keoyo)', '쉬워요 (swiwoyo)'], [T('pasado'), '컸어요 (keosseoyo)', '쉬웠어요 (swiwosseoyo)'], [T('formal'), '큽니다 (keumnida)', '쉽습니다 (swipseumnida)'], [T('adverbio'), '크게 (keuge)', '쉽게 (swipge)'], [T('más'), '더 커요 (deo keoyo)', '더 쉬워요 (deo swiwoyo)'], [T('el más'), '가장 커요 (gajang keoyo)', '가장 쉬워요 (gajang swiwoyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué es más grande en {바다가 강보다 더 커요} (badaga gangboda deo keoyo)?'), options: [T('el mar'), T('el río'), T('son iguales')], answer: 0, explanation: T('{보다} marca el término de la comparación, {강} (gang) «río». El mayor es {바다} (bada) «mar».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {아름답다} (areumdapda) en el presente de cada día: 하늘이 ___. («El cielo es bello.»)'), answer: '아름다워요', hint: T('La {ㅂ} (p) final de la raíz pasa a sonido de «u».'), explanation: T('Muchos adjetivos en {ㅂ} hacen {-워요} (-woyo): {아름다워요} (areumdawoyo), {쉬워요} (swiwoyo).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «el libro es bueno»?'), options: [T('책이 좋아요'), T('책이 좋게예요'), T('좋아요 책이에요')], answer: 0, explanation: T('{좋다} (jota) ya incluye el «ser»; basta poner la terminación.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '아주', b: T('muy') }, { a: '더', b: T('más') }, { a: '가장', b: T('el más') }, { a: '크게', b: T('en voz alta') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras van antes del adjetivo; {크게} (keuge) muestra el modo de hablar o leer.') },
  ],
};
