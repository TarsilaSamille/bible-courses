import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Oraciones dentro de oraciones'),
  subtitle: T('dice que viene, dijo que venía'),
  section: T('Los números y la oración'),
  bibleRef: ['JHN.3.2', 'JHN.11.25'],
  body: C(`Una oración puede entrar en otra, unida por una palabra como {que}, {porque} o {cuando}. Es la oración subordinada.

## Los enlaces

{porque} da la causa, {cuando} el tiempo, {si} la condición, {aunque} un obstáculo que no impide.

## Finalidad

Con el mismo sujeto, {para} + infinitivo: {estudio para aprender}. Con sujetos distintos, {para que} + subjuntivo: {hablo para que entiendas}.

## aunque

Con indicativo, el hecho se da por cierto: {aunque llueve, salgo}. Con subjuntivo, es una hipótesis: {aunque llueva, saldré}.

## Contar lo que otro dijo

Cuando «dijo» está en pasado, el verbo retrocede un paso. El presente va al imperfecto: «{Vengo}» → {dijo que venía}. El futuro va al condicional: «{Vendré}» → {dijo que vendría}. El pretérito va a {había} + participio: «{Vine}» → {dijo que había venido}.

## Orden y pregunta

La orden va al subjuntivo: «{Ven}» → {le dijo que viniera}. La pregunta de sí o no lleva {si}: {preguntó si venía}. Tras «decir» no se añade «de»: lo correcto es «dijo que», no «dijo de que».`),
  vocab: [
    V('que', 'que', 'palabra que introduce una oración'),
    V('porque', 'porque', 'por la razón de que'),
    V('aunque', 'aunque', 'a pesar de que'),
    V('estudiar', 'estudiar', 'esforzarse por aprender'),
    V('contestar', 'contestar', 'responder'),
    V('prometer', 'prometer', 'asegurar que se hará algo'),
    V('señal', 'señal', 'marca o prueba'),
    V('muerto', 'muerto', 'sin vida'),
    V('resurrección', 'resurrección', 'vuelta a la vida'),
    V('ayer', 'ayer', 'el día antes de hoy'),
  ],
  rules: [
    { n: '1', text: T('Mismo sujeto: {para} + infinitivo. Otro sujeto: {para que} + subjuntivo.') },
    { n: '2', text: T('«{Vengo}» → {dijo que venía}. «{Vendré}» → {dijo que vendría}.') },
    { n: '3', text: T('Orden contada: {le dijo que} + subjuntivo pasado.') },
  ],
  notes: [
    { label: T('Las palabras que señalan cambian'), text: T('Junto con el verbo cambian la persona y el tiempo: «{Te veré mañana}» → {dijo que me vería al día siguiente}. La Reina-Valera suele citar las palabras directas tras dos puntos.') },
  ],
  examples: [
    { text: 'sabemos que has venido de Dios como maestro', gloss: T('No dudamos de que Dios te mandó a enseñar.') },
    { text: 'el que cree en mí, aunque esté muerto, vivirá', gloss: T('Ni la muerte le quitará la vida a quien confía en mí.') },
    { text: 'Jesús prometió que volvería.', gloss: T('Jesús aseguró su regreso.') },
  ],
  tables: [
    { caption: T('Del estilo directo al indirecto'), head: [T('Lo que dijo'), T('Cómo se cuenta'), T('Cambio')], rows: [['Vengo', 'Dijo que venía', T('presente → imperfecto')], ['Vendré', 'Dijo que vendría', T('futuro → condicional')], ['Vine', 'Dijo que había venido', T('pretérito → {había} + participio')], ['¡Ven!', 'Le dijo que viniera', T('orden → subjuntivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Pedro dijo ayer: «Vengo». Se cuenta: {Pedro dijo que ___}.'), options: [T('venía'), T('vendría'), T('vengo')], answer: 0, explanation: T('El presente retrocede al imperfecto. {vendría} vendría de «Vendré».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el condicional de {volver}: «Dijo: Volveré. Dijo que ___».'), answer: 'volvería', hint: T('El infinitivo entero como base.'), explanation: T('El futuro, contado en pasado, pasa a condicional.') },
    { kind: 'choose', prompt: T('Yo estudio y yo aprendo. ¿Qué frase es correcta?'), options: [T('Estudio para aprender'), T('Estudio para que aprendo'), T('Estudio para aprendo')], answer: 0, explanation: T('Con el mismo sujeto, {para} va con el infinitivo.') },
    { kind: 'match', prompt: T('Une la palabra con la idea.'), pairs: [{ a: 'porque', b: T('causa') }, { a: 'para que', b: T('finalidad') }, { a: 'si', b: T('condición') }, { a: 'aunque', b: T('obstáculo que no impide') }], answer: [0, 1, 2, 3], explanation: T('La palabra de enlace ya anuncia qué tipo de oración sigue.') },
  ],
};
