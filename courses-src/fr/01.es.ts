import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letras y sonidos'),
  subtitle: T('jour, roi, eau, paix'),
  section: T('Sonidos y escritura'),
  bibleRef: ['GEN.1.5', 'PSA.23.1'],
  body: C(`El francés usa las letras del español, menos la ñ. Lo que cambia es el sonido, y varias letras del final de la palabra no se leen.

## El final de la palabra

En general, la consonante final es muda: {nuit} «noche» termina en sonido de {i}. Pero {c}, {f}, {l} y {r} se oyen muchas veces: {avec} «con», {ciel} «cielo», {mer} «mar».

La {-e} final sin acento también es muda, pero hace oír la consonante anterior: en {grand} «grande» la {d} no suena; en el femenino {grande}, sí.

## Grupos de vocales

{ou} suena como la «u» de «tú»: {jour} «día». {oi} suena «ua»: {roi} «rey». {eau} y {au} suenan «o»: {eau} «agua». {ai} suena en general como una «e» abierta: {paix} «paz».

La {u} sola es nueva: di «i» con los labios en posición de «u», como en {lune} «luna».

## Vocales nasales

Vocal + {n} o {m} al final de sílaba sale también por la nariz, y la {n} no se pronuncia aparte: {bon} «bueno», {enfant} «niño». Ante vocal o ante {nn}, la vocal es normal: {bonne} «buena».

## La r y la fuerza

La {r} se hace en el fondo de la garganta, no con la punta de la lengua. La fuerza cae al final de la palabra o del grupo de palabras.`),
  vocab: [
    V('jour', 'jour', 'día'),
    V('nuit', 'nuit', 'noche'),
    V('roi', 'roi', 'rey'),
    V('eau', 'eau', 'agua'),
    V('paix', 'paix', 'paz'),
    V('ciel', 'ciel', 'cielo'),
    V('mer', 'mer', 'mar'),
    V('lune', 'lune', 'luna'),
    V('enfant', 'enfant', 'niño, hijo'),
    V('bon', 'bon', 'bueno'),
    V('avec', 'avec', 'con'),
  ],
  rules: [
    { n: '1', text: T('Consonante final: en general muda. {c}, {f}, {l} y {r} suenan con frecuencia.') },
    { n: '2', text: T('{ou}, {oi}, {eau} y {ai} son grupos fijos: lee el grupo entero.') },
    { n: '3', text: T('Vocal + {n} o {m} al final de sílaba: vocal nasal.') },
  ],
  notes: [
    { label: T('Una palabra especial'), text: T('En {fils} «hijo» pasa lo contrario de lo esperado: la {l} es muda y la {s} final suena.') },
  ],
  examples: [
    { text: 'Dieu appela la lumière jour', gloss: T('Dios llamó a la luz día.') },
    { text: 'L’Éternel est mon berger', gloss: T('El Eterno es mi pastor.') },
    { text: 'Le roi est bon.', gloss: T('El rey es bueno.') },
  ],
  tables: [
    { caption: T('Grupos de vocales'), head: [T('Escritura'), T('Sonido'), T('Ejemplo')], rows: [['ou', T('«u» de «tú»'), 'jour'], ['oi', T('«ua»'), 'roi'], ['eau, au', T('«o»'), 'eau'], ['ai', T('«e» abierta'), 'paix'], ['u', T('«i» con labios de «u»'), 'lune']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué letra de {nuit} no se pronuncia?'), options: [T('la n'), T('la t'), T('la i')], answer: 1, explanation: T('La consonante final es muda en general, y la {t} es una de las que más desaparecen al hablar.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Le ___ est bon» («el rey es bueno»).'), answer: 'roi', hint: T('La vocal suena «ua».'), explanation: T('El sonido «ua» se escribe {oi}.') },
    { kind: 'choose', prompt: T('¿Cuál de estas palabras tiene vocal nasal?'), options: [T('bonne'), T('bon'), T('lune')], answer: 1, explanation: T('En {bon}, la {n} cierra la sílaba. En {bonne} y {lune}, la {n} se pronuncia y la vocal es normal.') },
    { kind: 'match', prompt: T('Une la escritura con el sonido.'), pairs: [{ a: 'ou', b: T('«u» de «tú»') }, { a: 'oi', b: T('«ua»') }, { a: 'eau', b: T('«o»') }, { a: 'ai', b: T('«e» abierta') }], answer: [0, 1, 2, 3], explanation: T('Cada grupo de letras se lee de una vez, como en {jour}, {roi}, {eau} y {paix}.') },
  ],
};
