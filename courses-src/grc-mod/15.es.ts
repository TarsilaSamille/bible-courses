import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('El perfecto: έχω γράψει'),
  subtitle: T('έχω δει, είχα γράψει'),
  section: T('El verbo'),
  bibleRef: ['JHN.20.25'],
  body: C(`Con {έχω} y una forma fija en {-ει} el griego dice «he escrito»: {έχω γράψει}.

## La forma fija

Es la forma de «él» que sigue a {να}: {να γράψει}, {έχω γράψει}; {να δει}, {έχω δει} «he visto»; {να πει}, {έχω πει}; {να έρθει}, {έχω έρθει}. No cambia. Lo que cambia es {έχω}: {έχουμε γράψει} «hemos escrito».

## Cuándo usarlo

Cuando la acción pasada importa ahora, o como experiencia: {Έχεις διαβάσει το βιβλίο;} «¿Has leído el libro?», {Δεν έχω πάει στην Ελλάδα} «No he ido a Grecia».

## Cuándo no usarlo

Para contar lo que pasó en un momento dado, el griego prefiere el aoristo: {Χθες είδα τον Πέτρο} «ayer vi a Pedro».

## Había escrito

{είχα} en lugar de {έχω} lleva la acción más atrás: {είχα γράψει} «había escrito». Con {θα}, {θα έχω γράψει} es «habré escrito».`),
  vocab: [
    V('Ελλάδα', 'Ελλάδα', 'Grecia'),
    V('ήδη', 'ήδη', 'ya'),
    V('ακόμα', 'ακόμα', 'todavía'),
    V('ποτέ', 'ποτέ', 'nunca; alguna vez'),
    V('φορά', 'φορά', 'vez'),
    V('τελειώνω', 'τελειώνω', 'terminar'),
    V('χάνω', 'χάνω', 'perder'),
    V('αλλάζω', 'αλλάζω', 'cambiar'),
    V('φεύγω', 'φεύγω', 'irse'),
    V('δει', 'βλέπω', 'visto, con έχω'),
  ],
  rules: [
    { n: '1', text: T('Perfecto: {έχω} + forma en {-ει}: {έχω γράψει}, {έχεις γράψει}, {έχει γράψει}.') },
    { n: '2', text: T('Solo cambia {έχω}; la forma en {-ει} es fija.') },
    { n: '3', text: T('Con fecha marcada, aoristo: {χθες έγραψα}.') },
  ],
  notes: [
    { label: T('El perfecto antiguo'), text: T('El griego del Nuevo Testamento hacía el perfecto en una sola palabra, a veces con repetición de la primera consonante: {γέγραπται} «está escrito», del mismo {γράφω}. Esas formas salieron del uso, y {έχω} ocupó su lugar.') },
  ],
  examples: [
    { text: 'ἑωράκαμεν τὸν κύριον', translit: 'eorákamen ton kírion', gloss: T('Griego antiguo: Hemos visto al Señor.') },
    { text: 'Έχουμε δει τον Κύριο.', translit: 'ékhume dhi ton kírio', gloss: T('Lo mismo en griego de hoy: Hemos visto al Señor.') },
    { text: 'Όταν ήρθε η Μαρία, ο Πέτρος είχε φύγει.', translit: 'ótan írthe i maría, o pétros íkhe fíyi', gloss: T('Cuando llegó María, Pedro se había ido.') },
  ],
  tables: [
    { caption: T('Tres tiempos con έχω'), head: [T('Forma'), T('Ejemplo'), T('Sentido')], rows: [['έχω + -ει', 'έχω διαβάσει', T('he leído')], ['είχα + -ει', 'είχα διαβάσει', T('había leído')], ['θα έχω + -ει', 'θα έχω διαβάσει', T('habré leído')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Hemos comido» es:'), options: [T('Έχουμε φάει.'), T('Έχουμε φάμε.'), T('Έχω φάμε.')], answer: 0, explanation: T('Solo {έχω} muestra la persona; {φάει} queda fijo.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {γράφω} en la forma fija en {-ει}: «Έχω ___ το γράμμα» («he escrito la carta»).'), answer: 'γράψει', hint: T('La forma de «él» después de {να}.'), explanation: T('De {να γράψει} viene {έχω γράψει}.') },
    { kind: 'choose', prompt: T('Con «ayer», ¿qué frase usa el griego para «vi a Pedro»?'), options: [T('Χθες είδα τον Πέτρο.'), T('Χθες έχω δει τον Πέτρο.'), T('Χθες θα δω τον Πέτρο.')], answer: 0, explanation: T('Un momento pasado preciso pide el aoristo.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'έχω πει', b: T('he dicho') }, { a: 'είχα πει', b: T('había dicho') }, { a: 'θα έχω πει', b: T('habré dicho') }, { a: 'θα πω', b: T('diré') }], answer: [0, 1, 2, 3], explanation: T('{πει} no cambia; el tiempo está en {έχω}, {είχα} y {θα}.') },
  ],
};
