import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Las preposiciones'),
  subtitle: T('στο σπίτι, με τον Πέτρο, για εσένα'),
  section: T('La frase'),
  bibleRef: ['MAT.28.20'],
  body: C(`Las preposiciones comunes piden acusativo. Son pocas y hacen mucho trabajo.

## Las cinco principales

{σε} «en, a»: {στο σπίτι}. {από} «de, desde, por»: {από την πόλη}. {με} «con»: {με τον Πέτρο}. {για} «para, por, sobre»: {για τον κόσμο}. {χωρίς} «sin»: {χωρίς φόβο}.

## Otras

{προς} «hacia», {μέχρι} «hasta», {μετά} «después de», {πριν} «antes de». Las dos últimas van muchas veces con {από}: {μετά από τρεις μέρες} «después de tres días».

## Combinaciones de lugar

Un adverbio más {σε} o {από} da el lugar exacto: {μέσα σε} «dentro de», {πάνω σε} «sobre», {κοντά σε} «cerca de», {μπροστά σε} «delante de»; {κάτω από} «debajo de», {πίσω από} «detrás de». {Το βιβλίο είναι πάνω στο κρεβάτι} «el libro está encima de la cama».

## Junto

«Con» una persona se refuerza con {μαζί}: {μαζί με τον Παύλο} «junto con Pablo». Con pronombre se usa el corto: {μαζί μου} «conmigo», {μαζί σας} «con vosotros», {κοντά μας} «cerca de nosotros».`),
  vocab: [
    V('προς', 'προς', 'hacia'),
    V('μέχρι', 'μέχρι', 'hasta'),
    V('μετά', 'μετά', 'después'),
    V('πριν', 'πριν', 'antes'),
    V('πάνω', 'πάνω', 'encima'),
    V('κάτω', 'κάτω', 'debajo'),
    V('πίσω', 'πίσω', 'detrás'),
    V('μπροστά', 'μπροστά', 'delante'),
    V('βουνό', 'βουνό', 'monte'),
    V('θάλασσα', 'θάλασσα', 'mar'),
  ],
  rules: [
    { n: '1', text: T('Preposición común + acusativo: {με τον φίλο μου}.') },
    { n: '2', text: T('Adverbio + {σε} o {από}: {πάνω στο βουνό}, {κάτω από τη γη}.') },
    { n: '3', text: T('Adverbio + pronombre corto: {μαζί μου}, {κοντά σου}.') },
  ],
  notes: [
    { label: T('Menos casos que antes'), text: T('En el Nuevo Testamento la preposición podía pedir genitivo, dativo o acusativo, a veces con sentidos distintos: {μετά} con genitivo era «con». Hoy «con» es {με}, y {μετά} quedó con el sentido de «después».') },
  ],
  examples: [
    { text: 'ἐγὼ μεθ’ ὑμῶν εἰμι πάσας τὰς ἡμέρας', translit: 'eghó meth imón imi pásas tas iméras', gloss: T('Griego antiguo: Yo estoy con vosotros todos los días.') },
    { text: 'Εγώ είμαι μαζί σας κάθε μέρα.', translit: 'eghó íme mazí sas káthe méra', gloss: T('Griego de hoy: Yo estoy con vosotros todos los días.') },
    { text: 'Ο Ιησούς ανέβηκε στο βουνό με τους μαθητές του.', translit: 'o iisús anévike sto vunó me tus mathités tu', gloss: T('Jesús subió al monte con sus discípulos.') },
  ],
  tables: [
    { caption: T('Preposiciones'), head: [T('Preposición'), T('Sentido'), T('Ejemplo')], rows: [['σε', T('en, a'), 'στην πόλη'], ['από', T('de, desde, por'), 'από τον ουρανό'], ['με', T('con'), 'με τα παιδιά'], ['για', T('para, sobre'), 'για την ειρήνη'], ['χωρίς', T('sin'), 'χωρίς νερό'], ['μέχρι', T('hasta'), 'μέχρι το πρωί']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Con mi hermano» es:'), options: [T('με τον αδελφό μου'), T('με ο αδελφός μου'), T('με του αδελφού μου')], answer: 0, explanation: T('{με} pide acusativo: {τον αδελφό}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «sin»: «___ αγάπη δεν μπορούμε να ζήσουμε» («sin amor no podemos vivir»).'), answer: ['χωρίς', 'δίχως'], hint: T('Lo contrario de «con».'), explanation: T('{χωρίς} es la palabra común para «sin».') },
    { kind: 'choose', prompt: T('«El libro está encima de la mesa» empieza con {Το βιβλίο είναι}. ¿Cómo sigue?'), options: [T('πάνω στο τραπέζι'), T('κάτω από το τραπέζι'), T('μακριά από το τραπέζι')], answer: 0, explanation: T('{πάνω σε} es «encima de»; {κάτω από} es «debajo de», y {μακριά από}, «lejos de».') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'με', b: 'χωρίς' }, { a: 'πριν', b: 'μετά' }, { a: 'πάνω σε', b: 'κάτω από' }, { a: 'μπροστά σε', b: 'πίσω από' }], answer: [0, 1, 2, 3], explanation: T('Fíjate en que «encima» y «delante» van con {σε}, «debajo» y «detrás» con {από}.') },
  ],
};
