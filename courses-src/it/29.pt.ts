import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Mapa da gramática'),
  subtitle: T('artigo, nome, adjetivo; pronome, verbo'),
  section: T('Leituras e revisão'),
  bibleRef: ['PSA.23.1', 'JHN.14.27'],
  body: C(`Uma frase italiana tem dois blocos: o do nome e o do verbo.

## O bloco do nome

Artigo + possessivo + adjetivo + nome + adjetivo: {il mio buon amico}, {la casa grande}. O adjetivo normal vem depois; {buono}, {bello}, {grande}, {piccolo} e {santo} vêm muitas vezes antes. Tudo concorda.

## O adjetivo

Em {-o} tem quatro formas: {santo}, {santa}, {santi}, {sante}. Em {-e} tem duas: {grande}, {grandi}. {bello} imita o artigo, como {quello}: {bel libro}, {bell’uomo}, {bei giorni}.

## O bloco do verbo

{non} + pronomes + auxiliar + advérbio curto + particípio: {non lo ho mai visto}, que se escreve {non l’ho mai visto}.

## A comparação

{più … di} «mais que», {meno … di}, {così … come}. Entre dois adjetivos ou verbos, {che}: {più bello che utile}. O máximo: {il più grande} «o maior», {grandissimo} «grandíssimo».`),
  vocab: [
    V('bello', 'bello', 'belo, bonito'),
    V('grande', 'grande', 'grande'),
    V('piccolo', 'piccolo', 'pequeno'),
    V('nuovo', 'nuovo', 'novo'),
    V('utile', 'utile', 'útil'),
    V('pace', 'pace', 'paz'),
    V('lasciare', 'lasciare', 'deixar'),
    V('così', 'così', 'assim, tão'),
  ],
  rules: [
    { n: '1', text: T('Bloco do nome: tudo concorda em gênero e número.') },
    { n: '2', text: T('Bloco do verbo: {non}, pronomes, auxiliar, advérbio, particípio.') },
    { n: '3', text: T('«Mais que» + nome ou pronome: {di}. Entre dois adjetivos: {che}.') },
  ],
  notes: [
    { label: T('O lugar muda o sentido'), text: T('{un grande uomo} é «um grande homem»; {un uomo grande} é «um homem grande».') },
  ],
  examples: [
    { text: 'Vi lascio pace; vi do la mia pace.', gloss: T('Deixo-vos a paz; a minha paz vos dou.') },
    { text: 'mi ami più di questi?', gloss: T('Tu me amas mais do que estes?') },
    { text: 'Non l’ho mai visto.', gloss: T('Nunca o vi.') },
  ],
  tables: [
    { caption: T('O adjetivo'), head: [T('Tipo'), 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'], rows: [[T('em -o'), 'santo', 'santa', 'santi', 'sante'], [T('em -e'), 'grande', 'grande', 'grandi', 'grandi']] },
  ],
  exercise: { kind: 'choose', prompt: T('«As casas grandes» é:'), options: [T('le case grande'), T('le case grande sono'), T('le case grandi')], answer: 2, explanation: T('Adjetivo em {-e} faz plural em {-i} nos dois gêneros.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dio è più grande ___ mondo» (di + il).'), answer: 'del', hint: T('A preposição se junta ao artigo.'), explanation: T('«Maior que» antes de nome usa {di}, que aqui vira {del}.') },
    { kind: 'choose', prompt: T('{un grande uomo} é, em geral:'), options: [T('um homem alto e largo'), T('um homem velho'), T('um homem notável')], answer: 2, explanation: T('Antes do nome, {grande} avalia; depois, descreve o tamanho.') },
    { kind: 'match', prompt: T('Ligue o nome à forma de {bello}.'), pairs: [{ a: 'libro', b: 'bel' }, { a: 'uomo', b: 'bell’' }, { a: 'giorni', b: 'bei' }, { a: 'case', b: 'belle' }], answer: [0, 1, 2, 3], explanation: T('{bello} segue {il}, {l’}, {i}; no feminino é regular.') },
  ],
};
