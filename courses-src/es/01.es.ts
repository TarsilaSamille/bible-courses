import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Las letras y los sonidos'),
  subtitle: T('niño, llamar, perro, hijo, gente'),
  section: T('Sonidos y acentos'),
  bibleRef: ['JHN.10.11', 'PSA.23.1'],
  body: C(`La escritura del español es muy regular: al ver una palabra, casi siempre se sabe cómo leerla. Lo difícil suele ser lo contrario, escribir lo que se oye.

## Cinco vocales claras

{a}, {e}, {i}, {o}, {u} tienen un solo sonido cada una. La {o} final de {hijo} suena igual que una {o} con fuerza.

## Letras especiales

{ñ} se pronuncia con la lengua contra el paladar: {niño}. {ll} suena hoy, en casi todas partes, igual que {y}: {llamar}. Por eso conviene fijarse en cómo se escribe cada palabra.

## La r y la rr

Entre vocales, {r} es suave: {pero}. {rr} es larga y vibra: {perro}. Al principio de la palabra, una sola {r} también vibra fuerte: {rey}.

## j, g y h

{j} es un sonido fuerte de garganta: {hijo}. Ante {e} e {i}, la {g} suena igual: {gente}. La {h} no se pronuncia: {hombre}.

## b, v, z, c

{b} y {v} tienen el mismo sonido: {vida} suena como si llevara be. {z}, y {c} ante {e} e {i}, suenan como «s» en América y como la «th» inglesa de «think» en gran parte de España: {cielo}, {corazón}.`),
  vocab: [
    V('niño', 'niño', 'persona de pocos años'),
    V('hijo', 'hijo', 'varón respecto de sus padres'),
    V('hombre', 'hombre', 'varón; ser humano'),
    V('gente', 'gente', 'conjunto de personas'),
    V('rey', 'rey', 'soberano de un reino'),
    V('cielo', 'cielo', 'lo alto, el firmamento'),
    V('corazón', 'corazón', 'órgano que late; el interior de la persona'),
    V('vida', 'vida', 'existencia'),
    V('perro', 'perro', 'animal que ladra'),
    V('llamar', 'llamar', 'nombrar; dar voces a alguien'),
  ],
  rules: [
    { n: '1', text: T('{b} y {v} suenan igual; la {h} es muda.') },
    { n: '2', text: T('La {r} vibra fuerte al principio de la palabra; entre vocales, solo vibra fuerte la {rr}.') },
    { n: '3', text: T('La {g} ante {e} e {i} suena como la {j}.') },
  ],
  notes: [
    { label: T('La u que no suena'), text: T('En {que}, {qui}, {gue}, {gui} la {u} no se pronuncia: {querer}, {guerra}. Para que suene, se escriben dos puntos encima, la diéresis: {vergüenza}.') },
  ],
  examples: [
    { text: 'Yo soy el buen pastor', gloss: T('Soy quien cuida bien del rebaño.') },
    { text: 'Jehová es mi pastor', gloss: T('Dios me cuida como un pastor.') },
    { text: 'El niño llama al perro.', gloss: T('El chico le da voces al perro.') },
  ],
  tables: [
    { caption: T('Letras que piden atención'), head: [T('Letra'), T('Sonido'), T('Ejemplo')], rows: [['ñ', T('ene pegada al paladar'), 'niño'], ['j', T('fuerte, de garganta'), 'hijo'], ['g + e, i', T('igual que la {j}'), 'gente'], ['h', T('no suena'), 'hombre'], ['rr', T('vibración larga'), 'perro']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿En qué palabra vibra fuerte la {r}?'), options: [T('pero'), T('rey'), T('cara')], answer: 1, explanation: T('Al principio de la palabra, una sola {r} ya vibra fuerte. Entre vocales es suave.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «el padre y el ___» (el varón nacido de ese padre).'), answer: 'hijo', hint: T('La primera letra no se pronuncia.'), explanation: T('{hijo} empieza con {h} muda, y la {j} suena fuerte en la garganta.') },
    { kind: 'choose', prompt: T('¿En qué palabra suena la {g} como {j}?'), options: [T('gracia'), T('gente'), T('guerra')], answer: 1, explanation: T('La {g} suena como {j} ante {e} e {i}. En {guerra} hay una {u} en medio, que mantiene el otro sonido.') },
    { kind: 'match', prompt: T('Une la palabra con lo que muestra.'), pairs: [{ a: 'hombre', b: T('una letra muda') }, { a: 'perro', b: T('una erre larga') }, { a: 'niño', b: T('la letra eñe') }, { a: 'cielo', b: T('una ce que cambia de sonido en España') }], answer: [0, 1, 2, 3], explanation: T('La {h} no suena, la {rr} vibra, la {ñ} es una letra propia, y la {c} ante {i} varía según la región.') },
  ],
};
