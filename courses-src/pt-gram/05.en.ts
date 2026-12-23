import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Adverb, preposition, conjunction and interjection'),
  subtitle: T('mansamente, com, porque, ah!'),
  section: T('Words and word classes'),
  bibleRef: ['PSA.23.2', 'JHN.1.1', 'MAT.26.41'],
  body: C(`These four classes are invariable: they have no masculine, feminine or plural.

## The adverb

It modifies a verb, an adjective or another adverb. It shows time, {hoje} "today"; place, {ali} "there"; manner, {mansamente} "gently"; negation, {não} "not"; degree, {muito} "very". Since it does not vary, we say {elas estão muito cansadas} "they are very tired".

## The preposition

It links two words and makes the second depend on the first: {luz do mundo} "light of the world", {creio em Deus} "I believe in God". The most common are {a} "to", {com} "with", {de} "of", {em} "in", {para} "for", {por} "by", {sem} "without" and {sobre} "on". Several merge with the article: {de} + {o} gives {do}, {em} + {a} gives {na}, {por} + {o} gives {pelo}.

## The conjunction

It links clauses, or words with the same role: {vigiai e orai} "watch and pray". It can add, {e} "and"; oppose, {mas} "but"; explain, {porque} "because"; set a condition, {se} "if".

## The interjection

It expresses emotion in a single word: {ah!}, {ai!} "ouch, alas", {oh!}.

## Set phrases

Two or more words can do the work of one: {de manhã} "in the morning" acts as an adverb, {diante de} "before" as a preposition, {para que} "so that" as a conjunction.`),
  vocab: [
    V('advérbio', 'advérbio', 'adverb'),
    V('preposição', 'preposição', 'preposition'),
    V('conjunção', 'conjunção', 'conjunction'),
    V('interjeição', 'interjeição', 'interjection'),
    V('mansamente', 'mansamente', 'gently'),
    V('vigiai', 'vigiar', 'watch'),
    V('tentação', 'tentação', 'temptation'),
    V('princípio', 'princípio', 'beginning'),
    V('hoje', 'hoje', 'today'),
  ],
  rules: [
    { n: '1', text: T('The adverb does not agree: {muito cansadas}, {muito cansado}.') },
    { n: '2', text: T('A preposition makes one word depend on another.') },
    { n: '3', text: T('A conjunction links clauses or terms with the same role.') },
  ],
  notes: [
    { label: T('When {muito} varies'), text: T('Before a noun, {muito} is not an adverb but an indefinite pronoun, and it agrees: {muita paz} "much peace", {muitas moradas} "many dwellings". Next to an adjective or a verb it stays {muito}.') },
  ],
  examples: [
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('He gently leads me to quiet waters. The adverb "mansamente" says how he leads; "a" is a preposition.') },
    { text: 'No princípio, era o Verbo', gloss: T('In the beginning was the Word. "No" is the preposition "em" joined to the article "o".') },
    { text: 'Vigiai e orai, para que não entreis em tentação', gloss: T('Watch and pray, so that you do not enter into temptation. "E" adds two commands; "para que" shows the purpose.') },
  ],
  tables: [
    { caption: T('Preposition with article'), head: [T('Preposition'), '+ o', '+ a', '+ os', '+ as'], rows: [['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['por', 'pelo', 'pela', 'pelos', 'pelas'], ['a', 'ao', 'à', 'aos', 'às']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: "Elas estão ___ cansadas" ("They are very tired").'), options: [T('muitas'), T('muita'), T('muito')], answer: 2, explanation: T('Next to the adjective {cansadas}, the word is an adverb and does not vary.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {por} + {o}: "andou ___ vale" ("walked through the valley").'), answer: 'pelo', hint: T('It begins like {pela}.'), explanation: T('{por} merges with the definite article: {pelo}, {pela}, {pelos}, {pelas}.') },
    { kind: 'choose', prompt: T('In {vigiai e orai}, {e} is:'), options: [T('a preposition'), T('an adverb'), T('a conjunction')], answer: 2, explanation: T('It links two clauses without making one depend on the other.') },
    { kind: 'match', prompt: T('Match the word with its class.'), pairs: [{ a: 'ali', b: T('adverb') }, { a: 'sem', b: T('preposition') }, { a: 'mas', b: T('conjunction') }, { a: 'ah!', b: T('interjection') }], answer: [0, 1, 2, 3], explanation: T('{ali} shows place, {sem} links two nouns, {mas} opposes and {ah!} expresses emotion.') },
  ],
};
