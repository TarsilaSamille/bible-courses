import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Reading: the Lord\'s Prayer'),
  subtitle: T('Mt 6.9-13'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`The Lord's Prayer brings together the imperative, the subjunctive of wish and the pronouns. Read the text aloud before going on.

## The address (v. 9)

{Notre Père qui es aux cieux!} {es} is in the second person, because {qui} stands for the one being spoken to. {aux} is {à} + {les}, with {cieux} in the plural.

## Three wishes (v. 9-10)

{Que ton nom soit sanctifié}, {que ton règne vienne}, {que ta volonté soit faite}. They are three subjunctives with {que}. The first and the third are passive: {soit} + participle. {faite} has {-e} because of {volonté}, feminine.

## The requests (v. 11-13)

{Donne-nous}, {pardonne-nous}, {délivre-nous}: {tu} imperatives, with the pronoun after. {ne nous induis pas en tentation} is a negative command, and the pronoun goes before the verb.

{pardonner} takes {à} + person: {à ceux qui nous ont offensés}. The participle {offensés} is plural because of {nous}, a direct object that comes before.

## The ending (v. 13)

{c’est à toi qu’appartiennent} puts {à toi} in the spotlight. The verb is plural because it agrees with the subject, which comes after it: {le règne, la puissance et la gloire}.`),
  vocab: [
    V('sanctifier', 'sanctifier', 'to hallow'),
    V('quotidien', 'quotidien', 'daily'),
    V('pardonner', 'pardonner', 'to forgive'),
    V('offense', 'offense', 'offense'),
    V('offenser', 'offenser', 'to offend'),
    V('induire', 'induire', 'to lead into'),
    V('tentation', 'tentation', 'temptation'),
    V('délivrer', 'délivrer', 'to deliver'),
    V('malin', 'malin', 'evil one'),
    V('appartenir', 'appartenir', 'to belong'),
    V('puissance', 'puissance', 'power'),
    V('gloire', 'gloire', 'glory'),
  ],
  rules: [
    { n: '1', text: T('{que} + subjunctive at the start of a sentence: a wish.') },
    { n: '2', text: T('Request: {donne-nous}. Negative request: {ne nous induis pas}.') },
    { n: '3', text: T('{c’est} … {qui} or {que} highlights one part of the sentence.') },
  ],
  notes: [
    { label: T('malin'), text: T('{du malin} is {de} + {le malin}. Here {malin} is a noun, "the evil one". In today\'s French, the adjective {malin} usually means "clever".') },
  ],
  examples: [
    { text: 'que ta volonté soit faite sur la terre comme au ciel', gloss: T('May your will be done on earth as in heaven.') },
    { text: 'pardonne-nous nos offenses', gloss: T('Forgive us our offenses.') },
    { text: 'comme nous aussi nous pardonnons à ceux qui nous ont offensés', gloss: T('As we also forgive those who have offended us.') },
    { text: 'ne nous induis pas en tentation, mais délivre-nous du malin', gloss: T('Do not lead us into temptation, but deliver us from the evil one.') },
  ],
  tables: [
    { caption: T('The verbs of the prayer'), head: [T('Form'), T('Infinitive'), T('Mood')], rows: [['soit sanctifié', 'sanctifier', T('passive subjunctive')], ['vienne', 'venir', T('subjunctive')], ['soit faite', 'faire', T('passive subjunctive')], ['donne', 'donner', T('imperative')], ['pardonne', 'pardonner', T('imperative')], ['délivre', 'délivrer', T('imperative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why does {faite} end in {-e} in {que ta volonté soit faite}?'), options: [T('because it is an imperative'), T('because {volonté} is feminine'), T('because {ta} is plural')], answer: 1, explanation: T('In the passive, the participle agrees with the subject.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "que ton ___ vienne" ("may your kingdom come").'), answer: 'règne', hint: T('It belongs to the same family as {régner}.'), explanation: T('The Segond text uses {règne}, masculine, hence {ton}.') },
    { kind: 'choose', prompt: T('What is the subject of {appartiennent}?'), options: [T('à toi'), T('le règne, la puissance et la gloire'), T('tous les siècles')], answer: 1, explanation: T('The subject comes after the verb and has three parts: hence the plural.') },
    { kind: 'match', prompt: T('Match the request with what is asked for.'), pairs: [{ a: 'donne-nous', b: 'notre pain quotidien' }, { a: 'pardonne-nous', b: 'nos offenses' }, { a: 'délivre-nous', b: 'du malin' }], answer: [0, 1, 2], explanation: T('{donner} and {pardonner} take a direct object; {délivrer} links with {de}.') },
  ],
};
