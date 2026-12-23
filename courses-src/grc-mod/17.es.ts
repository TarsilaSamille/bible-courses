import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('El imperativo'),
  subtitle: T('Έλα! Άκουσε! Μη φοβάσαι!'),
  section: T('El verbo'),
  bibleRef: ['LUK.1.30', 'JHN.5.8'],
  body: C(`Para mandar o pedir, el griego tiene una forma para una persona y otra para varias. La segunda sirve también para el trato de respeto.

## La forma común

Se usa la raíz del pasado: {γράψε!} «¡escribe!», {γράψτε!} «¡escribid!»; {άνοιξε!} «¡abre!», {ανοίξτε!}; {άκουσε!} «¡oye!», {ακούστε!}.

## Verbos en -άω

{μίλα!} o {μίλησε!} «¡habla!», {μιλήστε!}; {περπάτα!} «¡anda!».

## Los irregulares

{έλα!}, {ελάτε!} «¡ven!, ¡venid!»; {πες!}, {πείτε!} «¡di!, ¡decid!»; {δες!}, {δείτε!} «¡mira!, ¡mirad!»; {πάρε!}, {πάρτε!} «¡toma!»; {δώσε!}, {δώστε!} «¡da!»; {φάε!}, {φάτε!} «¡come!».

## Prohibir

{μη} o {μην} + la forma que sigue a {να}: {Μη φοβάσαι!} «¡No tengas miedo!», {Μην πας!} «¡No vayas!».

## Invitar

{ας} + verbo es una invitación: {Ας προσευχηθούμε} «oremos», {Ας πάμε} «vamos».

## El pronombre va después

En la orden afirmativa el pronombre sigue al verbo: {Πες μου!} «¡Dime!». En la prohibición va delante: {Μη μου λες!}`),
  vocab: [
    V('έλα', 'έρχομαι', '¡ven!'),
    V('πες', 'λέω', '¡di!'),
    V('δες', 'βλέπω', '¡mira!'),
    V('πάρε', 'παίρνω', '¡toma!'),
    V('δώσε', 'δίνω', '¡da!'),
    V('σήκω', 'σηκώνομαι', '¡levántate!'),
    V('ας', 'ας', 'partícula de invitación: «que, vamos»'),
    V('κρεβάτι', 'κρεβάτι', 'cama'),
    V('κλαίω', 'κλαίω', 'llorar'),
    V('ακολουθώ', 'ακολουθώ', 'seguir'),
  ],
  rules: [
    { n: '1', text: T('Una persona: raíz del pasado + {-ε}. Varias: por lo general {-τε}.') },
    { n: '2', text: T('Prohibición: {μη} o {μην} + verbo, sin {να}.') },
    { n: '3', text: T('Pronombre después de la orden, delante en la prohibición.') },
  ],
  notes: [
    { label: T('Una vez o siempre'), text: T('Hay también un imperativo con la raíz del presente, para lo que se repite o continúa: {γράφε!}, {γράφετε!} «sigue escribiendo, escribe siempre». La raíz del pasado pide la acción entera, una vez.') },
  ],
  examples: [
    { text: 'μὴ φοβοῦ, Μαριάμ', translit: 'mi fovú, mariám', gloss: T('Griego antiguo: No temas, María.') },
    { text: 'Μη φοβάσαι, Μαρία.', translit: 'mi fováse, maría', gloss: T('Lo mismo en griego de hoy: No temas, María.') },
    { text: 'ἔγειρε ἆρον τὸν κράβαττόν σου καὶ περιπάτει', translit: 'éyire áron ton krávatón su ke peripáti', gloss: T('Griego antiguo: Levántate, toma tu camilla y anda.') },
    { text: 'Σήκω, πάρε το κρεβάτι σου και περπάτα.', translit: 'síko, páre to kreváti su ke perpáta', gloss: T('Griego de hoy: Levántate, toma tu cama y anda.') },
  ],
  tables: [
    { caption: T('Órdenes'), head: [T('Verbo'), T('A una persona'), T('A varias')], rows: [['γράφω', 'γράψε', 'γράψτε'], ['ακούω', 'άκουσε', 'ακούστε'], ['μιλάω', 'μίλησε', 'μιλήστε'], ['έρχομαι', 'έλα', 'ελάτε'], ['λέω', 'πες', 'πείτε'], ['δίνω', 'δώσε', 'δώστε']] },
  ],
  exercise: { kind: 'choose', prompt: T('«¡No tengas miedo!» es:'), options: [T('Δεν φοβάσαι!'), T('Να φοβάσαι!'), T('Μη φοβάσαι!')], answer: 2, explanation: T('La orden negativa usa {μη}; {δεν} solo constata: «no tienes miedo».') },
  exercises: [
    { kind: 'fill', prompt: T('Llama a un amigo con {έρχομαι}: «___ εδώ!» («¡Ven aquí!»).'), answer: 'έλα', hint: T('Forma irregular de tres letras.'), explanation: T('Para una persona es {έλα}, para varias {ελάτε}.') },
    { kind: 'choose', prompt: T('A varias personas, «¡Oíd!» es:'), options: [T('Άκουσε!'), T('Άκουσαν!'), T('Ακούστε!')], answer: 2, explanation: T('{-τε} es el final para varias personas.') },
    { kind: 'match', prompt: T('Une la orden con el verbo.'), pairs: [{ a: 'πες', b: 'λέω' }, { a: 'δες', b: 'βλέπω' }, { a: 'πάρε', b: 'παίρνω' }, { a: 'δώσε', b: 'δίνω' }], answer: [0, 1, 2, 3], explanation: T('Son las raíces del pasado: {είπα}, {είδα}, {πήρα}, {έδωσα}.') },
  ],
};
