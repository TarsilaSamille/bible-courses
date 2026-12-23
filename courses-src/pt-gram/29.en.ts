import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Noun and relative clauses'),
  subtitle: T('tu sabes que te amo'),
  section: T('Meaning and subordinate clauses'),
  bibleRef: ['JHN.21.15', 'MRK.4.38', 'PHP.4.7'],
  body: C(`In subordination, one clause is a part of another. The one that receives this part is the main clause; the one that serves as the part is subordinate.

## The noun clause

It plays the role of a noun. Test: replace it with {isto} "this". {tu sabes que te amo} "you know that I love you" becomes {tu sabes isto}: it is the direct object, so the clause is a direct object clause. {é bom que ores} "it is good that you pray" becomes {isto é bom}: it is a subject clause. It opens with {que} "that" for what is certain, or {se} "whether" for doubt, {não sei se ele vem} "I do not know whether he is coming". Unlike English "that", {que} is normally not left out.

## The relative clause

It plays the role of an adjective and joins a noun through a relative pronoun: {o homem que crê} "the man who believes". Test: the relative {que} can be replaced by {o qual}, {a qual} "who, which".

## With or without commas

The restrictive clause limits the noun and has no commas: {os homens que creem viverão} "the men who believe will live", only those. The explanatory one adds something about the whole and stands between commas: {Deus, que é bom, perdoa} "God, who is good, forgives".`),
  vocab: [
    V('subordinada', 'subordinada', 'subordinate clause'),
    V('principal', 'principal', 'main clause'),
    V('relativo', 'relativo', 'relative'),
    V('sabes', 'saber', 'you know'),
    V('pereçamos', 'perecer', 'that we perish'),
    V('excede', 'exceder', 'surpasses'),
    V('entendimento', 'entendimento', 'understanding'),
    V('isto', 'isto', 'this'),
  ],
  rules: [
    { n: '1', text: T('Replaceable by {isto}: noun clause. {que} replaceable by {o qual}: relative clause.') },
    { n: '2', text: T('A noun clause is named after the role it plays.') },
    { n: '3', text: T('Without commas it restricts; between commas it explains.') },
  ],
  notes: [
    { label: T('The role of the relative'), text: T('The relative pronoun also has a role in its own clause. In {o homem que veio} "the man who came", {que} is the subject of {veio}. In {o homem que vi} "the man whom I saw", {que} is the direct object of {vi}.') },
  ],
  examples: [
    { text: 'tu sabes que te amo', gloss: T('You know that I love you. "Que te amo" is a direct object clause: you know this.') },
    { text: 'não te importa que pereçamos?', gloss: T('Do you not care that we are perishing? "Que pereçamos" is a subject clause: does this not matter to you?') },
    { text: 'a paz de Deus, que excede todo o entendimento', gloss: T('The peace of God, which surpasses all understanding. Explanatory relative clause, with a comma: "que" refers back to "a paz de Deus".') },
  ],
  tables: [
    { caption: T('Noun clauses'), head: [T('Type'), T('Example'), T('Role')], rows: [[T('subject'), 'É bom que ores.', T('subject')], [T('direct object'), 'Sei que ele vive.', T('direct object')], [T('indirect object'), 'Preciso de que me ajudes.', T('indirect object')], [T('noun complement'), 'Tenho certeza de que ele vive.', T('noun complement')], [T('predicative'), 'A verdade é que ele vive.', T('subject complement')], [T('appositive'), 'Digo uma coisa: que ele vive.', T('apposition')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {tu sabes que te amo}, {que te amo} is:'), options: [T('a subject clause'), T('a relative clause'), T('a direct object clause')], answer: 2, explanation: T('It can be replaced by {isto}: {tu sabes isto}. The subject is {tu}.') },
  exercises: [
    { kind: 'fill', prompt: T('The doubt is between yes and no: "Não sei ___ ele vem" ("I do not know whether he is coming").'), answer: 'se', hint: T('A two-letter conjunction that opens a noun clause.'), explanation: T('For what is certain use {que}; for doubt, {se}.') },
    { kind: 'choose', prompt: T('In {a paz de Deus, que excede todo o entendimento}, the relative clause is:'), options: [T('restrictive'), T('a subject clause'), T('explanatory')], answer: 2, explanation: T('The comma shows that it says something about the peace of God as a whole, without singling out one kind.') },
    { kind: 'match', prompt: T('What type of clause does {que} open?'), pairs: [{ a: 'É bom que ores.', b: T('subject') }, { a: 'Espero que venhas.', b: T('direct object') }, { a: 'A verdade é que ele vive.', b: T('predicative') }, { a: 'Vi o homem que crê.', b: T('relative') }], answer: [0, 1, 2, 3], explanation: T('The first three can be replaced by {isto}; in the last, {que} refers back to {o homem}.') },
  ],
};
