import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Los números'),
  subtitle: T('uno, undici, ventuno, quarantesimo'),
  section: T('Números, conjunciones y gerundio'),
  bibleRef: ['GEN.1.5', 'LUK.1.26', 'JHN.21.16-17'],
  body: C(`Del 1 al 10: {uno}, {due}, {tre}, {quattro}, {cinque}, {sei}, {sette}, {otto}, {nove}, {dieci}.

## Del 11 al 19

{undici}, {dodici}, {tredici}, {quattordici}, {quindici}, {sedici}, {diciassette}, {diciotto}, {diciannove}. Desde el 17 el diez pasa delante.

## Las decenas

{venti}, {trenta}, {quaranta}, {cinquanta}, {sessanta}, {settanta}, {ottanta}, {novanta}. Todo se escribe junto. Ante {uno} y {otto} cae la vocal: {ventuno}, {ventotto}. {tre} al final gana acento: {ventitré}.

## Cien y mil

{cento} no cambia: {duecento}. {mille} pasa a {mila}: {duemila}.

## Ordinales

{primo}, {secondo}, {terzo}, {quarto}, {quinto}, {sesto}, {settimo}, {ottavo}, {nono}, {decimo}. Del 11 en adelante, en general, se quita la vocal final y se pone {-esimo}: {undicesimo}, {quarantesimo}. Concuerdan con el nombre: {la prima volta}.`),
  vocab: [
    V('tre', 'tre', 'tres'),
    V('sette', 'sette', 'siete'),
    V('dodici', 'dodici', 'doce'),
    V('quindici', 'quindici', 'quince'),
    V('venti', 'venti', 'veinte'),
    V('cento', 'cento', 'cien'),
    V('mille', 'mille', 'mil'),
    V('primo', 'primo', 'primero'),
    V('secondo', 'secondo', 'segundo'),
    V('volta', 'volta', 'vez'),
  ],
  rules: [
    { n: '1', text: T('Los números se escriben juntos: {trentadue}.') },
    { n: '2', text: T('{ventuno}, {ventotto}: cae la vocal de la decena.') },
    { n: '3', text: T('{mille} en singular, {-mila} en plural.') },
  ],
  notes: [
    { label: T('Horas y fechas'), text: T('{sono le tre} «son las tres», {è l’una} «es la una». En la fecha solo el día 1 es ordinal: {il primo maggio}, {il due maggio}.') },
  ],
  examples: [
    { text: 'Fu sera, poi fu mattina: primo giorno.', gloss: T('Fue la tarde, luego fue la mañana: primer día.') },
    { text: 'Al sesto mese, l’angelo Gabriele fu mandato da Dio', gloss: T('Al sexto mes, el ángel Gabriel fue enviado por Dios.') },
    { text: 'Gli disse la terza volta', gloss: T('Le dijo la tercera vez') },
  ],
  tables: [
    { caption: T('Números engañosos'), head: [T('Número'), T('Italiano')], rows: [['11', 'undici'], ['15', 'quindici'], ['17', 'diciassette'], ['21', 'ventuno'], ['28', 'ventotto'], ['2000', 'duemila']] },
  ],
  exercise: { kind: 'choose', prompt: T('15 en italiano es:'), options: [T('quindice'), T('quindici'), T('cinquedici')], answer: 1, explanation: T('Del 11 al 16 el final es {-dici}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe 21 en letras: ___'), answer: 'ventuno', hint: T('Cae una vocal.'), explanation: T('{venti} + {uno}: la {i} cae ante vocal.') },
    { kind: 'choose', prompt: T('«La segunda carta» es:'), options: [T('la secondo lettera'), T('la seconda lettera'), T('la due lettera')], answer: 1, explanation: T('El ordinal concuerda con {lettera}, femenino.') },
    { kind: 'match', prompt: T('Une el número con el ordinal.'), pairs: [{ a: 'tre', b: 'terzo' }, { a: 'sei', b: 'sesto' }, { a: 'nove', b: 'nono' }, { a: 'quaranta', b: 'quarantesimo' }], answer: [0, 1, 2, 3], explanation: T('Hasta diez, cada uno tiene su forma; después viene {-esimo}.') },
  ],
};
