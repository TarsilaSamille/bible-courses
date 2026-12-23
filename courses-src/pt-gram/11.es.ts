import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Frase, oración y período'),
  subtitle: T('Paz na terra! Jesus chorou.'),
  section: T('El período'),
  bibleRef: ['JHN.10.11', 'MAT.7.7', 'JHN.14.2'],
  body: C(`Para analizar un texto, el primer paso es dividirlo. Tres nombres ayudan.

## Frase

Es todo enunciado con sentido completo en la situación. Puede no tener verbo: {Paz na terra!} «¡Paz en la tierra!», {Silêncio!} «¡Silencio!». Esa es la frase nominal.

## Oración

Es el enunciado que se organiza en torno a un verbo. {Jesus chorou} «Jesús lloró» es una oración. Sin verbo expreso o sobrentendido, no hay oración.

## Período

Es la frase formada por una o más oraciones. Va de la mayúscula al punto final o al signo de interrogación o de exclamación. Con una oración, es simple: {Deus é amor} «Dios es amor». Con dos o más, es compuesto: {Ele chamou e nós ouvimos} «Él llamó y nosotros oímos».

## Cómo contar

Cuenta los verbos: cada uno forma una oración. La perífrasis verbal, un auxiliar con infinitivo, gerundio o participio, cuenta como uno solo: {vou preparar} «voy a preparar», {está orando} «está orando», {foi enviado} «fue enviado». El imperativo también cuenta. En {E disse Jesus: Vinde a mim} «Y dijo Jesús: Venid a mí» hay dos verbos, {disse} y {vinde}, y dos oraciones.`),
  vocab: [
    V('frase', 'frase', 'frase'),
    V('período', 'período', 'período'),
    V('composto', 'composto', 'compuesto'),
    V('locução', 'locução', 'locución'),
    V('paz', 'paz', 'paz'),
    V('vinde', 'vir', 'venid'),
    V('preparar', 'preparar', 'preparar'),
    V('buscai', 'buscar', 'buscad'),
  ],
  rules: [
    { n: '1', text: T('Cada verbo o perífrasis verbal corresponde a una oración.') },
    { n: '2', text: T('Una oración: período simple. Dos o más: período compuesto.') },
    { n: '3', text: T('Una frase sin verbo no es oración.') },
  ],
  notes: [
    { label: T('El verbo sobrentendido'), text: T('En {eu sou a videira, vós, as varas} «yo soy la vid, vosotros los sarmientos», la segunda parte también es oración. El verbo {sois} no aparece, pero se entiende.') },
  ],
  examples: [
    { text: 'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas', gloss: T('Yo soy el buen Pastor; el buen Pastor da su vida por las ovejas. Dos verbos, «sou» y «dá»: período compuesto.') },
    { text: 'buscai e encontrareis', gloss: T('Buscad y encontraréis. Dos verbos, uno en imperativo y otro en futuro: dos oraciones.') },
    { text: 'vou preparar-vos lugar', gloss: T('Voy a prepararos lugar. «Vou preparar» es perífrasis verbal: una sola oración.') },
  ],
  tables: [
    { caption: T('Contar las oraciones'), head: [T('Enunciado'), T('Verbos'), T('Nombre')], rows: [['Glória a Deus!', T('ninguno'), T('frase nominal')], ['Jesus chorou.', 'chorou', T('período simple')], ['Ele vai voltar.', 'vai voltar', T('período simple')], ['Pedi e recebereis.', 'pedi, recebereis', T('período compuesto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuántas oraciones hay en {Vigiai e orai} «Velad y orad»?'), options: [T('una'), T('ninguna'), T('dos')], answer: 2, explanation: T('Hay dos verbos en imperativo, {vigiai} y {orai}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el número en portugués: en {Ele está orando e vai voltar} «Está orando y va a volver» hay ___ oraciones.'), answer: 'duas', hint: T('Cada perífrasis verbal cuenta como un solo verbo. El numeral va en femenino.'), explanation: T('{está orando} es una, y {vai voltar} es otra.') },
    { kind: 'choose', prompt: T('¿Cuál de estas es frase, pero no oración?'), options: [T('Jesus chorou.'), T('Vinde a mim.'), T('Paz na terra!')], answer: 2, explanation: T('Tiene sentido completo, pero no tiene verbo.') },
    { kind: 'match', prompt: T('Une el enunciado con su clasificación.'), pairs: [{ a: 'Glória a Deus!', b: T('frase sin verbo') }, { a: 'Deus é amor.', b: T('período simple') }, { a: 'Vinde e vede.', b: T('período compuesto') }], answer: [0, 1, 2], explanation: T('Cuenta los verbos: ninguno, uno y dos.') },
  ],
};
