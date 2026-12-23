import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Primeiro, segundo; dias e horas'),
  subtitle: T('η τρίτη μέρα, η Κυριακή, στις τρεις'),
  section: T('Números e tempo'),
  bibleRef: ['JHN.2.1', 'MRK.15.25'],
  body: C(`Os números de ordem são adjetivos e combinam com o nome.

## Os dez primeiros

{πρώτος}, {δεύτερος}, {τρίτος}, {τέταρτος}, {πέμπτος}, {έκτος}, {έβδομος}, {όγδοος}, {ένατος}, {δέκατος}. {η πρώτη μέρα} «o primeiro dia», {το τρίτο βιβλίο} «o terceiro livro».

## Os dias da semana

{Κυριακή} «domingo» vem de {Κύριος}: é o dia do Senhor. Contando dele, {Δευτέρα} é o segundo dia, {Τρίτη} o terceiro, {Τετάρτη} o quarto, {Πέμπτη} o quinto, como em português. {Παρασκευή} «sexta-feira» quer dizer «preparação», e {Σάββατο} é «sábado».

## Quando

O dia vai para o acusativo, sem preposição: {την Κυριακή} «no domingo», {την τρίτη μέρα} «no terceiro dia». A duração também: {έμεινε τρεις μέρες} «ficou três dias».

## As horas

{Τι ώρα είναι;} «Que horas são?». {Είναι τρεις} «são três». {Είναι τρεις και μισή} «são três e meia». «Às três» é {στις τρεις}. Usa-se o feminino, porque {ώρα} «hora» é feminino.`),
  vocab: [
    V('πρώτος', 'πρώτος', 'primeiro'),
    V('δεύτερος', 'δεύτερος', 'segundo'),
    V('τρίτος', 'τρίτος', 'terceiro'),
    V('Κυριακή', 'Κυριακή', 'domingo'),
    V('Σάββατο', 'Σάββατο', 'sábado'),
    V('Παρασκευή', 'Παρασκευή', 'sexta-feira'),
    V('ώρα', 'ώρα', 'hora'),
    V('μισός', 'μισός', 'meio'),
    V('πρωί', 'πρωί', 'manhã'),
    V('βράδυ', 'βράδυ', 'noite, fim do dia'),
    V('χρόνος', 'χρόνος', 'ano, tempo'),
  ],
  rules: [
    { n: '1', text: T('O ordinal combina com o nome: {ο τρίτος}, {η τρίτη}, {το τρίτο}.') },
    { n: '2', text: T('Dia e duração: acusativo sem preposição.') },
    { n: '3', text: T('«Às» + hora: {στις} + número no feminino; para «uma hora», {στη μία}.') },
  ],
  notes: [
    { label: T('Terça ou terceira'), text: T('{η Τρίτη}, com maiúscula, é a terça-feira; {η τρίτη μέρα} é o terceiro dia. Em {Δευτέρα} o acento difere do ordinal: {δεύτερη} «segunda».') },
  ],
  examples: [
    { text: 'τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο ἐν Κανὰ', translit: 'ti iméra ti tríti ghámos eyéneto en kaná', gloss: T('Grego antigo, com dativo: No terceiro dia houve um casamento em Caná.') },
    { text: 'Την τρίτη μέρα έγινε ένας γάμος στην Κανά.', translit: 'tin tríti méra éyine énas ghámos stin kaná', gloss: T('Grego de hoje, com acusativo: No terceiro dia houve um casamento em Caná.') },
    { text: 'ἦν δὲ ὥρα τρίτη', translit: 'in dhe óra tríti', gloss: T('Grego antigo, contando desde o nascer do sol: Era a hora terceira.') },
    { text: 'Την Κυριακή πάμε στην εκκλησία στις δέκα.', translit: 'tin kiriakí páme stin eklisía stis dhéka', gloss: T('No domingo vamos à igreja às dez.') },
  ],
  tables: [
    { caption: T('Os dias'), head: [T('Grego'), T('Dia'), T('Origem')], rows: [['Κυριακή', T('domingo'), T('do Senhor')], ['Δευτέρα', T('segunda-feira'), T('segunda')], ['Τρίτη', T('terça-feira'), T('terceira')], ['Τετάρτη', T('quarta-feira'), T('quarta')], ['Πέμπτη', T('quinta-feira'), T('quinta')], ['Παρασκευή', T('sexta-feira'), T('preparação')], ['Σάββατο', T('sábado'), T('descanso, do hebraico')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«No domingo» é:'), options: [T('η Κυριακή'), T('την Κυριακή'), T('στις Κυριακή')], answer: 1, explanation: T('O tempo «quando» vai para o acusativo, sem preposição.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha «primeira»: «Είναι η ___ μέρα» («é o primeiro dia»).'), answer: 'πρώτη', hint: T('{μέρα} é feminino.'), explanation: T('De {πρώτος} o feminino é {πρώτη}.') },
    { kind: 'choose', prompt: T('{Θα έρθω στις πέντε} quer dizer:'), options: [T('Virei em cinco dias'), T('Virei às cinco'), T('Virei na quinta')], answer: 1, explanation: T('{στις} + número é a hora; quinta-feira é {την Πέμπτη}.') },
    { kind: 'match', prompt: T('Ligue o número ao ordinal.'), pairs: [{ a: 'ένας', b: 'πρώτος' }, { a: 'δύο', b: 'δεύτερος' }, { a: 'τρεις', b: 'τρίτος' }, { a: 'επτά', b: 'έβδομος' }], answer: [0, 1, 2, 3], explanation: T('«Primeiro» tem raiz própria; os outros lembram o número.') },
  ],
};
