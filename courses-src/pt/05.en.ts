import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Reading: John 1:1-5'),
  subtitle: T('No princípio, era o Verbo'),
  section: T('Reading'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Read the five verses slowly. You already know almost all the verbs.

## Verses 1 and 2

{No princípio, era o Verbo} "in the beginning was the Word": {era} is the imperfect of {ser}. On its own, without saying what, it means "existed". The subject, {o Verbo} "the Word", comes after. In {estava com Deus} "was with God", the imperfect of {estar} speaks of company. In {o Verbo era Deus} "the Word was God", {era} says again what someone is.

## Verse 3

{Todas as coisas foram feitas por ele} "all things were made by him": {foram} is the perfect of {ser}, and {feitas} is the participle of {fazer}, the form that gives the result of the action. {feitas} is feminine plural like {coisas}. The maker comes after {por} "by". At the end, {se fez} means "was made".

## Verse 4

{Nele} is {em} + {ele}, "in him". The verb {estava} comes before the subject {a vida}.

## Verse 5

{resplandece} "shines" is present: the light is still shining. {compreenderam} "grasped" is perfect, and its subject is {as trevas}. The little {a} before the verb is not the article: it is the pronoun "it", which picks up {a luz}.`),
  vocab: [
    V('coisas', 'coisa', 'things'),
    V('feitas', 'feito', 'made (feminine plural)'),
    V('resplandece', 'resplandecer', 'shines'),
    V('compreenderam', 'compreender', 'grasped, understood'),
    V('nada', 'nada', 'nothing'),
    V('sem', 'sem', 'without'),
    V('com', 'com', 'with'),
    V('nele', 'nele', 'in him'),
    V('todas', 'todo', 'all (feminine plural)'),
  ],
  rules: [
    { n: '1', text: T('{era} with nothing after it but its subject, at the start of John, means "existed".') },
    { n: '2', text: T('The participle after {ser} agrees with the subject: {coisas} … {feitas}.') },
    { n: '3', text: T('The subject may follow the verb: {estava a vida}.') },
  ],
  notes: [
    { label: T('Verbo and palavra'), text: T('Here {Verbo} is not a grammar term. It comes from Latin {verbum} "word", and several modern translations say {a Palavra}.') },
  ],
  examples: [
    { text: 'o Verbo estava com Deus, e o Verbo era Deus', gloss: T('The Word was with God, and the Word was God.') },
    { text: 'Todas as coisas foram feitas por ele', gloss: T('All things were made by him.') },
    { text: 'Nele, estava a vida', gloss: T('In him was life.') },
    { text: 'as trevas não a compreenderam', gloss: T('The darkness did not grasp it.') },
  ],
  tables: [
    { caption: T('The verbs of the passage'), head: [T('Verse'), T('Form'), T('Infinitive'), T('Tense')], rows: [['1', 'era', 'ser', T('imperfect')], ['1', 'estava', 'estar', T('imperfect')], ['3', 'foram', 'ser', T('perfect')], ['3', 'se fez', 'fazer', T('perfect')], ['5', 'resplandece', 'resplandecer', T('present')], ['5', 'compreenderam', 'compreender', T('perfect')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {as trevas não a compreenderam}, {a} picks up:'), options: [T('as trevas'), T('o princípio'), T('a luz')], answer: 2, explanation: T('It is a feminine singular pronoun, and the verse has just spoken of {a luz}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Os céus foram ___ por Deus" (fazer, participle).'), answer: 'feitos', hint: T('Make it agree with {os céus}.'), explanation: T('{céus} is masculine plural, and the participle follows it.') },
    { kind: 'choose', prompt: T('What is the subject of {Nele, estava a vida}?'), options: [T('nele'), T('Deus'), T('a vida')], answer: 2, explanation: T('{a vida} is what was there. {nele} says where.') },
    { kind: 'match', prompt: T('Match the form with what it does in the text.'), pairs: [{ a: 'era Deus', b: T('says what the Word is') }, { a: 'estava com Deus', b: T('tells the company') }, { a: 'por ele', b: T('tells who made') }, { a: 'resplandece', b: T('speaks of the present') }], answer: [0, 1, 2, 3], explanation: T('Each short piece of the text has a role already seen.') },
  ],
};
