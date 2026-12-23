import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Quando: os advérbios de tempo'),
  subtitle: T('gestern, heute, morgen, immer, nie'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['LUK.2.11', 'MAT.6.11', '1CO.13.12'],
  body: C(`Estas palavras situam a ação no tempo. Como os outros advérbios, não mudam.

## Os três dias

{gestern} «ontem», {heute} «hoje», {morgen} «amanhã». Para a parte do dia, junta-se o nome: {heute Abend} «hoje à noite», {gestern Morgen} «ontem de manhã».

## morgen, der Morgen, morgens

{morgen} minúsculo é «amanhã». {der Morgen} é «a manhã». {morgens}, com {-s}, é «de manhã, toda manhã». Assim também {abends} «à noite» e {sonntags} «aos domingos».

## Com que frequência

{immer} «sempre», {oft} «muitas vezes», {manchmal} «às vezes», {nie} «nunca». {nie} já nega sozinho e dispensa {nicht}.

## Agora, logo, ainda, já

{jetzt} «agora», {dann} «então, depois», {bald} «em breve», {noch} «ainda», {schon} «já».

## Tempo antes de lugar

O tempo costuma vir antes do lugar: {Er kommt heute nach Berlin} «ele vem hoje a Berlim». No começo da frase, o verbo segue logo: {Heute kommt er} «hoje ele vem».

## seit com presente

{Ich wohne seit einem Jahr hier}: «moro aqui há um ano». O verbo fica no presente, porque a ação continua.`),
  vocab: [
    V('gestern', 'gestern', 'ontem'),
    V('heute', 'heute', 'hoje'),
    V('morgen', 'morgen', 'amanhã'),
    V('jetzt', 'jetzt', 'agora'),
    V('dann', 'dann', 'então, depois'),
    V('bald', 'bald', 'em breve'),
    V('immer', 'immer', 'sempre'),
    V('oft', 'oft', 'muitas vezes'),
    V('manchmal', 'manchmal', 'às vezes'),
    V('nie', 'nie', 'nunca'),
    V('schon', 'schon', 'já'),
    V('noch', 'noch', 'ainda'),
  ],
  rules: [
    { n: '1', text: T('{morgen} é «amanhã»; {der Morgen}, «a manhã»; {morgens}, «toda manhã».') },
    { n: '2', text: T('O tempo costuma vir antes do lugar.') },
    { n: '3', text: T('{seit} + dativo com verbo no presente: ação que continua.') },
  ],
  notes: [
    { label: T('Para dizer há quanto tempo'), text: T('Para algo que já acabou usa-se {vor} com dativo: {vor einem Jahr} «há um ano», isto é, um ano atrás. {seit einem Jahr} é «há um ano e continua».') },
  ],
  examples: [
    { text: 'denn euch ist heute der Heiland geboren', gloss: T('Porque hoje vos nasceu o Salvador.') },
    { text: 'Unser täglich Brot gib uns heute.', gloss: T('Dá-nos hoje o nosso pão de cada dia.') },
    { text: 'Wir sehen jetzt durch einen Spiegel', gloss: T('Agora vemos por um espelho.') },
    { text: 'Morgens lese ich oft die Bibel.', gloss: T('De manhã leio muitas vezes a Bíblia.') },
  ],
  tables: [
    { caption: T('Do nunca ao sempre'), head: [T('Alemão'), T('Sentido'), T('Exemplo')], rows: [['nie', T('nunca'), 'Er singt nie.'], ['manchmal', T('às vezes'), 'Er singt manchmal.'], ['oft', T('muitas vezes'), 'Er singt oft.'], ['immer', T('sempre'), 'Er singt immer.']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Amanhã ele vem» é:'), options: [T('Morgen er kommt.'), T('Er morgen kommt.'), T('Morgen kommt er.')], answer: 2, explanation: T('O verbo ocupa o segundo lugar, e o sujeito vai depois dele.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Unser täglich Brot gib uns ___» («Dá-nos hoje o nosso pão de cada dia»).'), answer: 'heute', hint: T('O dia entre {gestern} e {morgen}.'), explanation: T('{heute} é «hoje» e não muda de forma. O {täglich} sem terminação é antigo; hoje se diz {unser tägliches Brot}.') },
    { kind: 'choose', prompt: T('O que significa {morgens}?'), options: [T('amanhã'), T('a manhã de um certo dia'), T('de manhã, habitualmente')], answer: 2, explanation: T('O {-s} final indica hábito, como em {abends} e {sonntags}.') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'gestern', b: T('ontem') }, { a: 'jetzt', b: T('agora') }, { a: 'bald', b: T('em breve') }, { a: 'noch', b: T('ainda') }], answer: [0, 1, 2, 3], explanation: T('{noch} diz que algo continua; {schon} diz que já aconteceu ou começou.') },
  ],
};
