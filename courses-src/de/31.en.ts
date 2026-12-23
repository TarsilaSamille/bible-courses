import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Prepositions and their cases'),
  subtitle: T('in der Krippe, in die Krippe'),
  section: T('Prepositions'),
  bibleRef: ['LUK.2.7', 'LUK.2.12', 'JHN.1.14'],
  body: C(`Each preposition asks for a case. You have seen those that take the accusative ({durch}, {für}, {gegen}, {ohne}, {um}) and those that take the dative ({aus}, {bei}, {mit}, {nach}, {seit}, {von}, {zu}).

## The nine with two cases

{an} "at, on the edge of", {auf} "on", {hinter} "behind", {in} "in", {neben} "beside", {über} "above", {unter} "under, among", {vor} "in front of", {zwischen} "between".

## Where or where to

{wo?} "where?" takes the dative: {Das Kind liegt in der Krippe} "the child is lying in the manger". {wohin?} "where to?" takes the accusative: {Sie legt das Kind in die Krippe} "she lays the child in the manger". What decides is the destination, not mere movement: {Er geht im Garten spazieren} "he is walking in the garden" has the dative, because he does not leave it.

## Verbs in pairs

{liegen} "to lie" and {legen} "to lay"; {stehen} "to stand" and {stellen} "to put upright"; {sitzen} "to sit" and {setzen} "to set, to seat". The first of each pair answers {wo?}, the second {wohin?}.

## Going to

Cities and countries without an article: {nach Berlin}. People: {zu meinem Vater}. Into a place: {in die Stadt} "to the city".`),
  vocab: [
    V('an', 'an', 'at, on'),
    V('auf', 'auf', 'on'),
    V('hinter', 'hinter', 'behind'),
    V('neben', 'neben', 'beside'),
    V('über', 'über', 'above, over'),
    V('unter', 'unter', 'under; among'),
    V('vor', 'vor', 'in front of; before'),
    V('zwischen', 'zwischen', 'between'),
    V('liegen', 'liegen', 'to lie'),
    V('legen', 'legen', 'to lay, put'),
    V('die Krippe', 'Krippe', 'manger'),
    V('die Stadt', 'Stadt', 'city, town'),
  ],
  rules: [
    { n: '1', text: T('{wo?} dative; {wohin?} accusative, with the nine two-case prepositions.') },
    { n: '2', text: T('{liegen}, {stehen}, {sitzen}: where. {legen}, {stellen}, {setzen}: where to.') },
    { n: '3', text: T('{nach} for cities, {zu} for people, {in} for into a place.') },
  ],
  notes: [
    { label: T('The same manger, two cases'), text: T('In Luke 2:7 Mary lays her son {in eine Krippe}, accusative: it is the destination. In 2:12 the shepherds will find him {in einer Krippe}, dative: it is the place where he is.') },
  ],
  examples: [
    { text: 'und legte ihn in eine Krippe', gloss: T('And laid him in a manger.') },
    { text: 'und in einer Krippe liegen', gloss: T('And lying in a manger.') },
    { text: 'und wohnte unter uns', gloss: T('And dwelt among us.') },
    { text: 'Das Buch liegt auf dem Tisch.', gloss: T('The book is lying on the table.') },
  ],
  tables: [
    { caption: T('Where and where to'), head: [T('Preposition'), 'wo?', 'wohin?'], rows: [['in', 'in der Stadt', 'in die Stadt'], ['auf', 'auf dem Tisch', 'auf den Tisch'], ['an', 'an der Tür', 'an die Tür'], ['vor', 'vor dem Haus', 'vor das Haus'], ['unter', 'unter dem Baum', 'unter den Baum']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The child is lying in the manger" is:'), options: [T('Das Kind liegt in die Krippe.'), T('Das Kind liegt in der Krippe.'), T('Das Kind liegt in den Krippe.')], answer: 1, explanation: T('{liegen} says where, and the feminine dative is {der}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the definite article: "Sie legt das Buch auf ___ Tisch" ("She puts the book on the table").'), answer: 'den', hint: T('Ask {wohin?}; {Tisch} is masculine.'), explanation: T('{legen} shows a destination, and the masculine accusative is {den}.') },
    { kind: 'choose', prompt: T('Which preposition takes the dative in any situation?'), options: [T('auf'), T('mit'), T('in')], answer: 1, explanation: T('{auf} and {in} vary with {wo?} and {wohin?}; {mit} does not.') },
    { kind: 'match', prompt: T('Match the preposition with its meaning.'), pairs: [{ a: 'auf', b: T('on') }, { a: 'hinter', b: T('behind') }, { a: 'neben', b: T('beside') }, { a: 'vor', b: T('in front of') }], answer: [0, 1, 2, 3], explanation: T('All four change case according to place or destination.') },
  ],
};
