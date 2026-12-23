import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('O imperfeito'),
  subtitle: T('il était, je parlais, nous avions'),
  section: T('Os verbos'),
  bibleRef: ['LUK.15.25', '1CO.13.11', 'MRK.4.38'],
  body: C(`O imperfeito descreve o passado por dentro: como era, o que se fazia, o que estava acontecendo.

## Como se forma

Pega-se a forma de {nous} no presente, tira-se {-ons} e põe-se o final: {nous parlons}, {je parlais} «eu falava»; {nous finissons}, {je finissais}; {nous avons}, {j’avais} «eu tinha».

Os finais são {-ais}, {-ais}, {-ait}, {-ions}, {-iez}, {-aient}. Só {être} foge: {j’étais} «eu era, estava».

{parlais}, {parlait} e {parlaient} soam igual.

## Quando se usa

Descrição: {la mer était calme} «o mar estava calmo». Hábito: {il priait chaque jour} «ele orava todos os dias». Ação em curso: {il dormait} «ele dormia, estava dormindo».

## Ao lado do passé composé

O imperfeito dá o cenário e o {passé composé} dá o fato que acontece nele: {je dormais quand il est arrivé} «eu dormia quando ele chegou». A escolha é quase sempre a mesma que em português.`),
  vocab: [
    V('champ', 'champ', 'campo'),
    V('aîné', 'aîné', 'mais velho'),
    V('lorsque', 'lorsque', 'quando'),
    V('quand', 'quand', 'quando'),
    V('comme', 'comme', 'como'),
    V('penser', 'penser', 'pensar'),
    V('barque', 'barque', 'barco'),
    V('calme', 'calme', 'calmo'),
    V('prier', 'prier', 'orar'),
    V('chaque', 'chaque', 'cada'),
  ],
  rules: [
    { n: '1', text: T('Forma de {nous} sem {-ons} + {-ais}, {-ais}, {-ait}, {-ions}, {-iez}, {-aient}.') },
    { n: '2', text: T('{être} tem raiz própria: {ét-}.') },
    { n: '3', text: T('Cenário no imperfeito, fato no {passé composé}.') },
  ],
  notes: [
    { label: T('O -e- de mangeait'), text: T('Escreve-se {il mangeait} «ele comia» e {il commençait} «ele começava» para manter o som. Diante de {-ions} e {-iez} não é preciso: {nous mangions}, {nous commencions}.') },
  ],
  examples: [
    { text: 'le fils aîné était dans les champs', gloss: T('O filho mais velho estava nos campos.') },
    { text: 'Lorsque j’étais enfant, je parlais comme un enfant', gloss: T('Quando eu era criança, falava como criança.') },
    { text: 'il dormait à la poupe sur le coussin', gloss: T('Ele dormia na popa, sobre a almofada.') },
  ],
  tables: [
    { caption: T('Imperfeito'), head: [T('Pessoa'), 'parler', 'être', 'avoir'], rows: [['je, j’', 'parlais', 'étais', 'avais'], ['tu', 'parlais', 'étais', 'avais'], ['il, elle', 'parlait', 'était', 'avait'], ['nous', 'parlions', 'étions', 'avions'], ['vous', 'parliez', 'étiez', 'aviez'], ['ils, elles', 'parlaient', 'étaient', 'avaient']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós falávamos» é:'), options: [T('nous parlons'), T('nous parlions'), T('nous parlaient')], answer: 1, explanation: T('O final de «nós» no imperfeito é {-ions}. {parlons} é presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Jésus ___ dans la barque» (dormir, imperfeito).'), answer: 'dormait', hint: T('Parta de {nous dormons}.'), explanation: T('Tira-se {-ons} de {dormons} e põe-se {-ait}.') },
    { kind: 'choose', prompt: T('Em {je lisais quand il est arrivé}, que ação já estava em curso?'), options: [T('chegar'), T('ler'), T('nenhuma')], answer: 1, explanation: T('{je lisais} está no imperfeito e dá o cenário; {il est arrivé} é o fato novo.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'étais', b: 'être' }, { a: 'avais', b: 'avoir' }, { a: 'faisais', b: 'faire' }, { a: 'allais', b: 'aller' }], answer: [0, 1, 2, 3], explanation: T('Todas são formas de «eu» ou «tu» no imperfeito, e as três últimas vêm da forma de {nous}: {avons}, {faisons}, {allons}.') },
  ],
};
