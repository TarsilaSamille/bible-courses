import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('A concordância'),
  subtitle: T('as santas obras, eles herdarão'),
  section: T('A flexão e a concordância'),
  bibleRef: ['MAT.5.5', 'MAT.5.14', 'PSA.23.4'],
  body: C(`Concordar é tomar a mesma forma. Há dois casos: palavras que acompanham o nome e o verbo que acompanha o sujeito.

## A concordância nominal

Artigo, adjetivo, pronome e numeral tomam o gênero e o número do substantivo: {as santas obras}, {os meus dois filhos}. Quando um adjetivo se refere a dois nomes de gêneros diferentes, o plural é masculino: {o pai e a mãe estão cansados}.

## A concordância verbal

O verbo toma a pessoa e o número do sujeito: {eu creio}, {tu crês}, {eles creem}. O que vale é o núcleo: em {a voz dos profetas ecoa}, o núcleo é {voz}, singular.

## Sujeito composto

Antes do verbo, pede plural: {o céu e a terra passarão}. Depois do verbo, aceita o plural ou a concordância com o núcleo mais próximo: {passarão o céu e a terra} ou {passará o céu e a terra}.

## O coletivo

{povo} e {multidão} indicam muitos, mas são singulares: {o povo creu}.`),
  vocab: [
    V('concordância', 'concordância', 'igualdade de forma entre termos'),
    V('gênero', 'gênero', 'masculino ou feminino'),
    V('número', 'número', 'singular ou plural'),
    V('povo', 'povo', 'conjunto de pessoas de um lugar'),
    V('multidão', 'multidão', 'grande número de pessoas'),
    V('santas', 'santo', 'consagradas, puras'),
    V('vara', 'vara', 'haste de madeira'),
    V('cajado', 'cajado', 'bastão do pastor'),
    V('consolam', 'consolar', 'dão conforto'),
  ],
  rules: [
    { n: '1', text: T('O que acompanha o nome toma o gênero e o número dele.') },
    { n: '2', text: T('O verbo concorda com o núcleo do sujeito.') },
    { n: '3', text: T('Sujeito composto antes do verbo: verbo no plural.') },
  ],
  notes: [
    { label: T('Pessoas diferentes'), text: T('Se o sujeito composto inclui {eu}, o verbo vai para «nós»: {tu e eu cremos}, {meu pai e eu cremos}.') },
  ],
  examples: [
    { text: 'a tua vara e o teu cajado me consolam', gloss: T('Sujeito composto, verbo no plural. Cada possessivo concorda com o seu nome.') },
    { text: 'eles herdarão a terra', gloss: T('«Eles» é terceira pessoa do plural, e «herdarão» também.') },
    { text: 'Vós sois a luz do mundo', gloss: T('«Sois» concorda com «vós», não com «a luz».') },
  ],
  tables: [
    { caption: T('{crer} com cada sujeito'), head: [T('Sujeito'), T('Presente'), T('Passado')], rows: [['eu', 'creio', 'cri'], ['tu', 'crês', 'creste'], ['ele, o povo', 'crê', 'creu'], ['nós', 'cremos', 'cremos'], ['vós', 'credes', 'crestes'], ['eles', 'creem', 'creram']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «O povo ___ na promessa.»'), options: [T('creram'), T('creste'), T('creu')], answer: 2, explanation: T('{povo} indica muitas pessoas, mas é um nome no singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {santo} na forma certa: «as ___ obras».'), answer: 'santas', hint: T('O nome {obras} é feminino plural.'), explanation: T('O adjetivo toma o gênero e o número de {obras}.') },
    { kind: 'choose', prompt: T('Complete: «O pai e a mãe estão ___.»'), options: [T('cansadas'), T('cansada'), T('cansados')], answer: 2, explanation: T('Com um nome masculino e um feminino, o adjetivo fica no masculino plural.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao verbo.'), pairs: [{ a: 'eu', b: 'creio' }, { a: 'tu', b: 'crês' }, { a: 'o povo', b: 'crê' }, { a: 'os discípulos', b: 'creem' }], answer: [0, 1, 2, 3], explanation: T('Cada forma traz a pessoa e o número do seu sujeito.') },
  ],
};
