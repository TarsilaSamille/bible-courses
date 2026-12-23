import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Lectura: el Padrenuestro y el Salmo 23'),
  subtitle: T('Our Father; thy kingdom come; thou art with me'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13', 'PSA.23.1-6'],
  body: C(`Estos dos textos usan {thou}, el «tú» del inglés antiguo. Conocerlo abre toda la KJV.

## La familia de thou

{thou} es sujeto, {thee} es objeto, {thy} y {thine} son «tu, tuyo». Hoy todo eso es {you}, {your} y {yours}. En la KJV, {thou} habla a una persona, y {ye} a varias.

El verbo acompaña a {thou} con {-est} o {-st}: {thou preparest} «tú preparas». {thou art} es «tú eres» o «tú estás».

## El Padrenuestro

{which art in heaven}: hoy, {who are in heaven}. La KJV usa {which} también para personas.

{Hallowed be thy name} y {Thy kingdom come} son peticiones: «santificado sea», «venga». El verbo queda en la forma base, {be} y {come}, sin {-s}, porque se expresa un deseo.

{Give us}, {forgive us} y {deliver us} son órdenes o ruegos directos: la forma base, sin sujeto.

## El Salmo 23

{I shall not want} no es «no querré». Aquí {want} tiene el sentido antiguo de «carecer»: nada me faltará.

{he maketh}, {he leadeth}, {he restoreth} son presentes, hoy {makes}, {leads}, {restores}. {my cup runneth over} es «mi copa rebosa».

En el versículo 4 el salmo pasa de {he} a {thou}: quien hablaba sobre Dios ahora habla con Dios.`),
  vocab: [
    V('heaven', 'heaven', 'cielo'),
    V('name', 'name', 'nombre'),
    V('kingdom', 'kingdom', 'reino'),
    V('will', 'will', 'voluntad'),
    V('forgive', 'forgive', 'perdonar'),
    V('shepherd', 'shepherd', 'pastor'),
    V('want', 'want', 'carecer (antiguo); querer (hoy)'),
    V('lead', 'lead', 'guiar'),
    V('soul', 'soul', 'alma'),
    V('fear', 'fear', 'temer'),
    V('evil', 'evil', 'mal'),
    V('cup', 'cup', 'copa'),
  ],
  rules: [
    { n: '1', text: T('{thou} sujeto, {thee} objeto, {thy} «tu»; hoy {you, you, your}.') },
    { n: '2', text: T('Deseo con la forma base: {Thy kingdom come}.') },
    { n: '3', text: T('Orden o ruego: forma base sin sujeto, {Give us}.') },
  ],
  notes: [
    { label: T('thy o thine'), text: T('En la KJV, {thine} aparece ante vocal o {h}, como {thine heart}, y también solo: {thine is the kingdom} «tuyo es el reino». Ante consonante lo común es {thy}: {thy rod}.') },
  ],
  examples: [
    { text: 'Our Father which art in heaven, Hallowed be thy name', gloss: T('Padre nuestro que estás en el cielo, santificado sea tu nombre.') },
    { text: 'Give us this day our daily bread', gloss: T('Danos hoy nuestro pan de cada día.') },
    { text: 'The LORD is my shepherd; I shall not want', gloss: T('El Señor es mi pastor; nada me faltará.') },
    { text: 'I will fear no evil: for thou art with me', gloss: T('No temeré mal alguno, porque tú estás conmigo.') },
  ],
  tables: [
    { caption: T('La familia de thou'), head: [T('Función'), 'KJV', T('Hoy')], rows: [[T('sujeto'), 'thou', 'you'], [T('objeto'), 'thee', 'you'], [T('posesión, ante el nombre'), 'thy, thine', 'your'], [T('posesión, solo'), 'thine', 'yours']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {I shall not want}, {want} significa:'), options: [T('desear'), T('carecer'), T('pedir')], answer: 1, explanation: T('Es el sentido antiguo del verbo. Hoy {want} es «querer».') },
  exercises: [
    { kind: 'fill', prompt: T('Escríbelo con la palabra de hoy: «___ kingdom come» (KJV: {Thy}).'), answer: 'Your', hint: T('Posesivo de {you}, ante el nombre.'), explanation: T('{thy} es la forma antigua de {your}. {yours} se usa solo.') },
    { kind: 'choose', prompt: T('¿Por qué {Thy kingdom come} no lleva {-s} en {come}?'), options: [T('porque está en pasado'), T('porque expresa un deseo'), T('porque {kingdom} es plural')], answer: 1, explanation: T('En el deseo el verbo queda en la forma base: «venga tu reino».') },
    { kind: 'match', prompt: T('Une la KJV con el inglés de hoy.'), pairs: [{ a: 'thou art', b: 'you are' }, { a: 'he leadeth', b: 'he leads' }, { a: 'with thee', b: 'with you' }, { a: 'thine is', b: 'yours is' }], answer: [0, 1, 2, 3], explanation: T('{-eth} pasa a {-s}, y la familia de {thou} pasa a la familia de {you}.') },
  ],
};
