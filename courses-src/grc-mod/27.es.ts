import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Los números'),
  subtitle: T('ένας, δύο, τρεις, τέσσερις'),
  section: T('Números y tiempo'),
  bibleRef: ['MAT.18.20'],
  body: C(`La mayoría de los números no cambia. Cambian «uno», «tres» y «cuatro», además de las centenas y de «mil».

## De uno a diez

{ένα}, {δύο}, {τρία}, {τέσσερα}, {πέντε}, {έξι}, {επτά}, {οκτώ}, {εννέα}, {δέκα}. Para contar se usa el neutro. En la conversación oirás también {εφτά}, {οχτώ}, {εννιά}.

## Los que cambian

{ένας}, {μία}, {ένα} según el género. {τρεις} y {τέσσερις} para masculino y femenino, {τρία} y {τέσσερα} para neutro: {τρεις μέρες} «tres días», {τρία παιδιά} «tres niños».

## Después de diez

{έντεκα} 11, {δώδεκα} 12, {δεκατρία} 13, {δεκαπέντε} 15. {είκοσι} 20, {είκοσι ένα} 21, {τριάντα} 30, {σαράντα} 40, {πενήντα} 50, {εκατό} 100, {χίλια} 1000.

## El nombre que sigue

El nombre va en plural y en el caso que pide la frase: {δώδεκα μαθητές} «doce discípulos», {βλέπω δύο αδελφούς} «veo a dos hermanos».

## La edad

Con {είμαι} y {χρονών}: {Είμαι είκοσι χρονών} «tengo veinte años». La pregunta es {Πόσων χρονών είσαι;}`),
  vocab: [
    V('δύο', 'δύο', 'dos'),
    V('τρεις', 'τρεις', 'tres'),
    V('τέσσερις', 'τέσσερις', 'cuatro'),
    V('πέντε', 'πέντε', 'cinco'),
    V('επτά', 'επτά', 'siete'),
    V('δέκα', 'δέκα', 'diez'),
    V('δώδεκα', 'δώδεκα', 'doce'),
    V('είκοσι', 'είκοσι', 'veinte'),
    V('σαράντα', 'σαράντα', 'cuarenta'),
    V('εκατό', 'εκατό', 'cien'),
    V('ψάρι', 'ψάρι', 'pez'),
  ],
  rules: [
    { n: '1', text: T('{τρεις}, {τέσσερις} con masculino y femenino; {τρία}, {τέσσερα} con neutro.') },
    { n: '2', text: T('{δύο} no cambia, sea cual sea el género: {δύο άντρες}, {δύο γυναίκες}, {δύο παιδιά}.') },
    { n: '3', text: T('Edad: {είμαι} + número + {χρονών}.') },
  ],
  notes: [
    { label: T('Números compuestos'), text: T('De 13 a 19 se escribe una sola palabra: {δεκαέξι} 16. Desde 21, por lo general dos: {τριάντα τρία} 33. El último número concuerda con el nombre: {είκοσι τρεις μέρες}, {είκοσι τρία βιβλία}.') },
  ],
  examples: [
    { text: 'δύο ἢ τρεῖς συνηγμένοι εἰς τὸ ἐμὸν ὄνομα', translit: 'dhío i tris sinighméni is to emón ónoma', gloss: T('Griego antiguo: Dos o tres reunidos en mi nombre.') },
    { text: 'Το παιδί είχε πέντε ψωμιά και δύο ψάρια.', translit: 'to pedhí íkhe pénde psomyá ke dhío psárya', gloss: T('El niño tenía cinco panes y dos peces.') },
    { text: 'Ο Ιησούς είχε δώδεκα μαθητές.', translit: 'o iisús íkhe dhódheka mathités', gloss: T('Jesús tenía doce discípulos.') },
  ],
  tables: [
    { caption: T('Uno, tres y cuatro'), head: [T('Número'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [['1', 'ένας', 'μία', 'ένα'], ['3', 'τρεις', 'τρεις', 'τρία'], ['4', 'τέσσερις', 'τέσσερις', 'τέσσερα']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tres libros» es:'), options: [T('τρία βιβλία'), T('τρεις βιβλία'), T('τρία βιβλίο')], answer: 0, explanation: T('{βιβλία} es neutro plural, y el número toma la forma neutra.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe con letras el número 4: «___ γυναίκες» («cuatro mujeres»).'), answer: 'τέσσερις', hint: T('Forma del masculino y del femenino.'), explanation: T('{γυναίκες} es femenino: {τέσσερις}, no {τέσσερα}.') },
    { kind: 'choose', prompt: T('«Tengo diez años» es:'), options: [T('Είμαι δέκα χρονών.'), T('Έχω δέκα χρονών.'), T('Είμαι δέκα μέρες.')], answer: 0, explanation: T('La edad usa {είμαι} y {χρονών}.') },
    { kind: 'match', prompt: T('Une la palabra con el número.'), pairs: [{ a: 'επτά', b: '7' }, { a: 'δώδεκα', b: '12' }, { a: 'σαράντα', b: '40' }, { a: 'εκατό', b: '100' }], answer: [0, 1, 2, 3], explanation: T('Son números frecuentes en los relatos bíblicos.') },
  ],
};
