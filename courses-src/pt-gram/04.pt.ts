import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Pronome, numeral e verbo'),
  subtitle: T('ele, dois filhos, disse'),
  section: T('As palavras e suas classes'),
  bibleRef: ['LUK.15.11', 'JHN.14.6', 'JHN.1.5'],
  body: C(`O pronome fica no lugar do nome ou o acompanha, o numeral conta e o verbo diz o que acontece.

## O pronome

O pessoal indica quem fala, com quem se fala e de quem se fala: {eu}, {tu}, {ele}. Essas são as formas do sujeito. As outras completam o verbo: {me}, {te}, {o}, {lhe}. Há ainda o possessivo, {meu}, {teu}; o demonstrativo, {este}, {aquele}; o indefinido, {ninguém}, {tudo}; o interrogativo, {quem?}; e o relativo, {que}, que retoma um nome: {o homem que crê}.

## O numeral

O cardinal conta: {dois filhos}. O ordinal ordena: {o primeiro dia}. O multiplicativo multiplica, {o dobro}, e o fracionário divide, {a metade}.

## O verbo

Indica ação, {correr}, estado, {ser}, ou fenômeno da natureza, {chover}. É a classe que mais varia: {digo}, {disseste} e {dirão} são formas de {dizer}, com pessoas e tempos diferentes.`),
  vocab: [
    V('pronome', 'pronome', 'palavra que substitui ou acompanha o nome'),
    V('numeral', 'numeral', 'palavra que indica quantidade ou ordem'),
    V('verbo', 'verbo', 'palavra que indica ação, estado ou fenômeno'),
    V('ninguém', 'ninguém', 'nenhuma pessoa'),
    V('filhos', 'filho', 'descendentes diretos'),
    V('resplandece', 'resplandecer', 'brilha muito'),
    V('trevas', 'trevas', 'escuridão completa'),
    V('dizer', 'dizer', 'falar, expressar'),
    V('primeiro', 'primeiro', 'que vem antes dos outros'),
  ],
  rules: [
    { n: '1', text: T('O pronome acompanha o nome ({meu pai}) ou o substitui ({ele}).') },
    { n: '2', text: T('Cardinal conta; ordinal põe em ordem.') },
    { n: '3', text: T('O verbo varia em pessoa, número, tempo e modo.') },
  ],
  notes: [
    { label: T('{a}: artigo ou pronome?'), text: T('Quando acompanha um substantivo e concorda com ele, é artigo: {a luz}. Junto do verbo, no lugar de um nome, é pronome: {as trevas não a compreenderam}. O mesmo vale para {o}.') },
  ],
  examples: [
    { text: 'Um certo homem tinha dois filhos', gloss: T('«Dois» é numeral cardinal; «tinha» é o verbo.') },
    { text: 'Ninguém vem ao Pai senão por mim', gloss: T('«Ninguém» é pronome indefinido; «mim» é pronome pessoal.') },
    { text: 'a luz resplandece nas trevas, e as trevas não a compreenderam', gloss: T('O último «a» é pronome e retoma «a luz».') },
  ],
  tables: [
    { caption: T('Os pronomes pessoais'), head: [T('Pessoa'), T('Sujeito'), T('Complemento')], rows: [[T('1ª singular'), 'eu', 'me, mim'], [T('2ª singular'), 'tu', 'te, ti'], [T('3ª singular'), 'ele, ela', 'o, a, lhe'], [T('1ª plural'), 'nós', 'nos'], [T('2ª plural'), 'vós', 'vos'], [T('3ª plural'), 'eles, elas', 'os, as, lhes']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {as trevas não a compreenderam}, {a} é:'), options: [T('artigo'), T('pronome'), T('numeral')], answer: 1, explanation: T('Está junto do verbo e no lugar de {a luz}.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {o filho} por um pronome: {o pai beijou o filho}, «o pai ___ beijou».'), answer: 'o', hint: T('Masculino singular; completa o verbo sem preposição.'), explanation: T('O pronome {o} retoma {o filho} e completa {beijou}.') },
    { kind: 'choose', prompt: T('Em {o primeiro dia}, {primeiro} é numeral:'), options: [T('cardinal'), T('ordinal'), T('fracionário')], answer: 1, explanation: T('Indica o lugar numa ordem. O cardinal seria {um}.') },
    { kind: 'match', prompt: T('Ligue o pronome ao seu tipo.'), pairs: [{ a: 'ele', b: T('pessoal') }, { a: 'teu', b: T('possessivo') }, { a: 'este', b: T('demonstrativo') }, { a: 'ninguém', b: T('indefinido') }], answer: [0, 1, 2, 3], explanation: T('O possessivo indica posse, o demonstrativo aponta e o indefinido deixa a pessoa vaga.') },
  ],
};
