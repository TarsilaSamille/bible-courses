import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Um, uns e a porção'),
  subtitle: T('un, une, des; du pain, de l’eau'),
  section: T('Os artigos'),
  bibleRef: ['MAT.7.9', 'JHN.4.7', 'LUK.15.11', 'PSA.23.2'],
  body: C(`Além de «o», o francês tem um artigo para «um» e outro para uma quantidade que não se conta.

## O indefinido

{un} é «um», {une} é «uma»: {un homme}, {une femme} «uma mulher». O plural dos dois é {des}: {des enfants} «crianças, umas crianças». Em português se pode dizer «tenho amigos», sem artigo; em francês é {j’ai des amis}.

## A porção

Para uma parte de algo que não se conta, usa-se o partitivo: {du} no masculino, {de la} no feminino, {de l’} antes de vogal. {du pain} «pão», {de la patience} «paciência», {de l’eau} «água».

## Depois de não

Na frase negativa, {un}, {une}, {des}, {du}, {de la} e {de l’} viram {de}, ou {d’} antes de vogal: {j’ai du pain}, mas {je n’ai pas de pain} «não tenho pão».

Com o verbo «ser» não há mudança: {ce n’est pas du pain} «isto não é pão».

## Depois de quantidade

Também se usa só {de}: {beaucoup de fruit} «muito fruto», {un verre d’eau} «um copo de água».`),
  vocab: [
    V('femme', 'femme', 'mulher, esposa'),
    V('pain', 'pain', 'pão'),
    V('ami', 'ami', 'amigo'),
    V('patience', 'patience', 'paciência'),
    V('fruit', 'fruit', 'fruto, fruta'),
    V('verre', 'verre', 'copo, vidro'),
    V('beaucoup', 'beaucoup', 'muito'),
    V('sœur', 'sœur', 'irmã'),
    V('frère', 'frère', 'irmão'),
    V('puiser', 'puiser', 'tirar água'),
  ],
  rules: [
    { n: '1', text: T('{un}, {une} no singular; {des} no plural. O plural não se omite em geral.') },
    { n: '2', text: T('Porção: {du}, {de la}, {de l’}.') },
    { n: '3', text: T('Depois de negação e de quantidade: {de} ou {d’}.') },
  ],
  notes: [
    { label: T('Adjetivo antes do nome plural'), text: T('Na escrita cuidada, {des} vira {de} quando um adjetivo plural vem antes do nome. Por isso o Salmo 23 diz {dans de verts pâturages} «em verdes pastos».') },
  ],
  examples: [
    { text: 's’il lui demande du pain', gloss: T('Se ele lhe pede pão.') },
    { text: 'Une femme de Samarie vint puiser de l’eau', gloss: T('Uma mulher de Samaria veio tirar água.') },
    { text: 'Un homme avait deux fils', gloss: T('Um homem tinha dois filhos.') },
  ],
  tables: [
    { caption: T('Indefinido e partitivo'), head: [T('Tipo'), T('Afirmação'), T('Negação')], rows: [[T('masculino'), 'un ami', 'pas d’ami'], [T('feminino'), 'une sœur', 'pas de sœur'], [T('plural'), 'des amis', 'pas d’amis'], [T('porção, masculino'), 'du pain', 'pas de pain'], [T('porção, feminino'), 'de la patience', 'pas de patience'], [T('porção, vogal'), 'de l’eau', 'pas d’eau']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tenho pão» é:'), options: [T('J’ai pain'), T('J’ai du pain'), T('J’ai de pain')], answer: 1, explanation: T('{pain} é masculino e aqui é uma porção: {du}. Aqui o francês não deixa o nome sem artigo.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para a negativa «J’ai une sœur»: «Je n’ai pas ___ sœur».'), answer: 'de', hint: T('O artigo {une} não fica depois da negação.'), explanation: T('Depois de {pas}, o indefinido vira {de}.') },
    { kind: 'choose', prompt: T('O plural de {un enfant} é:'), options: [T('les enfants'), T('des enfants'), T('uns enfants')], answer: 1, explanation: T('{des} é o plural de {un} e {une}. {les} é o plural de {l’enfant}.') },
    { kind: 'match', prompt: T('Ligue o francês ao sentido.'), pairs: [{ a: 'du pain', b: T('pão, uma porção') }, { a: 'le pain', b: T('o pão') }, { a: 'beaucoup de pain', b: T('muito pão') }, { a: 'pas de pain', b: T('nada de pão') }], answer: [0, 1, 2, 3], explanation: T('O artigo ou a palavra antes de {pain} diz de que quantidade se fala.') },
  ],
};
