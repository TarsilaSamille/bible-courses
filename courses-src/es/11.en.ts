import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('To be: ser and estar'),
  subtitle: T('yo soy, yo estoy; ¿dónde estás?'),
  section: T('Verbs'),
  bibleRef: ['JHN.8.12', 'PHP.4.5', 'GEN.3.9', 'JHN.1.1', 'LUK.1.28'],
  body: C(`English has one verb "to be"; Spanish has two, and they are not interchangeable.

## ser

{ser} tells what someone or something is: identity, origin, material, lasting quality. {Yo soy la luz} "I am the light", {es de Galilea} "he is from Galilee", {Dios es bueno} "God is good". It also gives the time and the day: {son las tres} "it is three o'clock", {hoy es lunes} "today is Monday".

## estar

{estar} tells where and in what state someone or something is: {¿dónde estás?} "where are you?", {está enfermo} "he is ill", {la puerta está abierta} "the door is open".

## Is place always estar?

For things and people, yes, even if they never move: {la iglesia está en la plaza} "the church is in the square". For events, use {ser}: {la boda es en Caná} "the wedding is in Cana".

## The same adjective

{Es alegre} is a cheerful person; {está alegre} is how someone feels now. {Es listo} is "he is clever"; {está listo} is "he is ready".

## Dead

Death takes {estar}, although it is permanent: {está muerto} "he is dead".`),
  vocab: [
    V('ser', 'ser', 'to be (what)'),
    V('estar', 'estar', 'to be (where, how)'),
    V('dónde', 'dónde', 'where'),
    V('enfermo', 'enfermo', 'ill'),
    V('puerta', 'puerta', 'door'),
    V('abierto', 'abierto', 'open'),
    V('listo', 'listo', 'clever; ready'),
    V('alegre', 'alegre', 'cheerful, happy'),
    V('cerca', 'cerca', 'near'),
    V('iglesia', 'iglesia', 'church'),
  ],
  rules: [
    { n: '1', text: T('Identity, origin, quality, time: {ser}.') },
    { n: '2', text: T('Place and state: {estar}.') },
    { n: '3', text: T('An event in a place: {ser}.') },
  ],
  notes: [
    { label: T('Ser in Bible style'), text: T('The Reina-Valera 1960 keeps an old use of {ser} for presence: {el Verbo era con Dios}, {El Señor es contigo}. Today it would be {estaba} and {está}.') },
  ],
  examples: [
    { text: 'Yo soy la luz del mundo', gloss: T('I am the light of the world.') },
    { text: 'El Señor está cerca.', gloss: T('The Lord is near.') },
    { text: '¿Dónde estás tú?', gloss: T('Where are you?') },
  ],
  tables: [
    { caption: T('Present of ser and estar'), head: [T('Person'), 'ser', 'estar'], rows: [['yo', 'soy', 'estoy'], ['tú', 'eres', 'estás'], ['él, ella, usted', 'es', 'está'], ['nosotros', 'somos', 'estamos'], ['vosotros', 'sois', 'estáis'], ['ellos, ustedes', 'son', 'están']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence tells where the house is?'), options: [T('La casa es en la ciudad'), T('La casa son en la ciudad'), T('La casa está en la ciudad')], answer: 2, explanation: T('The place of a thing is given with {estar}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {ser} or {estar}: "Nosotros ___ hijos de Dios" (present).'), answer: 'somos', hint: T('It is identity, not place or state.'), explanation: T('Being a child is identity, hence {ser}: {nosotros somos}.') },
    { kind: 'choose', prompt: T('{María está lista} means that she:'), options: [T('is clever'), T('is ill'), T('is ready')], answer: 2, explanation: T('With {estar}, {listo} is "ready"; with {ser}, it is "clever".') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'eres', b: 'tú' }, { a: 'somos', b: 'nosotros' }, { a: 'estáis', b: 'vosotros' }, { a: 'están', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('{eres} and {somos} come from {ser}; {estáis} and {están} come from {estar}.') },
  ],
};
