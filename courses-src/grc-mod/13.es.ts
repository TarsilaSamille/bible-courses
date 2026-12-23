import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('El futuro: θα'),
  subtitle: T('θα γράψω, θα έρθει'),
  section: T('El verbo'),
  bibleRef: ['MAT.22.37', 'JHN.11.25'],
  body: C(`Quien aprendió {να γράψω} ya tiene el futuro: basta cambiar {να} por {θα}.

## Cómo se forma

{θα γράψω} «escribiré», {θα γράψεις} «escribirás», {θα έρθει} «él vendrá», {θα δούμε} «veremos». {θα} no cambia; solo cambia el final del verbo.

## Una vez o siempre

La elección es la misma de antes. {Αύριο θα γράψω στον Παύλο} «mañana escribiré a Pablo», una vez. {Θα γράφω κάθε μέρα} «escribiré todos los días», repetido.

## Ser y tener

{είμαι} y {έχω} tienen una sola forma: {θα είμαι} «seré, estaré», {θα έχω} «tendré».

## La negación

{δεν} va delante de {θα}: {Δεν θα πάω} «no iré».

## El futuro antiguo

El griego del Nuevo Testamento hacía el futuro en una sola palabra, con s: {ἀγαπήσεις} «amarás». Hoy la misma sílaba aparece después de {θα}: {θα αγαπήσεις}. {θα} nació del verbo {θέλω} «quiero» junto con {να}.`),
  vocab: [
    V('θα', 'θα', 'partícula de futuro'),
    V('αύριο', 'αύριο', 'mañana'),
    V('κάθε', 'κάθε', 'cada, todo'),
    V('μέρα', 'μέρα', 'día'),
    V('πάντα', 'πάντα', 'siempre'),
    V('νύχτα', 'νύχτα', 'noche'),
    V('μαζί', 'μαζί', 'junto'),
    V('περιμένω', 'περιμένω', 'esperar, aguardar'),
    V('γυρίζω', 'γυρίζω', 'volver'),
    V('χαρά', 'χαρά', 'alegría'),
  ],
  rules: [
    { n: '1', text: T('Futuro: {θα} + la misma forma que va después de {να}.') },
    { n: '2', text: T('Acción única: {θα γράψω}. Repetida: {θα γράφω}.') },
    { n: '3', text: T('Negación: {δεν θα} + verbo.') },
  ],
  notes: [
    { label: T('Dos palabras para «día»'), text: T('{ημέρα} y {μέρα} son la misma palabra. La forma corta es la más común en la conversación: {κάθε μέρα} «todos los días». Después de {κάθε} el nombre va en singular.') },
  ],
  examples: [
    { text: 'ἀγαπήσεις κύριον τὸν θεόν σου', translit: 'aghapísis kírion ton theón su', gloss: T('Griego antiguo: Amarás al Señor tu Dios.') },
    { text: 'Θα αγαπήσεις τον Κύριο, τον Θεό σου.', translit: 'tha aghapísis ton kírio, ton theó su', gloss: T('Lo mismo en griego de hoy: Amarás al Señor, tu Dios.') },
    { text: 'Αύριο θα είμαστε όλοι μαζί.', translit: 'ávrio tha ímaste óli mazí', gloss: T('Mañana estaremos todos juntos.') },
  ],
  tables: [
    { caption: T('Una vez y repetido'), head: [T('Verbo'), T('Una vez'), T('Repetido')], rows: [['γράφω', 'θα γράψω', 'θα γράφω'], ['διαβάζω', 'θα διαβάσω', 'θα διαβάζω'], ['μιλάω', 'θα μιλήσω', 'θα μιλάω'], ['βλέπω', 'θα δω', 'θα βλέπω'], ['έρχομαι', 'θα έρθω', 'θα έρχομαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El Señor vendrá» es:'), options: [T('Ο Κύριος να έρθει.'), T('Ο Κύριος θα έρθει.'), T('Ο Κύριος θα ήρθε.')], answer: 1, explanation: T('{θα} hace el futuro y pide la forma que sigue a {να}: {έρθει}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponlo en futuro: «Αύριο ___ δω τον αδελφό μου» («mañana veré a mi hermano»).'), answer: 'θα', hint: T('La partícula de futuro.'), explanation: T('{θα} va delante del verbo y no cambia con la persona.') },
    { kind: 'choose', prompt: T('¿Qué frase habla de una costumbre futura?'), options: [T('Θα διαβάσω αύριο.'), T('Θα διαβάζω κάθε μέρα.'), T('Διάβασα χθες.')], answer: 1, explanation: T('La raíz del presente después de {θα} indica repetición, y {κάθε μέρα} lo confirma.') },
    { kind: 'match', prompt: T('Une el presente con el futuro.'), pairs: [{ a: 'βλέπω', b: 'θα δω' }, { a: 'λέω', b: 'θα πω' }, { a: 'τρώω', b: 'θα φάω' }, { a: 'είμαι', b: 'θα είμαι' }], answer: [0, 1, 2, 3], explanation: T('El futuro usa la raíz del pasado; {είμαι} usa la misma forma del presente.') },
  ],
};
