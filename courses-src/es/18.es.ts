import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('El imperativo'),
  subtitle: T('habla, venid, no temas'),
  section: T('Los verbos'),
  bibleRef: ['MAT.11.28', '1SA.3.10', 'JHN.4.7', 'MAT.6.11'],
  body: C(`El imperativo da una orden, un consejo o hace una petición.

## tú

Es igual a la forma de «él» del presente: {habla}, {cree}, {escribe}. Ocho son cortos: {di}, {haz}, {ve}, {ven}, {pon}, {sal}, {ten}, {sé}. Este último lleva tilde, a diferencia del pronombre «se».

## vosotros

Se cambia la {-r} del infinitivo por {-d}: {hablad}, {creed}, {venid}. Es la forma del plural en la Reina-Valera 1960.

## usted, ustedes, nosotros

Cambian la vocal: {-ar} pasa a {e}, {-er} e {-ir} pasan a {a}. {hable}, {hablen}; {coma}, {coman}; {oremos}.

## La prohibición

{no} + esas formas de vocal cambiada, también con {tú} y {vosotros}: {no hables}, {no temas}, {no temáis}. Al hablar a alguien, no se prohíbe con el infinitivo ni con la forma de la orden.

## Los pronombres

En la orden se pegan al final: {dame}, {dánoslo}. En la prohibición van delante: {no me des}.`),
  vocab: [
    V('temer', 'temer', 'tener miedo'),
    V('venid', 'venir', 'acercaos'),
    V('beber', 'beber', 'tomar un líquido'),
    V('escuchar', 'escuchar', 'oír con atención'),
    V('siervo', 'siervo', 'el que sirve a un señor'),
    V('mirar', 'mirar', 'dirigir los ojos a algo'),
    V('andar', 'andar', 'ir a pie, caminar'),
    V('descansar', 'descansar', 'reponer fuerzas'),
    V('palabra', 'palabra', 'lo que se dice; término'),
    V('miedo', 'miedo', 'sentimiento ante un peligro'),
  ],
  rules: [
    { n: '1', text: T('{tú}: forma de «él»; {vosotros}: infinitivo con {-d}.') },
    { n: '2', text: T('Prohibición: {no} + vocal cambiada ({hablas}, {no hables}; {temes}, {no temas}).') },
    { n: '3', text: T('Orden: pronombre al final. Prohibición: pronombre delante.') },
  ],
  notes: [
    { label: T('La d que cae'), text: T('Con {os}, la {-d} de {vosotros} desaparece: {amad} + {os} da {amaos}, y {arrepentid} + {os} da {arrepentíos}.') },
  ],
  examples: [
    { text: 'Venid a mí todos los que estáis trabajados y cargados', gloss: T('Acérquense todos los que no pueden más.') },
    { text: 'Habla, porque tu siervo oye.', gloss: T('Dime lo que quieras, que te escucho.') },
    { text: 'Dame de beber.', gloss: T('Quisiera un poco de agua.') },
  ],
  tables: [
    { caption: T('Orden y prohibición'), head: [T('Persona'), T('Orden'), T('Prohibición')], rows: [['tú', 'habla, come', 'no hables, no comas'], ['usted', 'hable, coma', 'no hable, no coma'], ['nosotros', 'hablemos, comamos', 'no hablemos, no comamos'], ['vosotros', 'hablad, comed', 'no habléis, no comáis'], ['ustedes', 'hablen, coman', 'no hablen, no coman']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la prohibición correcta con {tú}?'), options: [T('no temas'), T('no teme'), T('no temer')], answer: 0, explanation: T('La prohibición con {tú} cambia la vocal: {temes}, {no temas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el imperativo de {vosotros}: «___ a mí» ({venir}).'), answer: 'venid', hint: T('Fíjate en la última letra del infinitivo.'), explanation: T('La {-r} de {venir} pasa a {-d}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('No me digas'), T('No dime'), T('No digasme')], answer: 0, explanation: T('En la prohibición, el pronombre va delante del verbo, y la vocal cambia.') },
    { kind: 'match', prompt: T('Une el infinitivo con el imperativo de {tú}.'), pairs: [{ a: 'hacer', b: 'haz' }, { a: 'ir', b: 've' }, { a: 'venir', b: 'ven' }, { a: 'ser', b: 'sé' }], answer: [0, 1, 2, 3], explanation: T('Son cuatro de las ocho formas cortas.') },
  ],
};
