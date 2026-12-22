import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Pronunciación y pronombres'),
  subtitle: T('saya, aku, kamu, Anda, dia'),
  section: T('Sonidos y pronombres'),
  bibleRef: ['JHN.14.6'],
  body: C(`El indonesio usa el alfabeto latino y se escribe casi siempre como se pronuncia. No lleva tildes. La sílaba fuerte suele ser la penúltima: {membaca} suena mem-BA-cha.

## Letras con otro sonido

La {c} siempre suena «ch», como en {cinta} «amor». La {j} suena como la «j» inglesa de «jam»: {jalan} «camino». La {g} es siempre fuerte, como en «gato». El par {ng} es un solo sonido, el del inglés «sing»: {dengan} «con». El par {ny} es nuestra «ñ»: {nyanyi} «cantar». La {h} se pronuncia y la {r} vibra.

## Los pronombres

El verbo no cambia con la persona, así que el pronombre dice quién actúa. Para «yo», {saya} es neutro y cortés; {aku} es íntimo, y es el único «yo» de la Biblia, incluso cuando alguien habla con Dios. Para «tú», {kamu} es informal y {Anda} es formal, «usted». {dia} vale para «él» y «ella».

Hay dos «nosotros»: {kita} incluye a la persona con quien se habla, {kami} la deja fuera. Quien ora a Dios dice {kami}.`),
  vocab: [
    V('saya', 'saya', 'yo (neutro, cortés)'),
    V('aku', 'aku', 'yo (íntimo)'),
    V('kamu', 'kamu', 'tú'),
    V('Anda', 'anda', 'usted'),
    V('dia', 'dia', 'él, ella'),
    V('kami', 'kami', 'nosotros (sin ti)'),
    V('kita', 'kita', 'nosotros (contigo)'),
    V('mereka', 'mereka', 'ellos, ellas'),
    V('cinta', 'cinta', 'amor'),
    V('jalan', 'jalan', 'camino'),
    V('dengan', 'dengan', 'con'),
    V('membaca', 'baca', 'leer'),
  ],
  rules: [
    { n: '1', text: T('{saya} no cambia de forma: es «yo», «me» y, tras el nombre, «mi».') },
    { n: '2', text: T('{kita} incluye a quien escucha; {kami} lo excluye.') },
    { n: '3', text: T('{dia} no distingue hombre de mujer.') },
  ],
  notes: [
    { label: T('Ia y dia'), text: T('{ia} es una variante de {dia} usada como sujeto. En la Biblia, {Ia} y {Dia} con mayúscula se refieren a Dios o a Jesús.') },
  ],
  examples: [
    { text: 'Akulah jalan dan kebenaran dan hidup.', gloss: T('Yo soy el camino, la verdad y la vida.') },
    { text: 'Saya membaca Alkitab.', gloss: T('Yo leo la Biblia.') },
    { text: 'Kita bernyanyi bersama.', gloss: T('Cantamos juntos (tú también).') },
  ],
  tables: [
    { caption: T('Pronombres personales'), head: [T('Persona'), T('Forma'), T('Uso')], rows: [[T('yo'), 'saya, aku', T('neutro, íntimo')], [T('tú, usted'), 'kamu, Anda', 'informal, formal'], [T('él, ella'), 'dia, ia', T('sin género')], [T('nosotros'), 'kita, kami', T('contigo, sin ti')], [T('ellos'), 'mereka', T('solo personas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En una oración dirigida a Dios, ¿cuál es el «nosotros» correcto?'), options: [T('kita'), T('kami'), T('mereka')], answer: 1, explanation: T('Dios es quien escucha, y {kami} deja fuera a quien escucha. {kita} incluiría a Dios en el grupo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el «yo» neutro y cortés: «___ membaca Alkitab».'), answer: 'Saya', hint: T('No es el pronombre íntimo.'), explanation: T('{saya} sirve en cualquier situación; {aku} es para la intimidad.') },
    { kind: 'choose', prompt: T('¿Cómo suena la c de {cinta}?'), options: [T('«k»'), T('«ch»'), T('«s»')], answer: 1, explanation: T('En indonesio la letra c tiene un solo sonido en cualquier posición.') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido.'), pairs: [{ a: 'dia', b: T('él, ella') }, { a: 'mereka', b: T('ellos, ellas') }, { a: 'Anda', b: T('usted') }, { a: 'aku', b: T('yo (íntimo)') }], answer: [0, 1, 2, 3], explanation: T('El verbo queda igual con cualquiera de ellos.') },
  ],
};
