import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbos con su preposición'),
  subtitle: T('believe in, listen to, wait for'),
  section: T('Las preposiciones'),
  bibleRef: ['JHN.14.1', 'JHN.3.36', 'PSA.27.14'],
  body: C(`Muchos verbos piden una preposición fija. No siempre es la traducción de la nuestra, por eso se aprende junto con el verbo.

## Pares para guardar

{believe in God} «creer en Dios», {listen to me} «escúchame», {wait for him} «esperarlo», {look at this} «mirar esto», {look for} «buscar», {ask for bread} «pedir pan», {think about} «pensar en», {depend on} «depender de», {thank you for} «agradecer por», {belong to} «pertenecer a».

## Sin preposición en inglés

{enter the house} «entrar en la casa», {answer me} «respóndeme», {obey God} «obedecer a Dios», {marry her} «casarse con ella», {need help} «necesitar ayuda».

## La preposición en la pregunta

Va al final: {What are you looking for?} «¿Qué estás buscando?», {Who are you waiting for?} «¿A quién esperas?».

## Después de la preposición

Si viene un verbo, va en {-ing}: {thank you for coming} «gracias por venir». Si viene un pronombre, se usa la forma de objeto: {wait for me}.

## Cambia la preposición, cambia el sentido

{look at} es mirar, {look for} es buscar, {look after} es cuidar.`),
  vocab: [
    V('believe in', 'believe in', 'creer en'),
    V('listen', 'listen', 'escuchar'),
    V('wait', 'wait', 'esperar'),
    V('look at', 'look at', 'mirar'),
    V('ask for', 'ask for', 'pedir'),
    V('think', 'think', 'pensar'),
    V('depend', 'depend', 'depender'),
    V('thank', 'thank', 'agradecer'),
    V('belong', 'belong', 'pertenecer'),
    V('obey', 'obey', 'obedecer'),
    V('enter', 'enter', 'entrar en'),
  ],
  rules: [
    { n: '1', text: T('Aprende el verbo con su preposición: {listen to}, {wait for}, {depend on}.') },
    { n: '2', text: T('{enter}, {answer}, {obey} y {marry} llevan el objeto directo.') },
    { n: '3', text: T('Preposición + verbo en {-ing}.') },
  ],
  notes: [
    { label: T('Otras preposiciones en la KJV'), text: T('La KJV dice {believe on} junto a {believe in}, y {wait on the LORD} «esperar en el Señor». Hoy {wait on} suele ser «servir la mesa», y «esperar» es {wait for}.') },
  ],
  examples: [
    { text: 'ye believe in God, believe also in me', gloss: T('Creéis en Dios, creed también en mí.') },
    { text: 'He that believeth on the Son hath everlasting life', gloss: T('El que cree en el Hijo tiene vida eterna.') },
    { text: 'Wait on the LORD: be of good courage', gloss: T('Espera en el Señor, ten buen ánimo.') },
    { text: 'She thanked him for helping her.', gloss: T('Ella le agradeció por ayudarla.') },
  ],
  tables: [
    { caption: T('Verbo y preposición'), head: [T('Inglés'), T('Sentido')], rows: [['listen to', T('escuchar')], ['wait for', T('esperar')], ['depend on', T('depender de')], ['belong to', T('pertenecer a')], [T('enter (sin preposición)'), T('entrar en')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Listen me.'), T('Listen at me to.'), T('Listen to me.')], answer: 2, explanation: T('{listen} pide {to} antes de la persona.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «It depends ___ the weather» («Depende del tiempo»).'), answer: 'on', hint: T('Dos letras; no es la traducción de «de».'), explanation: T('La preposición fija de {depend} es {on}.') },
    { kind: 'choose', prompt: T('{I am looking for my son} quiere decir que yo:'), options: [T('estoy mirando a mi hijo'), T('estoy cuidando a mi hijo'), T('estoy buscando a mi hijo')], answer: 2, explanation: T('{look for} es buscar; mirar es {look at}, y cuidar es {look after}.') },
    { kind: 'match', prompt: T('Une el verbo con su preposición.'), pairs: [{ a: 'believe', b: 'in God' }, { a: 'belong', b: 'to the teacher' }, { a: 'wait', b: 'for the bus' }, { a: 'depend', b: 'on your help' }], answer: [0, 1, 2, 3], explanation: T('Son pares fijos: {believe in}, {belong to}, {wait for}, {depend on}.') },
  ],
};
