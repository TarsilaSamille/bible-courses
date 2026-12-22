import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Os números'),
  subtitle: T('uno, undici, ventuno, quarantesimo'),
  section: T('Números, conjunções e gerúndio'),
  bibleRef: ['GEN.1.5', 'LUK.1.26', 'JHN.21.16-17'],
  body: C(`De 1 a 10: {uno}, {due}, {tre}, {quattro}, {cinque}, {sei}, {sette}, {otto}, {nove}, {dieci}.

## De 11 a 19

{undici}, {dodici}, {tredici}, {quattordici}, {quindici}, {sedici}, {diciassette}, {diciotto}, {diciannove}. A partir de 17 o dez passa para a frente.

## As dezenas

{venti}, {trenta}, {quaranta}, {cinquanta}, {sessanta}, {settanta}, {ottanta}, {novanta}. Tudo se escreve junto. Antes de {uno} e {otto} cai a vogal: {ventuno}, {ventotto}. {tre} no fim ganha acento: {ventitré}.

## Cem e mil

{cento} não muda: {duecento}. {mille} vira {mila}: {duemila}.

## Ordinais

{primo}, {secondo}, {terzo}, {quarto}, {quinto}, {sesto}, {settimo}, {ottavo}, {nono}, {decimo}. De 11 em diante, em geral, tira-se a vogal final e põe-se {-esimo}: {undicesimo}, {quarantesimo}. Concordam com o nome: {la prima volta}.`),
  vocab: [
    V('tre', 'tre', 'três'),
    V('sette', 'sette', 'sete'),
    V('dodici', 'dodici', 'doze'),
    V('quindici', 'quindici', 'quinze'),
    V('venti', 'venti', 'vinte'),
    V('cento', 'cento', 'cem'),
    V('mille', 'mille', 'mil'),
    V('primo', 'primo', 'primeiro'),
    V('secondo', 'secondo', 'segundo'),
    V('volta', 'volta', 'vez'),
  ],
  rules: [
    { n: '1', text: T('Números se escrevem juntos: {trentadue}.') },
    { n: '2', text: T('{ventuno}, {ventotto}: a vogal da dezena cai.') },
    { n: '3', text: T('{mille} no singular, {-mila} no plural.') },
  ],
  notes: [
    { label: T('Horas e datas'), text: T('{sono le tre} «são três horas», {è l’una} «é uma hora». Na data só o dia 1 é ordinal: {il primo maggio}, {il due maggio}.') },
  ],
  examples: [
    { text: 'Fu sera, poi fu mattina: primo giorno.', gloss: T('Foi tarde, depois foi manhã: primeiro dia.') },
    { text: 'Al sesto mese, l’angelo Gabriele fu mandato da Dio', gloss: T('No sexto mês, o anjo Gabriel foi enviado por Deus.') },
    { text: 'Gli disse la terza volta', gloss: T('Disse-lhe pela terceira vez') },
  ],
  tables: [
    { caption: T('Números que enganam'), head: [T('Número'), T('Italiano')], rows: [['11', 'undici'], ['15', 'quindici'], ['17', 'diciassette'], ['21', 'ventuno'], ['28', 'ventotto'], ['2000', 'duemila']] },
  ],
  exercise: { kind: 'choose', prompt: T('15 em italiano é:'), options: [T('quindice'), T('quindici'), T('cinquedici')], answer: 1, explanation: T('De 11 a 16 o final é {-dici}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva 21 por extenso: ___'), answer: 'ventuno', hint: T('Uma vogal cai.'), explanation: T('{venti} + {uno}: o {i} cai antes de vogal.') },
    { kind: 'choose', prompt: T('«A segunda carta» é:'), options: [T('la secondo lettera'), T('la seconda lettera'), T('la due lettera')], answer: 1, explanation: T('O ordinal concorda com {lettera}, feminino.') },
    { kind: 'match', prompt: T('Ligue o número ao ordinal.'), pairs: [{ a: 'tre', b: 'terzo' }, { a: 'sei', b: 'sesto' }, { a: 'nove', b: 'nono' }, { a: 'quaranta', b: 'quarantesimo' }], answer: [0, 1, 2, 3], explanation: T('Até dez, cada um tem sua forma; depois vem {-esimo}.') },
  ],
};
