import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Pronomes combinados, ci e ne'),
  subtitle: T('me lo, te ne, glielo'),
  section: T('Os pronomes e a passiva'),
  bibleRef: ['LUK.15.16', 'MAT.7.11'],
  body: C(`Quando dois pronomes se encontram, a pessoa vem primeiro e a coisa depois.

## me lo, te lo

{mi}, {ti}, {ci}, {vi} trocam o {i} por {e}: {me lo dai} «tu me dás isso», {ve lo dico} «eu vos digo isso», {ce la mostra} «ele a mostra a nós».

## glielo

{gli} «a ele» e {le} «a ela» viram a mesma forma, {glie-}, colada ao segundo: {glielo do} «dou-lhe isso». No uso atual serve também para «a eles».

## ne

{ne} é «disso, dele, deles»: {ne parlo} «falo disso». Com quantidade é obrigatório: {quanti figli hai? Ne ho due} «quantos filhos tens? Tenho dois».

## ci

Além de «nos», {ci} é «lá, nisso»: {ci vado} «vou lá», {ci credo} «acredito nisso».

## Reflexivos

{mi alzo}, {ti alzi}, {si alza}, {ci alziamo}, {vi alzate}, {si alzano}: «levanto-me, levantas-te» e assim por diante.`),
  vocab: [
    V('dare', 'dare', 'dar'),
    V('mostrare', 'mostrare', 'mostrar'),
    V('domandare', 'domandare', 'pedir, perguntar'),
    V('due', 'due', 'dois'),
    V('figlio', 'figlio', 'filho'),
    V('quanto', 'quanto', 'quanto'),
    V('nessuno', 'nessuno', 'ninguém'),
    V('ne', 'ne', 'disso, deles'),
    V('dono', 'dono', 'dom, presente'),
  ],
  rules: [
    { n: '1', text: T('Pessoa antes da coisa: {me lo}, {te la}, {ce li}, {ve le}.') },
    { n: '2', text: T('{gli} ou {le} + {lo} = {glielo}, numa palavra.') },
    { n: '3', text: T('Número ou quantidade sozinha pede {ne}.') },
  ],
  notes: [
    { label: T('Com infinitivo e ordem'), text: T('Os dois se colam no fim: {dirmelo} «dizer-me isso», {dimmelo!} «dize-me isso!», {datecelo!} «dai-no-lo!».') },
  ],
  examples: [
    { text: 'ma nessuno gliene dava', gloss: T('Mas ninguém lhe dava nada disso.') },
    { text: 'darà cose buone a quelli che gliele domandano', gloss: T('Dará coisas boas aos que lhas pedem.') },
    { text: 'Quanti figli hai? Ne ho tre.', gloss: T('Quantos filhos você tem? Tenho três.') },
  ],
  tables: [
    { caption: T('Combinações'), head: [T('Pessoa'), 'lo', 'la', 'li', 'le', 'ne'], rows: [['mi', 'me lo', 'me la', 'me li', 'me le', 'me ne'], ['ti', 'te lo', 'te la', 'te li', 'te le', 'te ne'], ['gli, le', 'glielo', 'gliela', 'glieli', 'gliele', 'gliene'], ['ci', 'ce lo', 'ce la', 'ce li', 'ce le', 'ce ne'], ['vi', 've lo', 've la', 've li', 've le', 've ne']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu te digo isso» é:'), options: [T('Te lo dico'), T('Ti lo dico'), T('Lo ti dico')], answer: 0, explanation: T('{ti} vira {te} antes de outro pronome, e a pessoa vem primeiro.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Quanti libri hai? ___ ho cinque».'), answer: 'Ne', hint: T('«Deles».'), explanation: T('Quando o nome não se repete depois do número, entra {ne}.') },
    { kind: 'choose', prompt: T('{gliele} em Mateus 7:11 junta:'), options: [T('a ele + as coisas'), T('a ela + o pai'), T('a nós + as coisas')], answer: 0, explanation: T('{gli} «a ele», o Pai, e {le} «elas», {cose buone}.') },
    { kind: 'match', prompt: T('Ligue o italiano ao sentido.'), pairs: [{ a: 'ci vado', b: T('vou lá') }, { a: 'ne parlo', b: T('falo disso') }, { a: 'ci credo', b: T('acredito nisso') }, { a: 'glielo do', b: T('dou-lhe isso') }], answer: [0, 1, 2, 3], explanation: T('{ci} responde a «onde, em quê»; {ne}, a «de quê».') },
  ],
};
