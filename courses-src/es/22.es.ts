import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Las preposiciones y la a de persona'),
  subtitle: T('en la casa, con Dios, amo a Dios'),
  section: T('Las preposiciones'),
  bibleRef: ['MAT.22.37', 'JHN.10.14-15', 'JHN.20.15', 'PSA.23.4'],
  body: C(`La preposición une dos palabras. Las más comunes: {a}, {de}, {en}, {con}, {sin}, {entre}, {sobre}, {hasta}, {desde}, {hacia}, {contra}, {bajo}. No cambian de forma.

## en y a

{en} muestra dónde está algo: {en la casa}, {en la mesa}. {a} muestra adónde se va: {voy a la ciudad}. El destino de la llegada también va con {a}: {llegar a}.

## La a de persona

Cuando la acción recae en una persona determinada, se pone {a} delante: {amo a mi madre}, {veo a Pedro}. Con las cosas, no: {veo la casa}. Así se distingue quién hace y quién recibe, aunque cambie el orden.

## Cuándo no se usa

Con {tener} y {hay} lo común es no ponerla: {tengo dos hijos}. Tampoco se pone cuando la persona no está determinada: {busco un médico}, cualquiera que sea.

## Formas unidas

{con} + {mí} da {conmigo}, y {con} + {ti} da {contigo}. También existe {consigo}, para la misma persona que actúa. Las demás van separadas: {con él}, {con nosotros}.`),
  vocab: [
    V('con', 'con', 'en compañía de'),
    V('sin', 'sin', 'indica falta'),
    V('hasta', 'hasta', 'señala el límite'),
    V('desde', 'desde', 'señala el punto de partida'),
    V('hacia', 'hacia', 'en dirección a'),
    V('bajo', 'bajo', 'debajo de'),
    V('entre', 'entre', 'en medio de'),
    V('mesa', 'mesa', 'mueble para comer o trabajar'),
    V('madre', 'madre', 'mujer que tiene hijos'),
    V('médico', 'médico', 'el que cura a los enfermos'),
  ],
  rules: [
    { n: '1', text: T('Persona determinada que recibe la acción: {a}.') },
    { n: '2', text: T('Lugar: {en}. Destino: {a}.') },
    { n: '3', text: T('{conmigo}, {contigo}: una sola palabra.') },
  ],
  notes: [
    { label: T('Cosa o persona'), text: T('En Juan 10:14-15 se lee {conozco mis ovejas}, sin {a}, y {conozco al Padre}, con {a}. Con animales y grupos el uso varía; con una persona determinada se pone.') },
  ],
  examples: [
    { text: 'Amarás al Señor tu Dios con todo tu corazón', gloss: T('Quiere a tu Dios con tu ser entero.') },
    { text: '¿A quién buscas?', gloss: T('¿Qué persona quieres encontrar?') },
    { text: 'porque tú estarás conmigo', gloss: T('Pues tu compañía no me faltará.') },
  ],
  tables: [
    { caption: T('Con a y sin a'), head: [T('Con {a}'), T('Sin {a}')], rows: [['veo a María', 'veo la barca'], ['amo a mi hijo', 'amo la verdad'], ['llamo al médico', 'busco un médico'], ['conozco al Padre', 'tengo un padre']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Veo Pedro en el templo'), T('Veo a Pedro en el templo'), T('Veo en Pedro a el templo')], answer: 1, explanation: T('Pedro es una persona determinada que recibe la acción, por eso {a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ven ___» (en mi compañía).'), answer: 'conmigo', hint: T('Una sola palabra.'), explanation: T('{con} + {mí} se escribe {conmigo}.') },
    { kind: 'choose', prompt: T('¿En qué frase NO se pone {a} en el espacio?'), options: [T('Amo ___ mi hermano'), T('Leo ___ un libro'), T('Llamo ___ María')], answer: 1, explanation: T('{un libro} es una cosa. Las otras dos tienen personas determinadas.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'con', b: 'sin' }, { a: 'desde', b: 'hasta' }, { a: 'bajo', b: 'sobre' }], answer: [0, 1, 2], explanation: T('El primer par opone compañía y falta; el segundo, comienzo y límite; el tercero, debajo y encima.') },
  ],
};
