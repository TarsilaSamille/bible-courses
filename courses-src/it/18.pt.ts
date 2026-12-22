import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Plurais irregulares'),
  subtitle: T('uomini, uova, città, amici'),
  section: T('A frase e o nome'),
  bibleRef: ['JHN.1.4', 'REV.21.4', 'MAT.28.20'],
  body: C(`Alguns plurais não seguem a vogal final. São poucos e muito usados.

## Os que não mudam

Nomes com acento no fim, de uma só sílaba e palavras estrangeiras: {la città}, {le città} «as cidades»; {il re}, {i re}; {il bar}, {i bar}.

## Masculino no singular, feminino no plural

{l’uovo}, {le uova} «ovos»; {il braccio}, {le braccia} «braços»; {il dito}, {le dita} «dedos»; {il ginocchio}, {le ginocchia} «joelhos»; {il paio}, {le paia} «pares». O plural é em {-a} e pede artigo feminino.

## Os únicos

{l’uomo}, {gli uomini} «homens»; {il dio}, {gli dèi} «deuses»; {il bue}, {i buoi} «bois».

## c e g

{-ca} e {-ga} ganham h para guardar o som: {amica}, {amiche}. {-co} varia: {amico}, {amici}, mas {fuoco}, {fuochi} «fogos». {-io} costuma virar um só i: {figlio}, {figli}; {occhio}, {occhi} «olhos».`),
  vocab: [
    V('uomo', 'uomo', 'homem'),
    V('città', 'città', 'cidade'),
    V('uovo', 'uovo', 'ovo'),
    V('braccio', 'braccio', 'braço'),
    V('dito', 'dito', 'dedo'),
    V('ginocchio', 'ginocchio', 'joelho'),
    V('occhio', 'occhio', 'olho'),
    V('fuoco', 'fuoco', 'fogo'),
    V('amica', 'amica', 'amiga'),
    V('bue', 'bue', 'boi'),
  ],
  rules: [
    { n: '1', text: T('Acento no fim: plural igual.') },
    { n: '2', text: T('{-ca}, {-ga} → {-che}, {-ghe}.') },
    { n: '3', text: T('{le uova}, {le braccia}, {le dita}: feminino só no plural.') },
  ],
  notes: [
    { label: T('I bracci'), text: T('Às vezes existem dois plurais: {le braccia} do corpo, {i bracci} de uma cruz ou de um rio.') },
  ],
  examples: [
    { text: 'e la vita era la luce degli uomini', gloss: T('E a vida era a luz dos homens.') },
    { text: 'ogni lacrima dai loro occhi', gloss: T('Toda lágrima dos olhos deles') },
    { text: 'Le città sono grandi.', gloss: T('As cidades são grandes.') },
  ],
  tables: [
    { caption: T('Plurais para decorar'), head: ['Singular', 'Plural', T('Sentido')], rows: [['l’uomo', 'gli uomini', T('homens')], ['l’uovo', 'le uova', T('ovos')], ['il dito', 'le dita', T('dedos')], ['il ginocchio', 'le ginocchia', T('joelhos')], ['la città', 'le città', T('cidades')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {l’uovo}?'), options: [T('le uova'), T('gli uovi'), T('le uove')], answer: 0, explanation: T('Muda de gênero e termina em {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural de {l’uomo}: «gli ___».'), answer: 'uomini', hint: T('Ganha uma sílaba.'), explanation: T('{uomo}, {uomini} é um plural único, herdado do latim.') },
    { kind: 'choose', prompt: T('Por que {amiche} tem h?'), options: [T('para manter o som duro do c'), T('porque é masculino'), T('para marcar o plural')], answer: 0, explanation: T('Sem o h, {ce} soaria «tche».') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'il re', b: 'i re' }, { a: 'il fuoco', b: 'i fuochi' }, { a: 'l’amico', b: 'gli amici' }, { a: 'il braccio', b: 'le braccia' }], answer: [0, 1, 2, 3], explanation: T('{re} não muda; {fuoco} guarda o som; {amico} não guarda.') },
  ],
};
