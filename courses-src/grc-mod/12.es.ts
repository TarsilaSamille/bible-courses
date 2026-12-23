import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Querer hacer: να'),
  subtitle: T('θέλω να διαβάσω'),
  section: T('El verbo'),
  bibleRef: ['JHN.13.34'],
  body: C(`El griego moderno no tiene infinitivo. Donde el español dice «quiero leer», el griego dice «quiero que yo lea»: {θέλω να διαβάσω}.

## Los dos verbos muestran la persona

Cada verbo muestra su persona: {θέλω να γράψω} «quiero escribir», {θέλεις να γράψεις} «quieres escribir». Si la persona cambia, solo cambia el final: {θέλω να γράψεις} «quiero que escribas».

## Una vez o siempre

Después de {να} hay dos formas. Con la raíz del pasado, la acción se ve entera: {να γράψω}, de {έγραψα}. Con la raíz del presente, es habitual o está en curso: {να γράφω}. Los finales son los del presente: {-ω}, {-εις}, {-ει}, {-ουμε}, {-ετε}, {-ουν}.

## Los irregulares

{είπα} da {να πω}, {είδα} da {να δω}, {ήρθα} da {να έρθω}, {έφαγα} da {να φάω}, {πήρα} da {να πάρω}, {βρήκα} da {να βρω}.

## Qué pide να

{μπορώ να} «puedo», {πρέπει να} «hay que, debo», {ελπίζω να} «espero». {πρέπει} no cambia con la persona: {πρέπει να πάμε} «tenemos que ir».

## La negación

Con {να} se usa {μη} o {μην}, no {δεν}: {να μην πάω} «no ir».`),
  vocab: [
    V('να', 'να', 'partícula que introduce el verbo dependiente'),
    V('πρέπει', 'πρέπει', 'hay que, debe'),
    V('ελπίζω', 'ελπίζω', 'esperar, tener esperanza'),
    V('βοηθάω', 'βοηθάω', 'ayudar'),
    V('μαθαίνω', 'μαθαίνω', 'aprender'),
    V('αρχίζω', 'αρχίζω', 'empezar'),
    V('γνωρίζω', 'γνωρίζω', 'conocer'),
    V('προσεύχομαι', 'προσεύχομαι', 'orar'),
    V('μην', 'μην', 'no, con να y órdenes'),
    V('πω', 'λέω', 'diga, después de να'),
    V('δω', 'βλέπω', 'vea, después de να'),
  ],
  rules: [
    { n: '1', text: T('Verbo + {να} + verbo con final de persona: {θέλω να μάθω}.') },
    { n: '2', text: T('Acción entera: raíz del pasado, {να γράψω}. Hábito: raíz del presente, {να γράφω}.') },
    { n: '3', text: T('Después de {να}, la negación es {μη} o {μην}.') },
  ],
  notes: [
    { label: T('De dónde viene να'), text: T('{να} viene del antiguo {ἵνα} «para que, que», muy usado en el Nuevo Testamento. En Juan 13:34, {ἵνα ἀγαπᾶτε ἀλλήλους} «que os améis unos a otros» ya tiene casi la construcción de hoy: {να αγαπάτε}.') },
  ],
  examples: [
    { text: 'Θέλω να διαβάσω το βιβλίο.', translit: 'thélo na dhyaváso to vivlío', gloss: T('Quiero leer el libro.') },
    { text: 'Πρέπει να πούμε την αλήθεια.', translit: 'prépi na púme tin alíthya', gloss: T('Debemos decir la verdad.') },
    { text: 'ἵνα ἀγαπᾶτε ἀλλήλους', translit: 'ína aghapáte alílus', gloss: T('Griego antiguo: Que os améis unos a otros.') },
  ],
  tables: [
    { caption: T('Del pasado a να'), head: [T('Presente'), T('Pasado'), T('Con να')], rows: [['γράφω', 'έγραψα', 'να γράψω'], ['διαβάζω', 'διάβασα', 'να διαβάσω'], ['αγαπάω', 'αγάπησα', 'να αγαπήσω'], ['μαθαίνω', 'έμαθα', 'να μάθω'], ['λέω', 'είπα', 'να πω'], ['βλέπω', 'είδα', 'να δω'], ['έρχομαι', 'ήρθα', 'να έρθω'], ['πάω', 'πήγα', 'να πάω']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Queremos ver al Señor» es:'), options: [T('Θέλουμε να δούμε τον Κύριο.'), T('Θέλουμε να δω τον Κύριο.'), T('Θέλουμε να είδαμε τον Κύριο.')], answer: 0, explanation: T('Los dos verbos van en «nosotros», y {είδα} da {δω} después de {να}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {γράφω}, una acción única: «Θέλω να ___ ένα γράμμα» («quiero escribir una carta»).'), answer: 'γράψω', hint: T('Raíz del pasado, final de «yo» del presente.'), explanation: T('De {έγραψα} se quita {ε-} y se cambia {-α} por {-ω}.') },
    { kind: 'choose', prompt: T('¿Qué diferencia hay en {να γράφω} en vez de {να γράψω}?'), options: [T('habla de un hábito'), T('habla del pasado'), T('niega la acción')], answer: 0, explanation: T('La raíz del presente muestra la acción repetida o en curso.') },
    { kind: 'match', prompt: T('Une el pasado con la forma con να.'), pairs: [{ a: 'είπα', b: 'να πω' }, { a: 'είδα', b: 'να δω' }, { a: 'ήρθα', b: 'να έρθω' }, { a: 'πήρα', b: 'να πάρω' }], answer: [0, 1, 2, 3], explanation: T('El pasado da la raíz, y en los verbos muy usados es corta.') },
  ],
};
