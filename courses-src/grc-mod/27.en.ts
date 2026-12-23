import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Numbers'),
  subtitle: T('ένας, δύο, τρεις, τέσσερις'),
  section: T('Numbers and time'),
  bibleRef: ['MAT.18.20'],
  body: C(`Most numbers do not change. "One", "three" and "four" do, and so do the hundreds and "thousand".

## From one to ten

{ένα}, {δύο}, {τρία}, {τέσσερα}, {πέντε}, {έξι}, {επτά}, {οκτώ}, {εννέα}, {δέκα}. For counting, use the neuter. In conversation you will also hear {εφτά}, {οχτώ}, {εννιά}.

## Those that change

{ένας}, {μία}, {ένα} according to gender. {τρεις} and {τέσσερις} for masculine and feminine, {τρία} and {τέσσερα} for neuter: {τρεις μέρες} "three days", {τρία παιδιά} "three children".

## After ten

{έντεκα} 11, {δώδεκα} 12, {δεκατρία} 13, {δεκαπέντε} 15. {είκοσι} 20, {είκοσι ένα} 21, {τριάντα} 30, {σαράντα} 40, {πενήντα} 50, {εκατό} 100, {χίλια} 1000.

## The noun that follows

The noun is plural and in the case the sentence requires: {δώδεκα μαθητές} "twelve disciples", {βλέπω δύο αδελφούς} "I see two brothers".

## Age

With {είμαι} and {χρονών}: {Είμαι είκοσι χρονών} "I am twenty years old". The question is {Πόσων χρονών είσαι;}`),
  vocab: [
    V('δύο', 'δύο', 'two'),
    V('τρεις', 'τρεις', 'three'),
    V('τέσσερις', 'τέσσερις', 'four'),
    V('πέντε', 'πέντε', 'five'),
    V('επτά', 'επτά', 'seven'),
    V('δέκα', 'δέκα', 'ten'),
    V('δώδεκα', 'δώδεκα', 'twelve'),
    V('είκοσι', 'είκοσι', 'twenty'),
    V('σαράντα', 'σαράντα', 'forty'),
    V('εκατό', 'εκατό', 'hundred'),
    V('ψάρι', 'ψάρι', 'fish'),
  ],
  rules: [
    { n: '1', text: T('{τρεις}, {τέσσερις} with masculine and feminine; {τρία}, {τέσσερα} with neuter.') },
    { n: '2', text: T('{δύο} does not change, whatever the gender: {δύο άντρες}, {δύο γυναίκες}, {δύο παιδιά}.') },
    { n: '3', text: T('Age: {είμαι} + number + {χρονών}.') },
  ],
  notes: [
    { label: T('Compound numbers'), text: T('From 13 to 19 the number is one word: {δεκαέξι} 16. From 21 on, usually two: {τριάντα τρία} 33. The last number agrees with the noun: {είκοσι τρεις μέρες}, {είκοσι τρία βιβλία}.') },
  ],
  examples: [
    { text: 'δύο ἢ τρεῖς συνηγμένοι εἰς τὸ ἐμὸν ὄνομα', translit: 'dhío i tris sinighméni is to emón ónoma', gloss: T('Ancient Greek: Two or three gathered in my name.') },
    { text: 'Το παιδί είχε πέντε ψωμιά και δύο ψάρια.', translit: 'to pedhí íkhe pénde psomyá ke dhío psárya', gloss: T('The boy had five loaves and two fish.') },
    { text: 'Ο Ιησούς είχε δώδεκα μαθητές.', translit: 'o iisús íkhe dhódheka mathités', gloss: T('Jesus had twelve disciples.') },
  ],
  tables: [
    { caption: T('One, three and four'), head: [T('Number'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [['1', 'ένας', 'μία', 'ένα'], ['3', 'τρεις', 'τρεις', 'τρία'], ['4', 'τέσσερις', 'τέσσερις', 'τέσσερα']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Three books" is:'), options: [T('τρία βιβλία'), T('τρεις βιβλία'), T('τρία βιβλίο')], answer: 0, explanation: T('{βιβλία} is neuter plural, and the number takes the neuter form.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the number 4 in letters: "___ γυναίκες" ("four women").'), answer: 'τέσσερις', hint: T('The form for masculine and feminine.'), explanation: T('{γυναίκες} is feminine: {τέσσερις}, not {τέσσερα}.') },
    { kind: 'choose', prompt: T('"I am ten years old" is:'), options: [T('Είμαι δέκα χρονών.'), T('Έχω δέκα χρονών.'), T('Είμαι δέκα μέρες.')], answer: 0, explanation: T('Age uses {είμαι} and {χρονών}.') },
    { kind: 'match', prompt: T('Match the word with the number.'), pairs: [{ a: 'επτά', b: '7' }, { a: 'δώδεκα', b: '12' }, { a: 'σαράντα', b: '40' }, { a: 'εκατό', b: '100' }], answer: [0, 1, 2, 3], explanation: T('These numbers are frequent in Bible stories.') },
  ],
};
