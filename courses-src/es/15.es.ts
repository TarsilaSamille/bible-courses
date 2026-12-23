import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('El imperfecto'),
  subtitle: T('hablaba, tenía, era'),
  section: T('Los verbos'),
  bibleRef: ['1CO.13.11', 'LUK.2.8', 'LUK.15.11', 'LUK.15.20'],
  body: C(`El imperfecto muestra el pasado por dentro, sin decir cuándo empezó o acabó. Sirve para el escenario, la costumbre y la descripción.

## Las formas

{-ar} hace {-aba}, siempre con {b}: {hablaba}, {hablabas}, {hablaba}, {hablábamos}. {-er} e {-ir} hacen {-ía}, con tilde en todas las personas: {tenía}, {tenías}, {vivíamos}. «Yo» y «él» tienen la misma forma.

## Solo tres irregulares

{ser}: {era}, {eras}, {era}, {éramos}. {ir}: {iba}, {ibas}, {iba}, {íbamos}. {ver}: {veía}, {veías}.

## Cuándo usarlo

Escenario: {había pastores}. Costumbre: {oraba cada día}. Descripción y edad: {era joven}, {tenía doce años}.

## Los dos juntos

El imperfecto pinta el fondo y el pretérito trae el hecho: {dormía cuando llegó el ángel}. El sueño ya estaba en marcha; la llegada lo interrumpe.`),
  vocab: [
    V('dormir', 'dormir', 'descansar con los ojos cerrados'),
    V('orar', 'orar', 'hablar con Dios'),
    V('cada', 'cada', 'uno por uno'),
    V('año', 'año', 'doce meses'),
    V('región', 'región', 'zona, comarca'),
    V('cuando', 'cuando', 'en el momento en que'),
    V('lejos', 'lejos', 'a gran distancia'),
    V('noche', 'noche', 'tiempo sin luz del sol'),
    V('mientras', 'mientras', 'durante el tiempo en que'),
    V('haber', 'haber', 'existir; verbo auxiliar'),
  ],
  rules: [
    { n: '1', text: T('{-ar}: {-aba}. {-er} e {-ir}: {-ía}.') },
    { n: '2', text: T('Irregulares: {era}, {iba}, {veía}.') },
    { n: '3', text: T('Fondo y costumbre: imperfecto. Hecho terminado: pretérito.') },
  ],
  notes: [
    { label: T('había'), text: T('{había} es el pasado de {hay} y no cambia en plural: {había un pozo}, {había muchos pastores}.') },
  ],
  examples: [
    { text: 'Cuando yo era niño, hablaba como niño', gloss: T('De pequeño me expresaba como los pequeños.') },
    { text: 'Había pastores en la misma región', gloss: T('Por aquella zona andaban unos hombres con sus rebaños.') },
    { text: 'Y cuando aún estaba lejos, lo vio su padre', gloss: T('Le faltaba camino, y el padre ya lo distinguió.') },
  ],
  tables: [
    { caption: T('El imperfecto'), head: [T('Persona'), 'hablar', 'tener', 'ser', 'ir'], rows: [['yo', 'hablaba', 'tenía', 'era', 'iba'], ['tú', 'hablabas', 'tenías', 'eras', 'ibas'], ['él, ella, usted', 'hablaba', 'tenía', 'era', 'iba'], ['nosotros', 'hablábamos', 'teníamos', 'éramos', 'íbamos'], ['vosotros', 'hablabais', 'teníais', 'erais', 'ibais'], ['ellos, ustedes', 'hablaban', 'tenían', 'eran', 'iban']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {estaba lejos cuando lo vio su padre}, ¿qué verbo trae el hecho?'), options: [T('vio'), T('estaba'), T('los dos')], answer: 0, explanation: T('{vio} es pretérito: ocurrió en un momento. {estaba} es imperfecto: describe la situación.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Un hombre ___ dos hijos» ({tener}, imperfecto).'), answer: 'tenía', hint: T('Verbo en {-er}, tercera persona.'), explanation: T('Así empieza la parábola de Lucas 15:11: la situación de la familia se describe en imperfecto.') },
    { kind: 'choose', prompt: T('El imperfecto de {nosotros} de {ir} es:'), options: [T('íbamos'), T('íamos'), T('veíamos')], answer: 0, explanation: T('{ir} tiene un imperfecto propio, con {b}: {iba}, {íbamos}.') },
    { kind: 'match', prompt: T('Une el pretérito con el imperfecto del mismo verbo.'), pairs: [{ a: 'habló', b: 'hablaba' }, { a: 'tuvo', b: 'tenía' }, { a: 'vio', b: 'veía' }, { a: 'hizo', b: 'hacía' }], answer: [0, 1, 2, 3], explanation: T('El pretérito varía mucho de un verbo a otro; el imperfecto es casi todo regular.') },
  ],
};
