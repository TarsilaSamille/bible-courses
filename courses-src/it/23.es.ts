import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Dónde va el adverbio'),
  subtitle: T('parla lentamente; ho già mangiato'),
  section: T('El adverbio'),
  bibleRef: ['JHN.11.26', 'PHP.4.4'],
  body: C(`El lugar del adverbio depende del tipo.

## Modo: después del verbo

{parla lentamente} «habla despacio», {legge bene}. Con objeto, el adverbio puede ir antes de él: {legge bene la lettera}.

## Frecuencia y tiempo corto

{sempre} «siempre», {spesso} «a menudo», {già} «ya», {ancora} «todavía», {mai} «nunca» van justo después del verbo simple: {prega sempre}. En el tiempo compuesto entran en medio: {ho già letto}, {è sempre venuto}.

## Tiempo exacto

{oggi}, {ieri} «ayer», {domani} abren o cierran la frase: {domani arrivo}, {arrivo domani}.

## Cantidad

{molto} y {troppo} van después del verbo y antes del adjetivo: {lavora molto}, {molto buono}.

## El sentido cambia con el lugar

{solo} «solo» y {anche} «también» van antes de aquello a lo que se refieren: {anche Pietro prega} «Pedro también ora»; {Pietro prega anche} queda incompleto.`),
  vocab: [
    V('già', 'già', 'ya'),
    V('ancora', 'ancora', 'todavía'),
    V('spesso', 'spesso', 'a menudo'),
    V('ieri', 'ieri', 'ayer'),
    V('solo', 'solo', 'solo'),
    V('anche', 'anche', 'también'),
    V('lavorare', 'lavorare', 'trabajar'),
    V('rallegrarsi', 'rallegrare', 'alegrarse'),
    V('poi', 'poi', 'después, luego'),
  ],
  rules: [
    { n: '1', text: T('Modo: después del verbo.') },
    { n: '2', text: T('En el tiempo compuesto, {già}, {mai}, {sempre}, {ancora} van entre el auxiliar y el participio.') },
    { n: '3', text: T('{anche} y {solo}: antes de la palabra que destacan.') },
  ],
  notes: [
    { label: T('Ancora'), text: T('{ancora} es «todavía» y también «otra vez, más»: {ancora una volta} «una vez más».') },
  ],
  examples: [
    { text: 'Rallegratevi sempre nel Signore', gloss: T('Alegraos siempre en el Señor.') },
    { text: 'abbiate fede anche in me', gloss: T('Tened fe también en mí.') },
    { text: 'Ho già letto il Vangelo di Marco.', gloss: T('Ya leí el Evangelio de Marcos.') },
  ],
  tables: [
    { caption: T('Lugar del adverbio'), head: [T('Tipo'), T('Verbo simple'), T('Tiempo compuesto')], rows: [[T('modo'), 'parla bene', 'ha parlato bene'], [T('frecuencia'), 'prega sempre', 'ha sempre pregato'], [T('tiempo exacto'), 'arrivo domani', 'è arrivato ieri']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ya leí» es:'), options: [T('Già letto ho'), T('Ho letto già io'), T('Ho già letto')], answer: 2, explanation: T('{già} entra entre el auxiliar y el participio.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ha ___ pregato» («él ya oró»).'), answer: 'già', hint: T('Lleva acento al final.'), explanation: T('El adverbio de tiempo corto va en medio del tiempo compuesto.') },
    { kind: 'choose', prompt: T('«Pedro también ora» (no solo Juan) es:'), options: [T('Pietro anche prega sempre'), T('Prega Pietro anche'), T('Anche Pietro prega')], answer: 2, explanation: T('{anche} va antes de quien se añade.') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'ieri', b: T('ayer') }, { a: 'spesso', b: T('a menudo') }, { a: 'ancora', b: T('todavía') }, { a: 'già', b: T('ya') }], answer: [0, 1, 2, 3], explanation: T('{ieri} marca el día; los otros tres van junto al verbo.') },
  ],
};
