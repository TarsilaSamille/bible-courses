import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('O sistema do artigo'),
  subtitle: T('il, uno, dei, del pane'),
  section: T('O artigo e os pronomes'),
  bibleRef: ['JHN.1.6', 'LUK.15.11', 'MAT.7.9'],
  body: C(`Além do artigo definido, há o indefinido e o partitivo.

## O indefinido

{un} para o masculino comum, {uno} antes de s + consoante e de z, {una} para o feminino, {un’} para o feminino antes de vogal: {un libro}, {uno spirito}, {una casa}, {un’amica}. No masculino, {un} antes de vogal não leva apóstrofo: {un uomo}.

## O partitivo

{di} + artigo dá «algum, uns»: {del pane} «pão, um pouco de pão», {dei libri} «uns livros». É o plural do indefinido. Na negativa ele some: {non ho pane}.

## Quando o artigo aparece

O italiano usa artigo com ideias, {l’amore è paziente}, e com o possessivo, {il mio libro}. Não usa com família próxima no singular: {mio padre}, {tua madre}. Mas {i miei fratelli} e {il loro padre} têm artigo.

## Quando não aparece

Com {Dio}, com nomes de cidade e em muitas expressões: {a casa}, {in terra}.`),
  vocab: [
    V('uno', 'uno', 'um'),
    V('madre', 'madre', 'mãe'),
    V('fratello', 'fratello', 'irmão'),
    V('paziente', 'paziente', 'paciente'),
    V('terra', 'terra', 'terra'),
    V('pietra', 'pietra', 'pedra'),
    V('pesce', 'pesce', 'peixe'),
    V('serpente', 'serpente', 'serpente'),
    V('mio', 'mio', 'meu'),
  ],
  rules: [
    { n: '1', text: T('Indefinido: {un}, {uno}, {una}, {un’}.') },
    { n: '2', text: T('Apóstrofo em {un’} só no feminino.') },
    { n: '3', text: T('Família próxima no singular: possessivo sem artigo.') },
  ],
  notes: [
    { label: T('Un po’'), text: T('«Um pouco de» é {un po’ di}, com apóstrofo no lugar da sílaba cortada de {poco}.') },
  ],
  examples: [
    { text: 'Un uomo aveva due figli', gloss: T('Um homem tinha dois filhos.') },
    { text: 'se il figlio gli chiede un pane, gli dia una pietra', gloss: T('Se o filho lhe pede um pão, que lhe dê uma pedra') },
    { text: 'Compro del pane e dei pesci.', gloss: T('Compro pão e uns peixes.') },
  ],
  tables: [
    { caption: T('O artigo indefinido'), head: [T('Forma'), T('Quando'), T('Exemplo')], rows: [['un', T('masculino'), 'un libro, un uomo'], ['uno', T('masculino, s + consoante ou z'), 'uno specchio'], ['una', T('feminino'), 'una casa'], ['un’', T('feminino, vogal'), 'un’amica']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual está escrito certo?'), options: [T('un’uomo'), T('un uomo'), T('uno uomo')], answer: 1, explanation: T('Com masculino, {un} não leva apóstrofo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o partitivo: «Vuoi ___ pane?» (di + il).'), answer: 'del', hint: T('É a fusão da lição 16.'), explanation: T('O partitivo tem a mesma forma de {di} + artigo.') },
    { kind: 'choose', prompt: T('«Meu pai» é:'), options: [T('il mio padre'), T('mio padre'), T('padre il mio')], answer: 1, explanation: T('Parente próximo no singular dispensa o artigo.') },
    { kind: 'match', prompt: T('Ligue o nome ao artigo indefinido.'), pairs: [{ a: 'libro', b: 'un' }, { a: 'specchio', b: 'uno' }, { a: 'casa', b: 'una' }, { a: 'anima', b: 'un’' }], answer: [0, 1, 2, 3], explanation: T('O artigo depende do gênero e do primeiro som.') },
  ],
};
