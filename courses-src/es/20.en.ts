import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('The passive voice'),
  subtitle: T('fue hecho, está escrito, se os dará'),
  section: T('Verbs'),
  bibleRef: ['JHN.1.10', 'MAT.7.7', 'ROM.8.36'],
  body: C(`In the passive, the subject does not act: it receives the action. Spanish has three ways to say this.

## ser + participle

{El mundo fue hecho por él} "the world was made by him". The participle agrees with the subject: {las cosas fueron hechas} "the things were made". The one who acts comes with {por} "by".

## se + verb

This is the most common form in daily use, when the doer is not named: {se abre la puerta} "the door is opened". The verb agrees with the thing: {se venden casas} "houses are sold", in the plural.

## estar + participle

It shows the result, not the action: {está escrito} "it is written". Compare {la puerta fue abierta}, someone opened it, with {la puerta está abierta}, that is how it stands now. English "was opened" and "was open" make the same difference.

## When nobody is named

The third person plural is used too: {llaman a la puerta} "someone is knocking". And {se} + a singular verb can stand for people in general: {aquí se vive bien} "one lives well here".`),
  vocab: [
    V('abrir', 'abrir', 'to open'),
    V('cerrar', 'cerrar', 'to close'),
    V('por', 'por', 'by, for, through'),
    V('cosa', 'cosa', 'thing'),
    V('vender', 'vender', 'to sell'),
    V('hallar', 'hallar', 'to find'),
    V('santificar', 'santificar', 'to hallow'),
    V('aquí', 'aquí', 'here'),
    V('nombre', 'nombre', 'name'),
    V('llamado', 'llamar', 'called'),
  ],
  rules: [
    { n: '1', text: T('{ser} + agreeing participle + {por}.') },
    { n: '2', text: T('With {se}, the verb agrees with the thing: {se venden casas}.') },
    { n: '3', text: T('{estar} + participle: the result.') },
  ],
  notes: [
    { label: T('God left unnamed'), text: T('In {se os dará} "it will be given to you", in Matthew 7:7, the giver is not named. The context, in verse 11, shows that it is the Father.') },
  ],
  examples: [
    { text: 'el mundo por él fue hecho', gloss: T('The world was made through him.') },
    { text: 'Pedid, y se os dará', gloss: T('Ask, and it will be given to you.') },
    { text: 'Como está escrito', gloss: T('as it is written') },
  ],
  tables: [
    { caption: T('Three ways'), head: [T('Form'), T('Example'), T('What it shows')], rows: [[T('ser + participle'), 'La carta fue escrita por Pablo', T('the action and the doer')], [T('se + verb'), 'Se escribió una carta', T('the action, without the doer')], [T('estar + participle'), 'La carta está escrita', T('the result')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Las cosas fueron hecho por él'), T('Las cosas fue hechas por él'), T('Las cosas fueron hechas por él')], answer: 2, explanation: T('The verb is plural, and the participle agrees: {cosas}, {hechas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Se ___ casas" ({vender}, present).'), answer: 'venden', hint: T('The verb looks to {casas}.'), explanation: T('With {se}, the thing sold is the subject: {casas} is plural, and so is the verb.') },
    { kind: 'choose', prompt: T('{La puerta está cerrada} tells:'), options: [T('who shut the door'), T('that someone will shut the door'), T('what state the door is in')], answer: 2, explanation: T('{estar} + participle shows the result. For the action it would be {fue cerrada}.') },
    { kind: 'match', prompt: T('Match the subject with the rest of the sentence.'), pairs: [{ a: 'El libro', b: 'fue escrito' }, { a: 'La carta', b: 'fue escrita' }, { a: 'Los libros', b: 'fueron escritos' }, { a: 'Las cartas', b: 'fueron escritas' }], answer: [0, 1, 2, 3], explanation: T('With {ser}, the participle follows the gender and number of the subject.') },
  ],
};
