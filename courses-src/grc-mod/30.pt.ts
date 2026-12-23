import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('As preposições'),
  subtitle: T('στο σπίτι, με τον Πέτρο, για εσένα'),
  section: T('A frase'),
  bibleRef: ['MAT.28.20'],
  body: C(`As preposições comuns pedem acusativo. São poucas e fazem muito trabalho.

## As cinco principais

{σε} «em, a»: {στο σπίτι}. {από} «de, desde, por»: {από την πόλη}. {με} «com»: {με τον Πέτρο}. {για} «para, por, sobre»: {για τον κόσμο}. {χωρίς} «sem»: {χωρίς φόβο}.

## Outras

{προς} «em direção a», {μέχρι} «até», {μετά} «depois de», {πριν} «antes de». As duas últimas vêm muitas vezes com {από}: {μετά από τρεις μέρες} «depois de três dias».

## Combinações de lugar

Um advérbio mais {σε} ou {από} dá o lugar exato: {μέσα σε} «dentro de», {πάνω σε} «sobre», {κοντά σε} «perto de», {μπροστά σε} «diante de»; {κάτω από} «embaixo de», {πίσω από} «atrás de». {Το βιβλίο είναι πάνω στο κρεβάτι} «o livro está em cima da cama».

## Junto

«Com» uma pessoa se reforça com {μαζί}: {μαζί με τον Παύλο} «junto com Paulo». Com pronome, usa-se o curto: {μαζί μου} «comigo», {μαζί σας} «convosco», {κοντά μας} «perto de nós».`),
  vocab: [
    V('προς', 'προς', 'em direção a'),
    V('μέχρι', 'μέχρι', 'até'),
    V('μετά', 'μετά', 'depois'),
    V('πριν', 'πριν', 'antes'),
    V('πάνω', 'πάνω', 'em cima'),
    V('κάτω', 'κάτω', 'embaixo'),
    V('πίσω', 'πίσω', 'atrás'),
    V('μπροστά', 'μπροστά', 'na frente'),
    V('βουνό', 'βουνό', 'monte'),
    V('θάλασσα', 'θάλασσα', 'mar'),
  ],
  rules: [
    { n: '1', text: T('Preposição comum + acusativo: {με τον φίλο μου}.') },
    { n: '2', text: T('Advérbio + {σε} ou {από}: {πάνω στο βουνό}, {κάτω από τη γη}.') },
    { n: '3', text: T('Advérbio + pronome curto: {μαζί μου}, {κοντά σου}.') },
  ],
  notes: [
    { label: T('Menos casos que antes'), text: T('No Novo Testamento a preposição podia pedir genitivo, dativo ou acusativo, às vezes com sentidos diferentes: {μετά} com genitivo era «com». Hoje «com» é {με}, e {μετά} ficou com o sentido de «depois».') },
  ],
  examples: [
    { text: 'ἐγὼ μεθ’ ὑμῶν εἰμι πάσας τὰς ἡμέρας', translit: 'eghó meth imón imi pásas tas iméras', gloss: T('Grego antigo: Eu estou convosco todos os dias.') },
    { text: 'Εγώ είμαι μαζί σας κάθε μέρα.', translit: 'eghó íme mazí sas káthe méra', gloss: T('Grego de hoje: Eu estou convosco todos os dias.') },
    { text: 'Ο Ιησούς ανέβηκε στο βουνό με τους μαθητές του.', translit: 'o iisús anévike sto vunó me tus mathités tu', gloss: T('Jesus subiu ao monte com os seus discípulos.') },
  ],
  tables: [
    { caption: T('Preposições'), head: [T('Preposição'), T('Sentido'), T('Exemplo')], rows: [['σε', T('em, a'), 'στην πόλη'], ['από', T('de, desde, por'), 'από τον ουρανό'], ['με', T('com'), 'με τα παιδιά'], ['για', T('para, sobre'), 'για την ειρήνη'], ['χωρίς', T('sem'), 'χωρίς νερό'], ['μέχρι', T('até'), 'μέχρι το πρωί']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Com o meu irmão» é:'), options: [T('με τον αδελφό μου'), T('με ο αδελφός μου'), T('με του αδελφού μου')], answer: 0, explanation: T('{με} pede acusativo: {τον αδελφό}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «sem»: «___ αγάπη δεν μπορούμε να ζήσουμε» («sem amor não podemos viver»).'), answer: ['χωρίς', 'δίχως'], hint: T('O contrário de «com».'), explanation: T('{χωρίς} é a palavra comum para «sem».') },
    { kind: 'choose', prompt: T('«O livro está em cima da mesa» começa com {Το βιβλίο είναι}. Como continua?'), options: [T('πάνω στο τραπέζι'), T('κάτω από το τραπέζι'), T('μακριά από το τραπέζι')], answer: 0, explanation: T('{πάνω σε} é «em cima de»; {κάτω από} é «embaixo de», e {μακριά από}, «longe de».') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'με', b: 'χωρίς' }, { a: 'πριν', b: 'μετά' }, { a: 'πάνω σε', b: 'κάτω από' }, { a: 'μπροστά σε', b: 'πίσω από' }], answer: [0, 1, 2, 3], explanation: T('Repare que «sobre» e «diante» vão com {σε}, «embaixo» e «atrás» com {από}.') },
  ],
};
