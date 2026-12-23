import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Descrever e comparar'),
  subtitle: T('커요, 아주 좋아요, 더, 가장'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['GEN.1.31', 'JHN.21.15', '1CO.13.13'],
  body: C(`Em coreano, o adjetivo se comporta como um verbo. {좋다} (jota) já quer dizer «ser bom»; não é preciso usar «ser».

## O adjetivo no fim da frase

Ele recebe as mesmas terminações: {책이 좋아요} (chaegi joayo) «o livro é bom», {책이 좋았어요} (chaegi joasseoyo) «o livro era bom». Duas mudanças comuns: {크다} (keuda) «ser grande» dá {커요} (keoyo), e {아름답다} (areumdapda) «ser belo» dá {아름다워요} (areumdawoyo).

## Mais força

{아주} (aju) e {정말} (jeongmal) vêm antes: {아주 좋아요} (aju joayo) «é muito bom».

## De adjetivo a advérbio

{-게} (-ge) transforma o adjetivo em modo de fazer: {크게} (keuge) «alto, em voz forte», {쉽게} (swipge) «facilmente». {크게 읽으세요} (keuge ilgeuseyo) é «leia em voz alta».

## Comparar

{더} (deo) é «mais». O termo da comparação leva {보다} (boda) e vem antes: {산이 집보다 더 커요} (sani jipboda deo keoyo) «o monte é maior que a casa». Com {보다}, o {더} pode faltar. «O mais» é {가장} (gajang) ou {제일} (jeil): {가장 좋아요} (gajang joayo) «é o melhor».`),
  vocab: [
    V('크다', '크다', 'ser grande'),
    V('아름답다', '아름답다', 'ser belo'),
    V('쉽다', '쉽다', 'ser fácil'),
    V('어렵다', '어렵다', 'ser difícil'),
    V('아주', '아주', 'muito'),
    V('더', '더', 'mais'),
    V('보다', '보다', 'do que (partícula)'),
    V('가장', '가장', 'o mais'),
    V('제일', '제일', 'o primeiro, o mais'),
    V('심히', '심히', 'muito (literário)'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo já contém «ser» e recebe as terminações de verbo.') },
    { n: '2', text: T('Adjetivo + {-게} = advérbio de modo.') },
    { n: '3', text: T('A {보다} {더} + adjetivo: «mais… do que A».') },
  ],
  notes: [
    { label: T('Duas palavras {보다} (boda)'), text: T('O verbo {보다} (boda) «ver» e a partícula {보다} (boda) «do que» se escrevem igual. A partícula vem colada a um nome; o verbo aparece separado e com terminação, como em {봐요} (bwayo).') },
  ],
  examples: [
    { text: '보시기에 심히 좋았더라', translit: 'bosigie simhi joatdeora', gloss: T('Aos seus olhos, era muito bom.') },
    { text: '네가 이 사람들보다 나를 더 사랑하느냐', translit: 'nega i saramdeulboda nareul deo saranghaneunya', gloss: T('Tu me amas mais do que estes?') },
    { text: '그 중에 제일은 사랑이라', translit: 'geu junge jeireun sarangira', gloss: T('O maior deles é o amor.') },
    { text: '한국어가 아주 아름다워요.', translit: 'hangugeoga aju areumdawoyo.', gloss: T('A língua coreana é muito bonita.') },
  ],
  tables: [
    { caption: T('Um adjetivo em uso'), head: [T('Forma'), T('Com {크다}'), T('Com {쉽다}')], rows: [[T('presente'), '커요 (keoyo)', '쉬워요 (swiwoyo)'], [T('passado'), '컸어요 (keosseoyo)', '쉬웠어요 (swiwosseoyo)'], [T('formal'), '큽니다 (keumnida)', '쉽습니다 (swipseumnida)'], [T('advérbio'), '크게 (keuge)', '쉽게 (swipge)'], [T('mais'), '더 커요 (deo keoyo)', '더 쉬워요 (deo swiwoyo)'], [T('o mais'), '가장 커요 (gajang keoyo)', '가장 쉬워요 (gajang swiwoyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que é maior em {바다가 강보다 더 커요} (badaga gangboda deo keoyo)?'), options: [T('o mar'), T('o rio'), T('são iguais')], answer: 0, explanation: T('{보다} marca o termo da comparação, {강} (gang) «rio». O maior é {바다} (bada) «mar».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {아름답다} (areumdapda) no presente do dia a dia: 하늘이 ___. («O céu é belo.»)'), answer: '아름다워요', hint: T('O {ㅂ} (p) final do radical vira som de «u».'), explanation: T('Muitos adjetivos em {ㅂ} fazem {-워요} (-woyo): {아름다워요} (areumdawoyo), {쉬워요} (swiwoyo).') },
    { kind: 'choose', prompt: T('Como se diz «o livro é bom»?'), options: [T('책이 좋아요'), T('책이 좋게예요'), T('좋아요 책이에요')], answer: 0, explanation: T('{좋다} (jota) já inclui o «ser»; basta pôr a terminação.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '아주', b: T('muito') }, { a: '더', b: T('mais') }, { a: '가장', b: T('o mais') }, { a: '크게', b: T('em voz alta') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras vêm antes do adjetivo; {크게} (keuge) mostra o modo de falar ou ler.') },
  ],
};
