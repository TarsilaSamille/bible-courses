import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('dass, weil, wenn y zu'),
  subtitle: T('Ich weiß, dass er kommt; um zu beten'),
  section: T('Los verbos'),
  bibleRef: ['GEN.1.10', 'MAT.2.2', 'JHN.14.3'],
  body: C(`Una oración puede depender de otra. En alemán empieza con una palabra de enlace, va tras una coma y lleva el verbo conjugado al final.

## Los enlaces más comunes

{dass} «que»: {Ich weiß, dass er heute kommt}. {weil} «porque»: {Ich bleibe, weil es regnet}. {wenn} «si, cuando»: {Wenn es regnet, bleibe ich}. {ob} «si», en la duda: {Ich weiß nicht, ob er kommt}. {damit} «para que». Compara con {denn} «pues», que no cambia el orden: {Ich bleibe, denn es regnet}.

## La dependiente delante

Cuenta como primer lugar, y el verbo principal va justo después de la coma: {Wenn es regnet, bleibe ich}.

## zu con infinitivo

Si el sujeto es el mismo, se usa {zu} con el infinitivo al final: {Ich hoffe, dich zu sehen} «espero verte». Finalidad es {um … zu}: {Er kommt, um zu beten} «él viene para orar». «Sin» es {ohne … zu}: {ohne zu fragen} «sin preguntar». Tras los modales no hay {zu}.`),
  vocab: [
    V('dass', 'dass', 'que'),
    V('weil', 'weil', 'porque'),
    V('wenn', 'wenn', 'si; cuando'),
    V('ob', 'ob', 'si (duda)'),
    V('damit', 'damit', 'para que'),
    V('denn', 'denn', 'pues'),
    V('fragen', 'fragen', 'preguntar'),
    V('anbeten', 'anbeten', 'adorar'),
    V('versuchen', 'versuchen', 'intentar; tentar'),
    V('sondern', 'sondern', 'sino'),
  ],
  rules: [
    { n: '1', text: T('Tras {dass}, {weil}, {wenn}, {ob}, {damit}: verbo conjugado al final.') },
    { n: '2', text: T('Mismo sujeto: {zu} + infinitivo. Finalidad: {um … zu}.') },
    { n: '3', text: T('{denn} mantiene el orden común; {weil} lleva el verbo al final.') },
  ],
  notes: [
    { label: T('auf daß'), text: T('La Biblia de 1912 usa {auf daß} para «a fin de que». Hoy se dice {damit}. A veces {daß} solo también indica finalidad.') },
  ],
  examples: [
    { text: 'Und Gott sah, daß es gut war.', gloss: T('Y Dios vio que era bueno.') },
    { text: 'auf daß ihr seid, wo ich bin', gloss: T('Para que estéis donde yo estoy.') },
    { text: 'und sind gekommen, ihn anzubeten', gloss: T('Y hemos venido a adorarlo.') },
    { text: 'Ich lerne Deutsch, um die Bibel zu lesen.', gloss: T('Aprendo alemán para leer la Biblia.') },
  ],
  tables: [
    { caption: T('Dónde va el verbo'), head: [T('Enlace'), T('Ejemplo'), T('Verbo')], rows: [['dass', 'Ich weiß, dass er kommt.', T('al final')], ['weil', 'Ich bleibe, weil es regnet.', T('al final')], ['denn', 'Ich bleibe, denn es regnet.', T('en segundo')], ['und', 'Ich bleibe, und er geht.', T('en segundo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Sé que él viene hoy» es:'), options: [T('Ich weiß, dass kommt er heute.'), T('Ich weiß, dass er heute kommt.'), T('Ich weiß, dass heute kommt er.')], answer: 1, explanation: T('{dass} lleva el verbo conjugado al final de la oración.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «porque»: «Ich bleibe, ___ es heute regnet» («Me quedo porque hoy llueve»).'), answer: 'weil', hint: T('Cuatro letras; el verbo está al final, así que no es {denn}.'), explanation: T('Con {denn} sería {denn es regnet heute}; el verbo al final pide {weil}.') },
    { kind: 'choose', prompt: T('«Espero verte» es:'), options: [T('Ich hoffe, dich sehen.'), T('Ich hoffe, dich zu sehen.'), T('Ich hoffe, zu dich sehen.')], answer: 1, explanation: T('{zu} queda justo antes del infinitivo, al final.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'weil', b: T('porque') }, { a: 'damit', b: T('para que') }, { a: 'dass', b: T('que') }, { a: 'ob', b: T('si, en la duda') }], answer: [0, 1, 2, 3], explanation: T('{ob} encaja tras «no sé» y «pregunto»; {wenn} es el «si» de la condición.') },
  ],
};
