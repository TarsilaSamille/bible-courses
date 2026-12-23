import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Prepositions and the personal a'),
  subtitle: T('en la casa, con Dios, amo a Dios'),
  section: T('Prepositions'),
  bibleRef: ['MAT.22.37', 'JHN.10.14-15', 'JHN.20.15', 'PSA.23.4'],
  body: C(`A preposition links two words. The most common: {a} "to", {de} "of, from", {en} "in, on, at", {con} "with", {sin} "without", {entre} "between", {sobre} "on, about", {hasta} "until", {desde} "since, from", {hacia} "toward", {contra} "against", {bajo} "under".

## en and a

{en} shows where something is, and covers "in", "on" and "at": {en la casa}, {en la mesa} "on the table". {a} shows where one is going: {voy a la ciudad} "I am going to the city". "To arrive at" is {llegar a}.

## The personal a

When the action falls on a definite person, put {a} before that person: {amo a mi madre} "I love my mother", {veo a Pedro} "I see Peter". With things there is none: {veo la casa}. English has nothing like it, so it is not translated.

## When it is not used

With {tener} and {hay} it is usually left out: {tengo dos hijos} "I have two children". So it is when the person is not definite: {busco un médico} "I am looking for a doctor", any doctor.

## With me, with you

{con} + {mí} gives {conmigo}, and {con} + {ti} gives {contigo}. There is also {consigo} "with himself, with herself". The others stay apart: {con él}, {con nosotros}.`),
  vocab: [
    V('con', 'con', 'with'),
    V('sin', 'sin', 'without'),
    V('hasta', 'hasta', 'until, up to'),
    V('desde', 'desde', 'since, from'),
    V('hacia', 'hacia', 'toward'),
    V('bajo', 'bajo', 'under'),
    V('entre', 'entre', 'between, among'),
    V('mesa', 'mesa', 'table'),
    V('madre', 'madre', 'mother'),
    V('médico', 'médico', 'doctor'),
  ],
  rules: [
    { n: '1', text: T('A definite person who receives the action: {a}.') },
    { n: '2', text: T('Place: {en}. Destination: {a}.') },
    { n: '3', text: T('{conmigo}, {contigo}: one word.') },
  ],
  notes: [
    { label: T('Thing or person'), text: T('John 10:14-15 has {conozco mis ovejas}, without {a}, and {conozco al Padre}, with {a}. With animals and groups usage varies; with a definite person it is used.') },
  ],
  examples: [
    { text: 'Amarás al Señor tu Dios con todo tu corazón', gloss: T('You shall love the Lord your God with all your heart.') },
    { text: '¿A quién buscas?', gloss: T('Whom are you looking for?') },
    { text: 'porque tú estarás conmigo', gloss: T('For you will be with me.') },
  ],
  tables: [
    { caption: T('With a and without a'), head: [T('With {a}'), T('Without {a}')], rows: [['veo a María', 'veo la barca'], ['amo a mi hijo', 'amo la verdad'], ['llamo al médico', 'busco un médico'], ['conozco al Padre', 'tengo un padre']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Veo Pedro en el templo'), T('Veo a Pedro en el templo'), T('Veo en Pedro a el templo')], answer: 1, explanation: T('Peter is a definite person who receives the action, hence {a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ven ___" ("Come with me").'), answer: 'conmigo', hint: T('One word.'), explanation: T('{con} + {mí} is written {conmigo}.') },
    { kind: 'choose', prompt: T('In which sentence does {a} NOT go in the blank?'), options: [T('Amo ___ mi hermano'), T('Leo ___ un libro'), T('Llamo ___ María')], answer: 1, explanation: T('{un libro} is a thing. The other two have definite people.') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'con', b: 'sin' }, { a: 'desde', b: 'hasta' }, { a: 'bajo', b: 'sobre' }], answer: [0, 1, 2], explanation: T('The first pair opposes presence and lack; the second, start and limit; the third, below and above.') },
  ],
};
