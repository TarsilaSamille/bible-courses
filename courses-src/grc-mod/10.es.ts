import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Pasados irregulares'),
  subtitle: T('είπα, είδα, ήρθα, πήγα'),
  section: T('El verbo'),
  bibleRef: ['LUK.15.20'],
  body: C(`Los verbos más usados tienen un pasado propio, que se aprende de memoria. Los finales son los mismos: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.

## Decir, ver, venir, ir

{λέω}, {είπα} (ípa) «dije»; {βλέπω}, {είδα} (ídha) «vi»; {έρχομαι} (érkhome) «vengo», {ήρθα} (írtha) «vine»; {πάω}, {πήγα} (pígha) «fui».

## Comer, tomar, encontrar, dar

{τρώω}, {έφαγα} (éfagha) «comí»; {παίρνω} (pérno) «tomo», {πήρα} (píra) «tomé»; {βρίσκω}, {βρήκα} (vríka) «encontré»; {δίνω}, {έδωσα} (édhosa) «di».

## Hacer y quedarse

{κάνω}, {έκανα} (ékana) «hice»; {μένω}, {έμεινα} (émina) «me quedé».

## Era y tenía

{είμαι} tiene un solo pasado: {ήμουν} (ímun), {ήσουν} (ísun), {ήταν} (ítan), {ήμασταν} (ímastan), {ήσασταν} (ísastan), {ήταν}. El de {έχω} es {είχα} (íkha) «tenía».

## Dos parecidas

Compara {είπα} «dije» y {είδα} «vi»: una sola letra las separa. Lee despacio.`),
  vocab: [
    V('έρχομαι', 'έρχομαι', 'venir (érkhome)'),
    V('παίρνω', 'παίρνω', 'tomar (pérno)'),
    V('είπα', 'λέω', 'dije (ípa)'),
    V('είδα', 'βλέπω', 'vi (ídha)'),
    V('ήρθα', 'έρχομαι', 'vine (írtha)'),
    V('πήγα', 'πάω', 'fui (pígha)'),
    V('έφαγα', 'τρώω', 'comí (éfagha)'),
    V('βρήκα', 'βρίσκω', 'encontré (vríka)'),
    V('έδωσα', 'δίνω', 'di (édhosa)'),
    V('ήταν', 'είμαι', 'era, estaba, eran (ítan)'),
  ],
  rules: [
    { n: '1', text: T('Los finales son los del pasado regular: {είπα}, {είπες}, {είπε}, {είπαμε}, {είπατε}, {είπαν}.') },
    { n: '2', text: T('{ήταν} es «era» y «eran», «estaba» y «estaban».') },
    { n: '3', text: T('En {έφαγα} y {έδωσα} la {ε-} cae con «nosotros» y «vosotros»: {φάγαμε}, {δώσαμε}.') },
  ],
  notes: [
    { label: T('Parientes antiguos'), text: T('Muchos de estos pasados vienen del griego del Nuevo Testamento: {εἶπεν} es hoy {είπε}, {εἶδεν} es {είδε} y {ἦλθεν} es {ήρθε}. Por eso el lector de griego moderno reconoce varias formas de la narración antigua.') },
  ],
  examples: [
    { text: 'ἦλθεν πρὸς τὸν πατέρα αὐτοῦ', translit: 'ílthen pros ton patéra aftú', gloss: T('Griego antiguo: Fue a su padre.') },
    { text: 'Ο γιος ήρθε στο σπίτι και είδε τον πατέρα του.', translit: 'o yos írthe sto spíti ke ídhe ton patéra tu', gloss: T('El hijo vino a casa y vio a su padre.') },
    { text: 'Ήμασταν στην εκκλησία.', translit: 'ímastan stin eklisía', gloss: T('Estábamos en la iglesia.') },
  ],
  tables: [
    { caption: T('Presente y pasado'), head: [T('Sentido'), T('Presente'), T('Pasado')], rows: [[T('decir'), 'λέω', 'είπα'], [T('ver'), 'βλέπω', 'είδα'], [T('venir'), 'έρχομαι', 'ήρθα'], [T('ir'), 'πάω', 'πήγα'], [T('comer'), 'τρώω', 'έφαγα'], [T('tomar'), 'παίρνω', 'πήρα'], [T('encontrar'), 'βρίσκω', 'βρήκα'], [T('dar'), 'δίνω', 'έδωσα'], [T('hacer'), 'κάνω', 'έκανα']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Είδαμε τον δάσκαλο} quiere decir:'), options: [T('Dijimos al maestro'), T('Vimos al maestro'), T('Vieron al maestro')], answer: 1, explanation: T('{είδα} es el pasado de {βλέπω}, y {-αμε} es «nosotros».') },
  exercises: [
    { kind: 'fill', prompt: T('Pasado de {έρχομαι}: «Ο άγγελος ___ στη Μαρία» («el ángel vino a María»).'), answer: ['ήρθε', 'ήλθε'], hint: T('La forma de «yo» es {ήρθα}.'), explanation: T('«Él» termina en {-ε} en el pasado.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «ellos estaban aquí»?'), options: [T('Είναι εδώ.'), T('Ήταν εδώ.'), T('Ήμασταν εδώ.')], answer: 1, explanation: T('{ήταν} vale para «él» y «ellos»; {ήμασταν} es «nosotros».') },
    { kind: 'match', prompt: T('Une el presente con el pasado.'), pairs: [{ a: 'λέω', b: 'είπα' }, { a: 'παίρνω', b: 'πήρα' }, { a: 'πάω', b: 'πήγα' }, { a: 'τρώω', b: 'έφαγα' }], answer: [0, 1, 2, 3], explanation: T('Son pasados irregulares, con raíz distinta de la del presente.') },
  ],
};
