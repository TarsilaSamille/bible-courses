import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Los pronombres personales'),
  subtitle: T('yo te amo, se lo doy'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.10.27', 'JHN.21.15', 'LUK.10.35', 'JHN.1.10'],
  body: C(`El pronombre ocupa el lugar de un nombre. Cambia según su papel en la oración.

## Quien actúa

{yo}, {tú}, {él}, {ella}, {usted}, {nosotros}, {vosotros}, {ellos}, {ellas}, {ustedes}. Un grupo de mujeres dice {nosotras}.

## Quien recibe la acción

{me}, {te}, {lo}, {la}, {nos}, {os}, {los}, {las}: {te amo}, {las conozco}. Es el complemento directo.

## A quién se destina

Solo cambia la tercera persona: {le}, {les}: {le doy pan}. Es el complemento indirecto.

## Los dos juntos

Primero la persona, después la cosa: {me lo da}. {le} y {les} pasan a {se} ante {lo}, {la}, {los}, {las}: {se lo doy}. No se dice «le lo doy».

## El lugar

Delante del verbo conjugado; al final del infinitivo, del gerundio y de la orden: {quiero verte}, {dímelo}. La frase puede empezar por él: {Me llama}.

## Tras preposición

{mí}, {ti}, {él}, {ella}: {para mí}, {a ti}. {mí} lleva tilde; {ti}, no. A menudo aparecen los dos, para destacar: {a mí me ama}.`),
  vocab: [
    V('yo', 'yo', 'la persona que habla'),
    V('tú', 'tú', 'la persona a quien se habla'),
    V('él', 'él', 'aquel de quien se habla'),
    V('ella', 'ella', 'aquella de quien se habla'),
    V('nosotros', 'nosotros', 'yo y otros'),
    V('ellos', 'ellos', 'aquellos de quienes se habla'),
    V('me', 'me', 'a mí'),
    V('te', 'te', 'a ti'),
    V('lo', 'lo', 'a él; eso'),
    V('le', 'le', 'a él o a ella'),
  ],
  rules: [
    { n: '1', text: T('Orden: persona + cosa: {me lo}, {te la}, {nos los}.') },
    { n: '2', text: T('{le} o {les} + {lo} pasa a {se lo}.') },
    { n: '3', text: T('Delante del verbo conjugado; unido al infinitivo, al gerundio y a la orden.') },
  ],
  notes: [
    { label: T('le en lugar de lo'), text: T('En la Reina-Valera aparece {le} como complemento directo de varón: {el mundo no le conoció}. Es un uso común en España y admitido en singular. En América se dice {no lo conoció}.') },
  ],
  examples: [
    { text: 'y yo las conozco, y me siguen', gloss: T('Sé quiénes son, y van detrás de mí.') },
    { text: 'tú sabes que te amo', gloss: T('No ignoras mi cariño.') },
    { text: 'yo te lo pagaré cuando regrese', gloss: T('A mi vuelta te daré ese dinero.') },
  ],
  tables: [
    { caption: T('Los pronombres'), head: [T('Quien actúa'), T('Directo'), T('Indirecto'), T('Con preposición')], rows: [['yo', 'me', 'me', 'mí'], ['tú', 'te', 'te', 'ti'], ['él', 'lo', 'le', 'él'], ['ella', 'la', 'le', 'ella'], ['nosotros', 'nos', 'nos', 'nosotros'], ['vosotros', 'os', 'os', 'vosotros'], ['ellos', 'los', 'les', 'ellos'], ['ellas', 'las', 'les', 'ellas']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Doy el pan a Pedro}, con dos pronombres, es:'), options: [T('Le lo doy'), T('Lo le doy'), T('Se lo doy')], answer: 2, explanation: T('{le} pasa a {se} ante {lo}, y la persona va primero.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {el libro} por un pronombre: «Leo el libro. ___ leo cada día».'), answer: 'lo', hint: T('Complemento directo, masculino singular.'), explanation: T('El pronombre concuerda con el nombre que sustituye, en género y número.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Quiero ver tú'), T('Quiero ver ti'), T('Quiero verte')], answer: 2, explanation: T('El pronombre se une al final del infinitivo. {tú} es quien actúa, y {ti} solo va tras preposición.') },
    { kind: 'match', prompt: T('Une el sujeto con el pronombre de complemento directo.'), pairs: [{ a: 'yo', b: 'me' }, { a: 'tú', b: 'te' }, { a: 'ella', b: 'la' }, { a: 'ellos', b: 'los' }], answer: [0, 1, 2, 3], explanation: T('Solo en la tercera persona el complemento directo muestra el género.') },
  ],
};
