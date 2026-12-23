import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Os números'),
  subtitle: T('ένας, δύο, τρεις, τέσσερις'),
  section: T('Números e tempo'),
  bibleRef: ['MAT.18.20'],
  body: C(`A maioria dos números não muda. Mudam «um», «três» e «quatro», além das centenas e de «mil».

## De um a dez

{ένα}, {δύο}, {τρία}, {τέσσερα}, {πέντε}, {έξι}, {επτά}, {οκτώ}, {εννέα}, {δέκα}. Para contar usa-se o neutro. Na conversa você ouvirá também {εφτά}, {οχτώ}, {εννιά}.

## Os que mudam

{ένας}, {μία}, {ένα} conforme o gênero. {τρεις} e {τέσσερις} para masculino e feminino, {τρία} e {τέσσερα} para neutro: {τρεις μέρες} «três dias», {τρία παιδιά} «três crianças».

## Depois de dez

{έντεκα} 11, {δώδεκα} 12, {δεκατρία} 13, {δεκαπέντε} 15. {είκοσι} 20, {είκοσι ένα} 21, {τριάντα} 30, {σαράντα} 40, {πενήντα} 50, {εκατό} 100, {χίλια} 1000.

## O nome que segue

O nome fica no plural e no caso que a frase pede: {δώδεκα μαθητές} «doze discípulos», {βλέπω δύο αδελφούς} «vejo dois irmãos».

## A idade

Com {είμαι} e {χρονών}: {Είμαι είκοσι χρονών} «tenho vinte anos». A pergunta é {Πόσων χρονών είσαι;}`),
  vocab: [
    V('δύο', 'δύο', 'dois'),
    V('τρεις', 'τρεις', 'três'),
    V('τέσσερις', 'τέσσερις', 'quatro'),
    V('πέντε', 'πέντε', 'cinco'),
    V('επτά', 'επτά', 'sete'),
    V('δέκα', 'δέκα', 'dez'),
    V('δώδεκα', 'δώδεκα', 'doze'),
    V('είκοσι', 'είκοσι', 'vinte'),
    V('σαράντα', 'σαράντα', 'quarenta'),
    V('εκατό', 'εκατό', 'cem'),
    V('ψάρι', 'ψάρι', 'peixe'),
  ],
  rules: [
    { n: '1', text: T('{τρεις}, {τέσσερις} com masculino e feminino; {τρία}, {τέσσερα} com neutro.') },
    { n: '2', text: T('{δύο} não muda, seja qual for o gênero: {δύο άντρες}, {δύο γυναίκες}, {δύο παιδιά}.') },
    { n: '3', text: T('Idade: {είμαι} + número + {χρονών}.') },
  ],
  notes: [
    { label: T('Números compostos'), text: T('De 13 a 19 escreve-se uma palavra só: {δεκαέξι} 16. A partir de 21, em geral duas: {τριάντα τρία} 33. O último número combina com o nome: {είκοσι τρεις μέρες}, {είκοσι τρία βιβλία}.') },
  ],
  examples: [
    { text: 'δύο ἢ τρεῖς συνηγμένοι εἰς τὸ ἐμὸν ὄνομα', translit: 'dhío i tris sinighméni is to emón ónoma', gloss: T('Grego antigo: Dois ou três reunidos em meu nome.') },
    { text: 'Το παιδί είχε πέντε ψωμιά και δύο ψάρια.', translit: 'to pedhí íkhe pénde psomyá ke dhío psárya', gloss: T('O menino tinha cinco pães e dois peixes.') },
    { text: 'Ο Ιησούς είχε δώδεκα μαθητές.', translit: 'o iisús íkhe dhódheka mathités', gloss: T('Jesus tinha doze discípulos.') },
  ],
  tables: [
    { caption: T('Um, três e quatro'), head: [T('Número'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [['1', 'ένας', 'μία', 'ένα'], ['3', 'τρεις', 'τρεις', 'τρία'], ['4', 'τέσσερις', 'τέσσερις', 'τέσσερα']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Três livros» é:'), options: [T('τρία βιβλία'), T('τρεις βιβλία'), T('τρία βιβλίο')], answer: 0, explanation: T('{βιβλία} é neutro plural, e o número toma a forma neutra.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva por extenso o número 4: «___ γυναίκες» («quatro mulheres»).'), answer: 'τέσσερις', hint: T('Forma do masculino e do feminino.'), explanation: T('{γυναίκες} é feminino: {τέσσερις}, não {τέσσερα}.') },
    { kind: 'choose', prompt: T('«Tenho dez anos» é:'), options: [T('Είμαι δέκα χρονών.'), T('Έχω δέκα χρονών.'), T('Είμαι δέκα μέρες.')], answer: 0, explanation: T('A idade usa {είμαι} e {χρονών}.') },
    { kind: 'match', prompt: T('Ligue a palavra ao número.'), pairs: [{ a: 'επτά', b: '7' }, { a: 'δώδεκα', b: '12' }, { a: 'σαράντα', b: '40' }, { a: 'εκατό', b: '100' }], answer: [0, 1, 2, 3], explanation: T('São números frequentes nas narrativas bíblicas.') },
  ],
};
