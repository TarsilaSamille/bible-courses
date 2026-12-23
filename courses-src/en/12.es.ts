import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Verbo + partícula'),
  subtitle: T('put on, cast out, get up, come unto'),
  section: T('La oración'),
  bibleRef: ['EPH.6.11', 'MRK.1.34', 'MAT.11.28'],
  body: C(`El inglés une un verbo corto a una partícula, como {on}, {out}, {up}, y crea un verbo nuevo. Son los {phrasal verbs}.

## El sentido del conjunto

A veces es claro: {go out} «salir», {come in} «entrar», {sit down} «sentarse». Otras veces no se adivina: {give up} «rendirse», {find out} «descubrir». Aprende el par como una sola palabra.

## Pares para empezar

{put on} «ponerse ropa», {take off} «quitarse ropa», {get up} «levantarse», {wake up} «despertarse», {pick up} «recoger», {go on} «continuar», {look after} «cuidar de».

El tiempo aparece en el verbo; la partícula no cambia: {she put on the coat}, {he got up} «él se levantó».

## En la Biblia

La KJV tiene muchos: {cast out} «expulsar», {rise up} «levantarse», {take up} «tomar, alzar», {lay down} «entregar, dejar».

## Preposiciones antiguas

{unto} es el {to} de hoy, «a, hacia»: {come unto me} es {come to me}. {upon} es {on} «sobre» y todavía se usa en estilo elevado. En la pasiva, {of} puede valer por {by}: {am known of mine} es «soy conocido por las mías».`),
  vocab: [
    V('put on', 'put on', 'ponerse'),
    V('take off', 'take off', 'quitarse (ropa)'),
    V('get up', 'get up', 'levantarse'),
    V('give up', 'give up', 'rendirse'),
    V('find out', 'find out', 'descubrir'),
    V('cast out', 'cast out', 'expulsar'),
    V('lay down', 'lay down', 'entregar, dejar'),
    V('look after', 'look after', 'cuidar de'),
    V('unto', 'unto', 'a, hacia (antiguo)'),
    V('rest', 'rest', 'descanso'),
    V('armour', 'armour', 'armadura'),
  ],
  rules: [
    { n: '1', text: T('Verbo + partícula es una unidad: aprende el sentido del par.') },
    { n: '2', text: T('El tiempo cambia el verbo, no la partícula: {get up}, {got up}.') },
    { n: '3', text: T('En la KJV, {unto} corresponde a {to}, y {upon} a {on}.') },
  ],
  notes: [
    { label: T('El verbo de una palabra'), text: T('Muchos pares tienen un sinónimo más formal, de origen latino: {go on} y {continue}, {find out} y {discover}. En la conversación, el par es más común.') },
  ],
  examples: [
    { text: 'Put on the whole armour of God', gloss: T('Vestíos de toda la armadura de Dios.') },
    { text: 'and cast out many devils', gloss: T('Y expulsó a muchos demonios.') },
    { text: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest', gloss: T('Venid a mí, todos los que estáis cansados y cargados, y yo os daré descanso.') },
    { text: 'She got up early and went out.', gloss: T('Ella se levantó temprano y salió.') },
  ],
  tables: [
    { caption: T('Pares comunes'), head: [T('Par'), T('Sentido'), T('Pasado')], rows: [['put on', T('ponerse'), 'put on'], ['take off', T('quitarse'), 'took off'], ['get up', T('levantarse'), 'got up'], ['give up', T('rendirse'), 'gave up'], ['find out', T('descubrir'), 'found out']] },
  ],
  exercise: { kind: 'choose', prompt: T('{He gave up} quiere decir:'), options: [T('él se rindió'), T('él dio algo'), T('él subió')], answer: 0, explanation: T('El par tiene sentido propio, que no es la suma de {give} y {up}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon en pasado: «He ___ up at six» ({get up}, «Él se levantó a las seis»).'), answer: 'got', hint: T('Cambia la vocal del verbo; la partícula queda igual.'), explanation: T('{get} es irregular, con pasado {got}, y {up} no cambia.') },
    { kind: 'choose', prompt: T('{Come unto me} es hoy:'), options: [T('Come to me.'), T('Come from me.'), T('Come with me.')], answer: 0, explanation: T('{unto} es la forma antigua de {to} e indica la dirección.') },
    { kind: 'match', prompt: T('Une el par con su contrario.'), pairs: [{ a: 'put on', b: 'take off' }, { a: 'go out', b: 'come in' }, { a: 'give up', b: 'go on' }, { a: 'stand up', b: 'sit down' }], answer: [0, 1, 2, 3], explanation: T('La partícula suele indicar el movimiento, y cada par aquí tiene un opuesto.') },
  ],
};
