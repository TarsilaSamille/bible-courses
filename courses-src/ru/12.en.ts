import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('This, that, who, which'),
  subtitle: T('этот, тот, кто, который'),
  section: T('Pronouns and numerals'),
  bibleRef: ['1JN.4.8', '1JN.4.16', 'JHN.1.15'],
  body: C(`After "I" and "my" come the words that point and the words that join one clause to another.

## This and that

{этот} "this" and {тот} "that" change with the noun: {этот дом}, {эта книга}, {это слово}, {эти люди}; {тот}, {та}, {то}, {те}.

{это} alone at the beginning means "this is" and does not change: {Это мой дом} "This is my house", {Это мои братья} "These are my brothers".

## Who and what

{кто} is for people and {что} for things. {что} also joins clauses: {я знаю, что Он там} "I know that He is there".

## The pair {кто… тот}

{Кто не любит, тот не знает Бога}: "whoever does not love does not know God". {тот} picks up {кто}.

## {который}, "who, which, that"

{который} takes the gender and number of the noun before it, but its case comes from its role in its own clause. In {книга, которую я читаю} "the book that I read", it is feminine because of {книга} and accusative because it is the object of {читаю}. Before it there is a comma, sometimes with a preposition in between: {дом, в котором я живу} "the house in which I live".`),
  vocab: [
    V('этот', 'этот', 'this'),
    V('тот', 'тот', 'that'),
    V('который', 'который', 'who, which, that'),
    V('какой', 'какой', 'what kind of, which'),
    V('где', 'где', 'where'),
    V('когда', 'когда', 'when'),
    V('познать', 'познать', 'to come to know'),
    V('сказать', 'сказать', 'to say'),
    V('читать', 'читать', 'to read'),
    V('иметь', 'иметь', 'to have'),
  ],
  rules: [
    { n: '1', text: T('{этот} and {тот} agree with the noun; {это} "this is" does not change.') },
    { n: '2', text: T('{который}: gender and number of the noun before it, case from its own clause.') },
    { n: '3', text: T('A comma goes before the clause with {который}.') },
  ],
  notes: [
    { label: T('The old {сей}'), text: T('The Synodal Bible still uses {сей}, {сия}, {сие}, {сии}, "this, these", in place of {этот}: {слова сии} "these words".') },
  ],
  examples: [
    { text: 'Кто не любит, тот не познал Бога', translit: 'Kto ne lyubit, tot ne poznal Boga', gloss: T('Whoever does not love has not come to know God.') },
    { text: 'И мы познали любовь, которую имеет к нам Бог', translit: 'I mɨ poznali lyubov’, kotoruyu imeyet k nam Bog', gloss: T('And we have come to know the love that God has for us.') },
    { text: 'Сей был Тот, о Котором я сказал', translit: 'Sey bɨl Tot, o Kotorom ya skazal', gloss: T('This was he of whom I spoke.') },
  ],
  tables: [
    { caption: T('который in the cases'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter'), 'Plural'], rows: [[T('nominative'), 'который', 'которая', 'которое', 'которые'], [T('genitive'), 'которого', 'которой', 'которого', 'которых'], [T('dative'), 'которому', 'которой', 'которому', 'которым'], [T('accusative (thing)'), 'который', 'которую', 'которое', 'которые'], [T('accusative (person)'), 'которого', 'которую', 'которое', 'которых'], ['instrumental', 'которым', 'которой', 'которым', 'которыми'], [T('prepositional'), 'котором', 'которой', 'котором', 'которых']] },
  ],
  exercise: { kind: 'choose', prompt: T('"These are my books" begins with:'), options: [T('Это'), T('Эти'), T('Этот')], answer: 0, explanation: T('To introduce something, {это} stays the same with any gender and number: {Это мои книги}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {который}: "сестра, ___ я люблю" ("the sister whom I love").'), answer: 'которую', hint: T('Feminine, direct object.'), explanation: T('The gender comes from {сестра}, the accusative from {люблю}.') },
    { kind: 'choose', prompt: T('In {дом, в котором я живу}, the case of {котором} comes from:'), options: [T('{в} "in"'), T('{дом}'), T('{я}')], answer: 0, explanation: T('{дом} gives the gender; the preposition {в}, for place, gives the prepositional.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'этот', b: T('this') }, { a: 'тот', b: T('that') }, { a: 'кто', b: T('who') }, { a: 'где', b: T('where') }], answer: [0, 1, 2, 3], explanation: T('{этот} and {тот} point; {кто} and {где} ask.') },
  ],
};
