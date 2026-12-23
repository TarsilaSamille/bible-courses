import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Decir y citar'),
  subtitle: T('耶稣对他说：“……”'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.5-6', 'MAT.16.15-16'],
  body: C(`Los relatos de la Biblia están llenos de palabras dichas. El chino las presenta con pocas palabras.

## {说} (shuō) y a quién se habla

{说} (shuō) es «decir». La persona que escucha va antes del verbo, con {对} (duì): {耶稣对他说} (Yēsū duì tā shuō) «Jesús le dijo». No se pone la persona justo después de {说} (shuō).

## Otros verbos

{告诉} (gàosu) es «contar, avisar» y, a diferencia de {说} (shuō), pide la persona justo después: {我告诉你们} (wǒ gàosu nǐmen) «os digo». {问} (wèn) es «preguntar»: {他问耶稣} (tā wèn Yēsū) «él preguntó a Jesús». {回答} (huídá) es «responder», muchas veces seguido de {说} (shuō): {彼得回答说} (Bǐdé huídá shuō).

## Llamarse

{叫} (jiào) es «llamar, llamarse»: {他叫约翰} (tā jiào Yuēhàn) «él se llama Juan». En los relatos aparece {名叫} (míng jiào), «de nombre».

## Las comillas

Después de {说} (shuō) van dos puntos y lo dicho entre comillas: {说：“……”} (shuō). Lo dicho dentro de otra cita lleva otro tipo de comillas; esta edición usa {『』}, y los libros de China continental, ‘ ’.`),
  vocab: [
    V('说', '说', 'decir (shuō)'),
    V('对', '对', 'a (persona) (duì)'),
    V('告诉', '告诉', 'contar, avisar (gàosu)'),
    V('问', '问', 'preguntar (wèn)'),
    V('回答', '回答', 'responder (huídá)'),
    V('叫', '叫', 'llamar, llamarse (jiào)'),
    V('名叫', '名叫', 'de nombre, llamado (míng jiào)'),
    V('话', '话', 'palabra, habla (huà)'),
    V('请', '请', 'por favor; pedir (qǐng)'),
    V('基督', '基督', 'Cristo (Jīdū)'),
  ],
  rules: [
    { n: '1', text: T('{对} (duì) + persona + {说} (shuō).') },
    { n: '2', text: T('{告诉} (gàosu) + persona, sin {对} (duì).') },
    { n: '3', text: T('Después de {说} (shuō): dos puntos y comillas.') },
  ],
  notes: [
    { label: T('«En verdad os digo»'), text: T('En Juan, Jesús repite {我实实在在地告诉你们} (wǒ shíshí-zàizài de gàosu nǐmen). {实在} (shízài) es «de verdad», y la repetición le da solemnidad.') },
  ],
  examples: [
    { text: '耶稣说：“你们说我是谁？”', translit: 'Yēsū shuō: "Nǐmen shuō wǒ shì shéi?"', gloss: T('Jesús dijo: «Y vosotros, ¿quién decís que soy?»') },
    { text: '多马对他说', translit: 'Duōmǎ duì tā shuō', gloss: T('Tomás le dijo') },
    { text: '我实实在在地告诉你们，信的人有永生。', translit: 'Wǒ shíshí-zàizài de gàosu nǐmen, xìn de rén yǒu yǒngshēng.', gloss: T('En verdad os digo: el que cree tiene vida eterna.') },
    { text: '他名叫约翰。', translit: 'Tā míng jiào Yuēhàn.', gloss: T('Él se llama Juan.') },
  ],
  tables: [
    { caption: T('Dónde va la persona'), head: [T('Verbo'), T('Molde'), T('Sentido')], rows: [['说 (shuō)', '对他说 (duì tā shuō)', T('decirle')], ['告诉 (gàosu)', '告诉他 (gàosu tā)', T('contarle')], ['问 (wèn)', '问他 (wèn tā)', T('preguntarle')], ['回答 (huídá)', '回答他 (huídá tā)', T('responderle')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Jesús le dijo» es:'), options: [T('耶稣说他对 (Yēsū shuō tā duì)'), T('耶稣对他说 (Yēsū duì tā shuō)'), T('对耶稣他说 (duì Yēsū tā shuō)')], answer: 1, explanation: T('Quien escucha va con {对} (duì) antes de {说} (shuō).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «contar, avisar», en dos caracteres: «我___你们» («yo os digo»).'), answer: ['告诉', '告訴'], hint: T('Este verbo pide la persona justo después.'), explanation: T('{告诉} (gàosu) va seguido directamente de {你们} (nǐmen), sin {对} (duì).') },
    { kind: 'choose', prompt: T('¿Qué verbo pide {对} (duì) antes de la persona?'), options: [T('告诉 (gàosu)'), T('说 (shuō)'), T('问 (wèn)')], answer: 1, explanation: T('{说} (shuō) no acepta la persona justo después; {告诉} (gàosu) y {问} (wèn) sí.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: '问 (wèn)', b: T('preguntar') }, { a: '回答 (huídá)', b: T('responder') }, { a: '告诉 (gàosu)', b: T('contar') }, { a: '叫 (jiào)', b: T('llamarse') }], answer: [0, 1, 2, 3], explanation: T('{问} (wèn), {叫} (jiào) y {告诉} (gàosu) llevan {口} (kǒu) «boca» en alguna parte.') },
  ],
};
