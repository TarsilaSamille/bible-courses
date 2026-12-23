import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Adjetivos e comparação'),
  subtitle: T('καλός, πιο καλός, ο καλύτερος'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.10.11', '1CO.13.13'],
  body: C(`O adjetivo diz como é a coisa, e combina com o nome em gênero, número e caso.

## Três finais

{καλός}, {καλή}, {καλό} «bom, boa»: {ο καλός φίλος}, {η καλή μητέρα}, {το καλό παιδί}. No plural: {καλοί}, {καλές}, {καλά}. Depois de vogal o feminino costuma ser em {-α}: {νέος}, {νέα}, {νέο} «novo, jovem».

## O lugar

O adjetivo vem em geral antes do nome, com o artigo na frente: {ο καλός ποιμένας} «o bom pastor». Se vier depois, o artigo se repete: {ο ποιμένας ο καλός}.

## Mais que

{πιο} «mais» + adjetivo: {πιο μεγάλος} «maior». «Do que» é {από} + acusativo: {Ο Πέτρος είναι πιο μεγάλος από τον Ανδρέα} «Pedro é mais velho que André».

Alguns têm forma própria: {μεγάλος}, {μεγαλύτερος} «maior»; {καλός}, {καλύτερος} «melhor»; {κακός}, {χειρότερος} «pior».

## O mais

Com artigo, o comparativo vira «o mais»: {ο πιο μεγάλος}, {ο μεγαλύτερος} «o maior».

## Muito

{πολύς}, {πολλή}, {πολύ} é «muito» com nome: {πολλοί άνθρωποι} «muitas pessoas». Com adjetivo fica {πολύ}: {πολύ καλός} «muito bom».`),
  vocab: [
    V('καλός', 'καλός', 'bom'),
    V('κακός', 'κακός', 'mau'),
    V('μεγάλος', 'μεγάλος', 'grande; mais velho'),
    V('μικρός', 'μικρός', 'pequeno'),
    V('νέος', 'νέος', 'novo, jovem'),
    V('πιο', 'πιο', 'mais'),
    V('καλύτερος', 'καλύτερος', 'melhor'),
    V('χειρότερος', 'χειρότερος', 'pior'),
    V('πολύς', 'πολύς', 'muito'),
    V('ποιμένας', 'ποιμένας', 'pastor'),
    V('άγιος', 'άγιος', 'santo'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo combina em gênero, número e caso: {τον καλό φίλο}.') },
    { n: '2', text: T('Comparação: {πιο} + adjetivo + {από} + acusativo.') },
    { n: '3', text: T('Artigo + comparativo: «o mais». {ο καλύτερος} «o melhor».') },
  ],
  notes: [
    { label: T('O maior destes'), text: T('Em 1 Coríntios 13:13 o texto antigo diz {μείζων δὲ τούτων ἡ ἀγάπη}. {μείζων} é um comparativo, «maior», mas o sentido entre três é «o maior». Hoje: {Η πιο μεγάλη είναι η αγάπη}.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ὁ ποιμὴν ὁ καλός', translit: 'eghó imi o pimín o kalós', gloss: T('Grego antigo: Eu sou o bom pastor.') },
    { text: 'Εγώ είμαι ο καλός ποιμένας.', translit: 'eghó íme o kalós piménas', gloss: T('Grego de hoje: Eu sou o bom pastor.') },
    { text: 'Η αγάπη είναι πιο μεγάλη από τον φόβο.', translit: 'i aghápi íne pyo megháli apó ton fóvo', gloss: T('O amor é maior que o medo.') },
  ],
  tables: [
    { caption: T('καλός em três gêneros'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'καλός', 'καλή', 'καλό'], [T('acusativo singular'), 'καλό', 'καλή', 'καλό'], [T('nominativo plural'), 'καλοί', 'καλές', 'καλά'], [T('acusativo plural'), 'καλούς', 'καλές', 'καλά']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A boa irmã» é:'), options: [T('η καλός αδελφή'), T('η καλή αδελφή'), T('το καλό αδελφή')], answer: 1, explanation: T('{αδελφή} é feminino, e o adjetivo toma o final feminino.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «mais»: «Το σπίτι είναι ___ μεγάλο από την εκκλησία» («a casa é maior que a igreja»).'), answer: 'πιο', hint: T('Vem antes do adjetivo e não muda.'), explanation: T('{πιο} + adjetivo faz o comparativo, e {από} introduz o segundo termo.') },
    { kind: 'choose', prompt: T('{ο καλύτερος μαθητής} quer dizer:'), options: [T('um aluno bom'), T('o melhor aluno'), T('o pior aluno')], answer: 1, explanation: T('Artigo mais comparativo dá «o melhor».') },
    { kind: 'match', prompt: T('Ligue o adjetivo ao comparativo.'), pairs: [{ a: 'καλός', b: 'καλύτερος' }, { a: 'κακός', b: 'χειρότερος' }, { a: 'μεγάλος', b: 'μεγαλύτερος' }, { a: 'νέος', b: 'πιο νέος' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros têm forma própria; {πιο} serve a qualquer adjetivo comum.') },
  ],
};
