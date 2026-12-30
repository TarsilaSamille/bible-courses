import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Eu, você, isto e aquilo'),
  subtitle: T('わたし (watashi), これ (kore), それ (sore), あれ (are)'),
  section: T('Pronomes'),
  bibleRef: ['PSA.23.4', 'JHN.15.5', 'ROM.1.1'],
  body: C(`O japonês tem várias palavras para «eu» e «você», escolhidas conforme a situação. Na Bíblia bastam poucas.

## As pessoas

{わたし} (watashi) é «eu» e {わたしたち} (watashitachi) é «nós». {あなた} (anata) é «tu, você» e {あなたがた} (anatagata) é «vós, vocês». {彼} (kare) é «ele», {彼女} (kanojo) é «ela», {彼ら} (karera) é «eles».

## Muitas vezes, nada

Se o contexto deixa claro quem é, o pronome fica de fora. {行きます} (ikimasu) pode ser «vou», «vai» ou «vamos». Na conversa, em vez de {あなた} (anata), é comum usar o nome da pessoa.

## Isto, isso, aquilo

A primeira sílaba diz a distância. {これ} (kore) «isto», perto de mim; {それ} (sore) «isso», perto de você; {あれ} (are) «aquilo», longe dos dois; {どれ} (dore) «qual?».

## Antes de um nome

Diante de um nome a forma é outra: {この本} (kono hon) «este livro», {その人} (sono hito) «essa pessoa», {あの山} (ano yama) «aquele monte».

## Lugares

A mesma família dá {ここ} (koko) «aqui», {そこ} (soko) «aí», {あそこ} (asoko) «lá» e {どこ} (doko) «onde?».`),
  vocab: [
    V('わたし', 'わたし', 'watashi, eu'),
    V('あなた', 'あなた', 'anata, tu, você'),
    V('あなたがた', 'あなたがた', 'anatagata, vós, vocês'),
    V('彼', '彼', 'kare, ele'),
    V('彼女', '彼女', 'kanojo, ela'),
    V('彼ら', '彼ら', 'karera, eles'),
    V('これ', 'これ', 'kore, isto'),
    V('それ', 'それ', 'sore, isso'),
    V('だれ', 'だれ', 'dare, quem?'),
    V('どこ', 'どこ', 'doko, onde?'),
  ],
  rules: [
    { n: '1', text: T('Sozinho: {これ} (kore). Com nome: {この} (kono) + nome.') },
    { n: '2', text: T('Perto de mim {こ} (ko), perto de você {そ} (so), longe {あ} (a), pergunta {ど} (do).') },
    { n: '3', text: T('O pronome sai quando o contexto basta.') },
  ],
  notes: [
    { label: T('O mesmo kanji, «eu» e «servo»'), text: T('Na conversa, muitos homens dizem {僕} (boku) «eu». Na Bíblia o mesmo {僕} se lê {しもべ} (shimobe) «servo», como em Romanos 1:1.') },
  ],
  examples: [
    { text: 'わたしはぶどうの木、あなたがたはその枝である', translit: 'Watashi wa budō no ki, anatagata wa sono eda de aru.', gloss: T('Eu sou a videira, vós sois os ramos dela.') },
    { text: 'あなたがわたしと共におられる', translit: 'Anata ga watashi to tomo ni orareru.', gloss: T('Tu estás comigo.') },
    { text: 'この本はわたしの本です。', translit: 'Kono hon wa watashi no hon desu.', gloss: T('Este livro é o meu livro.') },
  ],
  tables: [
    { caption: T('Três distâncias e a pergunta'), head: [T('Uso'), T('perto de mim'), T('perto de você'), T('longe dos dois'), T('pergunta')], rows: [[T('coisa'), 'これ (kore)', 'それ (sore)', 'あれ (are)', 'どれ (dore)'], [T('com nome'), 'この (kono)', 'その (sono)', 'あの (ano)', 'どの (dono)'], [T('lugar'), 'ここ (koko)', 'そこ (soko)', 'あそこ (asoko)', 'どこ (doko)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «este livro»?'), options: [T('この本 (kono hon)'), T('これ本 (kore hon)'), T('ここ本 (koko hon)')], answer: 0, explanation: T('Diante de um nome usa-se {この} (kono); {これ} (kore) fica sozinho.') },
  exercises: [
    { kind: 'fill', prompt: T('«Isto é água», perto de mim: ___ {は} (wa) {水} (mizu) {です} (desu). Duas letras de hiragana.'), answer: 'これ', hint: T('Está sozinho, sem nome depois.'), explanation: T('{これ} (kore) é «isto», perto de quem fala.') },
    { kind: 'choose', prompt: T('{あなたがた} (anatagata) fala com quem?'), options: [T('várias pessoas'), T('uma pessoa só'), T('a própria pessoa que fala')], answer: 0, explanation: T('{がた} (gata) é um plural respeitoso; para uma pessoa só é {あなた} (anata).') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'ここ (koko)', b: T('aqui') }, { a: 'あそこ (asoko)', b: T('lá, longe dos dois') }, { a: 'どこ (doko)', b: T('onde?') }, { a: 'だれ (dare)', b: T('quem?') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras são da família dos lugares; {だれ} (dare) pergunta por pessoa.') },
  ],
};
