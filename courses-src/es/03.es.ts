import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('El artículo definido'),
  subtitle: T('el pan, la luz, los cielos, las aguas'),
  section: T('El artículo'),
  bibleRef: ['JHN.14.6', 'PHP.4.8', 'JHN.4.10'],
  body: C(`El artículo definido presenta algo ya conocido o único. Concuerda con el nombre en género (masculino o femenino) y en número (singular o plural).

## Las cuatro formas

{el pan}, {la luz}, {los cielos}, {las aguas}. El artículo {el} no lleva tilde; con tilde es el pronombre.

## Solo dos contracciones

{a} + {el} da {al}, y {de} + {el} da {del}: {al cielo}, {del cielo}. Las demás combinaciones quedan separadas: {de la casa}, {en el cielo}.

## Femenino con el

Ante un nombre femenino singular que empieza con {a} fuerte se usa {el}: {el agua}, {el alma}. El nombre sigue siendo femenino, y se nota en el adjetivo y en el plural: {el agua viva}, {las aguas}.

## El neutro lo

{lo} va con un adjetivo y forma una idea general: {lo bueno} es todo aquello que es bueno, {lo justo} es todo aquello que es justo. No acompaña a un nombre: se dice {el libro}.`),
  vocab: [
    V('pan', 'pan', 'alimento de harina'),
    V('luz', 'luz', 'claridad'),
    V('agua', 'agua', 'líquido que se bebe'),
    V('alma', 'alma', 'parte espiritual del ser humano'),
    V('casa', 'casa', 'vivienda'),
    V('libro', 'libro', 'hojas escritas y unidas'),
    V('templo', 'templo', 'edificio para el culto'),
    V('bueno', 'bueno', 'que tiene bondad'),
    V('justo', 'justo', 'conforme a la justicia'),
    V('vivo', 'vivo', 'que tiene vida'),
  ],
  rules: [
    { n: '1', text: T('{el}, {la}, {los}, {las} concuerdan con el nombre.') },
    { n: '2', text: T('Solo se unen {a} + {el} y {de} + {el}: {al}, {del}.') },
    { n: '3', text: T('{lo} + adjetivo forma una idea; no va con un nombre.') },
  ],
  notes: [
    { label: T('Cuándo se mantiene la'), text: T('El cambio solo vale para la {a} fuerte. {la amistad} empieza con {a} débil y mantiene {la}.') },
  ],
  examples: [
    { text: 'nadie viene al Padre, sino por mí', gloss: T('Solo por medio de mí se llega al Padre.') },
    { text: 'todo lo honesto, todo lo justo, todo lo puro', gloss: T('cuanto es digno, recto y limpio') },
    { text: 'El agua del río es clara.', gloss: T('El río tiene agua limpia.') },
  ],
  tables: [
    { caption: T('El artículo definido'), head: [T('Género'), 'Singular', 'Plural'], rows: [[T('masculino'), 'el pan', 'los panes'], [T('femenino'), 'la luz', 'las luces'], [T('femenino con a fuerte'), 'el agua', 'las aguas'], [T('neutro'), 'lo bueno', T('no hay')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué artículo va delante de {agua}?'), options: [T('el'), T('la'), T('lo')], answer: 0, explanation: T('{agua} es femenino, pero empieza con {a} fuerte. En plural vuelve {las aguas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Voy ___ templo» (indica dirección).'), answer: 'al', hint: T('Una sola palabra, con la preposición y el artículo.'), explanation: T('{templo} es masculino singular, y {a} + {el} se escribe {al}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Vengo del templo'), T('Vengo de el templo'), T('Vengo del casa')], answer: 0, explanation: T('{de} + {el} se unen en {del}. {casa} es femenino y pide {de la}.') },
    { kind: 'match', prompt: T('Une el artículo con el nombre.'), pairs: [{ a: 'el', b: 'pan' }, { a: 'la', b: 'luz' }, { a: 'los', b: 'cielos' }, { a: 'las', b: 'aguas' }], answer: [0, 1, 2, 3], explanation: T('El artículo muestra el género y el número del nombre.') },
  ],
};
