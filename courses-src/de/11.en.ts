import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The accusative'),
  subtitle: T('den Weg, mich, durch, für, ohne'),
  section: T('The cases'),
  bibleRef: ['JHN.14.6', 'JHN.10.27', 'ROM.8.31'],
  body: C(`The accusative marks who or what receives the action. In the article only the masculine changes: {Ich kenne den Weg} "I know the way".

## The pronouns

{mich} "me", {dich} "you", {ihn} "him", {sie} "her", {es} for the neuter, {uns} "us", {euch} "you" to several people, {sie} "them". {Ich kenne sie} "I know them".

## Five prepositions

{durch} "through", {für} "for", {gegen} "against", {ohne} "without" and {um} "around" take the accusative: {durch den Fluss} "through the river", {für mich} "for me", {ohne ihn} "without him".

## Time and measure

Duration and frequency are also in the accusative: {den ganzen Tag} "the whole day", {jeden Morgen} "every morning".

## es gibt

"There is" and "there are" are both {es gibt}, always singular, with the accusative: {Es gibt einen Weg} "there is a way".

## Where to

With {in} and {auf} the accusative shows destination: {Er geht in den Garten} "he goes into the garden". This contrast returns in the lesson on prepositions.`),
  vocab: [
    V('kennen', 'kennen', 'to know, be acquainted with'),
    V('durch', 'durch', 'through, by'),
    V('für', 'für', 'for'),
    V('gegen', 'gegen', 'against'),
    V('ohne', 'ohne', 'without'),
    V('um', 'um', 'around'),
    V('niemand', 'niemand', 'no one'),
    V('jeder', 'jeder', 'every, each'),
    V('der Morgen', 'Morgen', 'morning'),
    V('der Garten', 'Garten', 'garden'),
    V('es gibt', 'geben', 'there is, there are'),
  ],
  rules: [
    { n: '1', text: T('{durch}, {für}, {gegen}, {ohne}, {um} take the accusative.') },
    { n: '2', text: T('Pronouns: {mich}, {dich}, {ihn}, {sie}, {es}, {uns}, {euch}, {sie}.') },
    { n: '3', text: T('{es gibt} + accusative works for one thing or many.') },
  ],
  notes: [
    { label: T('denn durch mich'), text: T('In John 14:6 {denn} means "except". Today one would say {außer durch mich}. The more common {denn} means "for, because". In Romans 8:31 {wider} is today\'s {gegen}, and {mag} means "can".') },
  ],
  examples: [
    { text: 'niemand kommt zum Vater denn durch mich', gloss: T('No one comes to the Father except through me.') },
    { text: 'und ich kenne sie', gloss: T('And I know them.') },
    { text: 'Ist Gott für uns, wer mag wider uns sein?', gloss: T('If God is for us, who can be against us?') },
    { text: 'Es gibt einen Garten hinter dem Haus.', gloss: T('There is a garden behind the house.') },
  ],
  tables: [
    { caption: T('Accusative pronouns'), head: [T('Subject'), T('Accusative'), T('With für')], rows: [['ich', 'mich', 'für mich'], ['du', 'dich', 'für dich'], ['er', 'ihn', 'für ihn'], [T('sie (she)'), 'sie', 'für sie'], ['es', 'es', 'für es'], ['wir', 'uns', 'für uns'], ['ihr', 'euch', 'für euch'], [T('sie (they)'), 'sie', 'für sie']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: "Er geht durch ___ Garten" ("He walks through the garden").'), options: [T('der'), T('dem'), T('den')], answer: 2, explanation: T('{durch} takes the accusative, and {Garten} is masculine.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the pronoun: "Gott ist für ___" ("God is for us").'), answer: 'uns', hint: T('Accusative of {wir}.'), explanation: T('{für} takes the accusative, and the accusative of {wir} is {uns}.') },
    { kind: 'choose', prompt: T('"There is a way" is:'), options: [T('Es gibt ein Weg.'), T('Es gibt einem Weg.'), T('Es gibt einen Weg.')], answer: 2, explanation: T('After {es gibt} comes the accusative; {Weg} is masculine.') },
    { kind: 'match', prompt: T('Match the subject with its accusative pronoun.'), pairs: [{ a: 'ich', b: 'mich' }, { a: 'du', b: 'dich' }, { a: 'er', b: 'ihn' }, { a: 'wir', b: 'uns' }], answer: [0, 1, 2, 3], explanation: T('{ihn} has the {n} of the article {den}.') },
  ],
};
