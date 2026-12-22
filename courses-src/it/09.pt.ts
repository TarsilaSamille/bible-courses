import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Imperfetto e passato prossimo'),
  subtitle: T('parlava, ha parlato'),
  section: T('Os tempos do verbo'),
  bibleRef: ['1CO.13.11', 'MRK.4.38'],
  body: C(`O {imperfetto} é o nosso imperfeito: «falava, estava falando, costumava falar».

## A forma

É o tempo mais regular. Tira-se {-re} e põe-se {-vo}, {-vi}, {-va}, {-vamo}, {-vate}, {-vano}: {parlavo}, {leggevo}, {dormivo}. Irregulares há poucos: {ero} «era», {facevo} «fazia», {dicevo} «dizia».

## Qual dos dois

{passato prossimo}: a ação aconteceu e acabou. {imperfetto}: era o cenário, um hábito ou algo em andamento. {Quando ero bambino, parlavo da bambino}: não é um dia, é uma fase.

## Os dois juntos

Um serve de fundo, o outro interrompe: {dormivo quando è arrivato} «eu dormia quando ele chegou». No passado, {mentre} «enquanto» pede o {imperfetto}.

## stare + gerúndio

Para frisar que estava acontecendo: {stava dormendo} «estava dormindo».`),
  vocab: [
    V('bambino', 'bambino', 'criança'),
    V('pensare', 'pensare', 'pensar'),
    V('ragionare', 'ragionare', 'raciocinar'),
    V('mentre', 'mentre', 'enquanto'),
    V('quando', 'quando', 'quando'),
    V('arrivare', 'arrivare', 'chegar'),
    V('piovere', 'piovere', 'chover'),
    V('sempre', 'sempre', 'sempre'),
    V('stare', 'stare', 'estar'),
  ],
  rules: [
    { n: '1', text: T('Fato acabado: {passato prossimo}. Cenário ou hábito: {imperfetto}.') },
    { n: '2', text: T('No passado: {mentre} + {imperfetto}.') },
    { n: '3', text: T('{stavo}, {stavi}, {stava} + gerúndio = ação em andamento no passado.') },
  ],
  notes: [
    { label: T('Chuva não tem «eu»'), text: T('Verbos de tempo só têm terceira pessoa: {piove} «chove», {pioveva} «chovia», {nevica} «neva».') },
  ],
  examples: [
    { text: 'Quando ero bambino, parlavo da bambino', gloss: T('Quando eu era menino, falava como menino.') },
    { text: 'Egli stava dormendo sul guanciale a poppa', gloss: T('Ele estava dormindo sobre o travesseiro, na popa.') },
    { text: 'Mentre pregavo, è arrivato mio fratello.', gloss: T('Enquanto eu orava, meu irmão chegou.') },
  ],
  tables: [
    { caption: T('O imperfetto'), head: [T('Pessoa'), 'parlare', 'essere', 'fare'], rows: [['io', 'parlavo', 'ero', 'facevo'], ['tu', 'parlavi', 'eri', 'facevi'], ['lui, lei', 'parlava', 'era', 'faceva'], ['noi', 'parlavamo', 'eravamo', 'facevamo'], ['voi', 'parlavate', 'eravate', 'facevate'], ['loro', 'parlavano', 'erano', 'facevano']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Todos os dias ele orava» é:'), options: [T('Ogni giorno pregava'), T('Ogni giorno prega'), T('Ogni giorno pregherà')], answer: 0, explanation: T('Hábito no passado pede {imperfetto}. {prega} é presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Mentre noi ___, pioveva» (leggere).'), answer: 'leggevamo', hint: T('«Nós», depois de «enquanto».'), explanation: T('{mentre} pede {imperfetto}: {legge-} + {-vamo}.') },
    { kind: 'choose', prompt: T('Em {dormivo quando è arrivato}, qual ação é o fundo?'), options: [T('dormivo'), T('è arrivato'), T('nenhuma')], answer: 0, explanation: T('O {imperfetto} pinta o cenário; o {passato prossimo} traz o que aconteceu.') },
    { kind: 'match', prompt: T('Ligue o presente ao imperfetto.'), pairs: [{ a: 'sono (io)', b: 'ero' }, { a: 'faccio', b: 'facevo' }, { a: 'dico', b: 'dicevo' }, { a: 'penso', b: 'pensavo' }], answer: [0, 1, 2, 3], explanation: T('{facevo} e {dicevo} usam o radical antigo de {fare} e {dire}.') },
  ],
};
