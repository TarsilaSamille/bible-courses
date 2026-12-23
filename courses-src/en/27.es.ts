import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Dos verbos juntos: to o -ing'),
  subtitle: T('want to go, stop teaching, in order to save'),
  section: T('El verbo'),
  bibleRef: ['LUK.19.10', 'ACT.5.42', 'PHP.1.21'],
  body: C(`Cuando un verbo sigue a otro, el segundo va con {to} o en {-ing}. Quien decide es el primero.

## Con to

{want} «querer», {hope} «esperar», {decide} «decidir», {promise} «prometer», {learn} «aprender», {need} «necesitar»: {I want to pray} «quiero orar», {he promised to come}.

## Con -ing

{enjoy} «disfrutar», {finish} «terminar», {avoid} «evitar», {keep} en el sentido de «seguir»: {they finished eating} «terminaron de comer». También después de preposición: {without speaking} «sin hablar».

## Los dos

{begin}, {start} y {like} aceptan los dos con poca diferencia. Con {stop} cambia el sentido: {he stopped talking} «dejó de hablar»; {he stopped to talk} «se detuvo para hablar».

## Para qué

{to} + forma base también dice la finalidad: {he came to save} «vino para salvar». Hoy no se usa {for to}.

## Querer que alguien haga

{want} + persona + {to}: {I want you to stay} «quiero que te quedes». El inglés no usa {that} aquí.

## El verbo como sujeto

La forma en {-ing} vale como nombre: {Praying is good} «orar es bueno».`),
  vocab: [
    V('want', 'want', 'querer'),
    V('hope', 'hope', 'esperar'),
    V('decide', 'decide', 'decidir'),
    V('promise', 'promise', 'prometer'),
    V('enjoy', 'enjoy', 'disfrutar'),
    V('finish', 'finish', 'terminar'),
    V('avoid', 'avoid', 'evitar'),
    V('stop', 'stop', 'parar, dejar de'),
    V('save', 'save', 'salvar'),
    V('lost', 'lose', 'perdido'),
    V('cease', 'cease', 'cesar'),
  ],
  rules: [
    { n: '1', text: T('{want}, {hope}, {decide}, {promise} + {to}.') },
    { n: '2', text: T('{enjoy}, {finish}, {avoid} y preposiciones + {-ing}.') },
    { n: '3', text: T('«Quiero que tú…»: {I want you to} + forma base.') },
  ],
  notes: [
    { label: T('cease en la KJV'), text: T('En Hechos 5:42, {they ceased not to teach} es «no cesaban de enseñar». En el inglés de hoy: {they did not stop teaching}.') },
  ],
  examples: [
    { text: 'For the Son of man is come to seek and to save that which was lost', gloss: T('Porque el Hijo del hombre vino a buscar y a salvar lo que se había perdido.') },
    { text: 'they ceased not to teach and preach Jesus Christ', gloss: T('No cesaban de enseñar y predicar a Jesucristo.') },
    { text: 'For to me to live is Christ, and to die is gain', gloss: T('Porque para mí el vivir es Cristo, y el morir es ganancia.') },
    { text: 'I want them to hear this.', gloss: T('Quiero que ellos oigan esto.') },
  ],
  tables: [
    { caption: T('El segundo verbo'), head: [T('Primer verbo'), T('Segundo'), T('Ejemplo')], rows: [['want, hope, decide', 'to', 'I hope to see you.'], ['enjoy, finish, avoid', '-ing', 'I enjoy reading.'], ['begin, start, like', 'to, -ing', 'It began to rain. It began raining.'], ['can, must, will', 'base', 'I must go.']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('I want you to stay.'), T('I want that you stay.'), T('I want you staying to.')], answer: 0, explanation: T('{want} pide a la persona y después {to} + forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {read}: «She enjoys ___» («A ella le gusta leer»).'), answer: 'reading', hint: T('Una sola palabra, sin {to}.'), explanation: T('{enjoy} pide el verbo siguiente en {-ing}.') },
    { kind: 'choose', prompt: T('{He stopped to talk} quiere decir que él:'), options: [T('se detuvo a fin de hablar'), T('dejó de hablar'), T('habló sin parar')], answer: 0, explanation: T('{to talk} dice para qué se detuvo. Dejar de hablar sería {stopped talking}.') },
    { kind: 'match', prompt: T('Une el comienzo con el final.'), pairs: [{ a: 'She decided', b: 'to leave' }, { a: 'She finished', b: 'eating' }, { a: 'She must', b: 'go now' }], answer: [0, 1, 2], explanation: T('{decide} pide {to}, {finish} pide {-ing}, y el modal pide la forma base.') },
  ],
};
