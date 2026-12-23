import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Primero, segundo; días y horas'),
  subtitle: T('η τρίτη μέρα, η Κυριακή, στις τρεις'),
  section: T('Números y tiempo'),
  bibleRef: ['JHN.2.1', 'MRK.15.25'],
  body: C(`Los números de orden son adjetivos y concuerdan con el nombre.

## Los diez primeros

{πρώτος}, {δεύτερος}, {τρίτος}, {τέταρτος}, {πέμπτος}, {έκτος}, {έβδομος}, {όγδοος}, {ένατος}, {δέκατος}. {η πρώτη μέρα} «el primer día», {το τρίτο βιβλίο} «el tercer libro».

## Los días de la semana

{Κυριακή} «domingo» viene de {Κύριος}: es el día del Señor. Contando desde él, {Δευτέρα} «lunes» es el segundo día, {Τρίτη} «martes» el tercero, {Τετάρτη} «miércoles» el cuarto, {Πέμπτη} «jueves» el quinto. {Παρασκευή} «viernes» quiere decir «preparación», y {Σάββατο} es «sábado».

## Cuándo

El día va en acusativo, sin preposición: {την Κυριακή} «el domingo», {την τρίτη μέρα} «al tercer día». La duración también: {έμεινε τρεις μέρες} «se quedó tres días».

## Las horas

{Τι ώρα είναι;} «¿Qué hora es?». {Είναι τρεις} «son las tres». {Είναι τρεις και μισή} «son las tres y media». «A las tres» es {στις τρεις}. Se usa el femenino, porque {ώρα} «hora» es femenino.`),
  vocab: [
    V('πρώτος', 'πρώτος', 'primero'),
    V('δεύτερος', 'δεύτερος', 'segundo'),
    V('τρίτος', 'τρίτος', 'tercero'),
    V('Κυριακή', 'Κυριακή', 'domingo'),
    V('Σάββατο', 'Σάββατο', 'sábado'),
    V('Παρασκευή', 'Παρασκευή', 'viernes'),
    V('ώρα', 'ώρα', 'hora'),
    V('μισός', 'μισός', 'medio'),
    V('πρωί', 'πρωί', 'mañana'),
    V('βράδυ', 'βράδυ', 'noche, final del día'),
    V('χρόνος', 'χρόνος', 'año, tiempo'),
  ],
  rules: [
    { n: '1', text: T('El ordinal concuerda con el nombre: {ο τρίτος}, {η τρίτη}, {το τρίτο}.') },
    { n: '2', text: T('Día y duración: acusativo sin preposición.') },
    { n: '3', text: T('«A las» + hora: {στις} + número en femenino; para «la una», {στη μία}.') },
  ],
  notes: [
    { label: T('Martes o tercera'), text: T('{η Τρίτη}, con mayúscula, es el martes; {η τρίτη μέρα} es el tercer día. En {Δευτέρα} el acento difiere del ordinal: {δεύτερη} «segunda».') },
  ],
  examples: [
    { text: 'τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο ἐν Κανὰ', translit: 'ti iméra ti tríti ghámos eyéneto en kaná', gloss: T('Griego antiguo, con dativo: Al tercer día hubo una boda en Caná.') },
    { text: 'Την τρίτη μέρα έγινε ένας γάμος στην Κανά.', translit: 'tin tríti méra éyine énas ghámos stin kaná', gloss: T('Griego de hoy, con acusativo: Al tercer día hubo una boda en Caná.') },
    { text: 'ἦν δὲ ὥρα τρίτη', translit: 'in dhe óra tríti', gloss: T('Griego antiguo, contando desde la salida del sol: Era la hora tercera.') },
    { text: 'Την Κυριακή πάμε στην εκκλησία στις δέκα.', translit: 'tin kiriakí páme stin eklisía stis dhéka', gloss: T('El domingo vamos a la iglesia a las diez.') },
  ],
  tables: [
    { caption: T('Los días'), head: [T('Griego'), T('Día'), T('Origen')], rows: [['Κυριακή', T('domingo'), T('del Señor')], ['Δευτέρα', T('lunes'), T('segunda')], ['Τρίτη', T('martes'), T('tercera')], ['Τετάρτη', T('miércoles'), T('cuarta')], ['Πέμπτη', T('jueves'), T('quinta')], ['Παρασκευή', T('viernes'), T('preparación')], ['Σάββατο', T('sábado'), T('descanso, del hebreo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«El domingo», como tiempo («vendré el domingo»), es:'), options: [T('η Κυριακή'), T('την Κυριακή'), T('στις Κυριακή')], answer: 1, explanation: T('El tiempo «cuándo» va en acusativo, sin preposición.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon «primera»: «Είναι η ___ μέρα» («es el primer día»).'), answer: 'πρώτη', hint: T('{μέρα} es femenino.'), explanation: T('De {πρώτος} el femenino es {πρώτη}.') },
    { kind: 'choose', prompt: T('{Θα έρθω στις πέντε} quiere decir:'), options: [T('Vendré en cinco días'), T('Vendré a las cinco'), T('Vendré el jueves')], answer: 1, explanation: T('{στις} + número es la hora; el jueves es {την Πέμπτη}.') },
    { kind: 'match', prompt: T('Une el número con el ordinal.'), pairs: [{ a: 'ένας', b: 'πρώτος' }, { a: 'δύο', b: 'δεύτερος' }, { a: 'τρεις', b: 'τρίτος' }, { a: 'επτά', b: 'έβδομος' }], answer: [0, 1, 2, 3], explanation: T('«Primero» tiene raíz propia; los otros recuerdan al número.') },
  ],
};
