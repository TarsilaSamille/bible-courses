import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('El Perfekt, el pasado de la conversación'),
  subtitle: T('ich habe gesehen, ich bin gekommen'),
  section: T('Los verbos'),
  bibleRef: ['JHN.20.25', 'MAT.2.2', 'LUK.15.18'],
  body: C(`Para contar lo que ocurrió, el habla usa el {Perfekt}: {haben} o {sein} en presente, en segundo lugar, y el participio al final. {Ich habe den Stern gesehen} «vi la estrella, he visto la estrella».

## haben o sein

La mayoría de los verbos usa {haben}. Usan {sein} los verbos sin objeto directo que indican ir de un lugar a otro o cambiar de estado: {Er ist gekommen} «él vino», {Er ist gestorben} «él murió», {Das Kind ist eingeschlafen} «el niño se durmió». También {sein} y {bleiben}: {Ich bin dort gewesen}, {ich bin geblieben}.

## El participio con prefijo

Si el verbo se separa, {-ge-} entra en medio: {aufstehen}, {aufgestanden}; {ankommen}, {angekommen}. Si el prefijo es fijo, no hay {ge-}: {verstehen}, {verstanden}; {besuchen}, {besucht}. Los verbos en {-ieren} tampoco lo tienen: {studieren}, {studiert}.

## El sentido

Se parece a «he visto», pero cubre también «vi», incluso con una fecha pasada: {Ich habe ihn gestern gesehen} «lo vi ayer».`),
  vocab: [
    V('sterben', 'sterben', 'morir'),
    V('fallen', 'fallen', 'caer'),
    V('fahren', 'fahren', 'ir (en vehículo)'),
    V('laufen', 'laufen', 'correr, andar'),
    V('sündigen', 'sündigen', 'pecar'),
    V('studieren', 'studieren', 'estudiar'),
    V('das Morgenland', 'Morgenland', 'Oriente'),
    V('gestorben', 'sterben', 'muerto'),
    V('gewesen', 'sein', 'sido, estado'),
  ],
  rules: [
    { n: '1', text: T('{haben} o {sein} en segundo lugar, participio al final.') },
    { n: '2', text: T('{sein} con desplazamiento y cambio de estado, y con {sein} y {bleiben}.') },
    { n: '3', text: T('{-ge-} en medio de los que se separan; sin {ge-} en los prefijos fijos y en {-ieren}.') },
  ],
  notes: [
    { label: T('El auxiliar se conjuga'), text: T('El diccionario indica {haben} o {sein}, y en la frase toman la persona: {ich bin gekommen}, {du bist gekommen}, {wir sind gekommen}. El participio no cambia.') },
  ],
  examples: [
    { text: 'Wir haben den HERRN gesehen.', gloss: T('Hemos visto al Señor.') },
    { text: 'Wir haben seinen Stern gesehen im Morgenland und sind gekommen', gloss: T('Vimos su estrella en el Oriente y hemos venido.') },
    { text: 'Vater, ich habe gesündigt gegen den Himmel und vor dir', gloss: T('Padre, he pecado contra el cielo y ante ti.') },
    { text: 'Er ist heute sehr früh aufgestanden.', gloss: T('Hoy se levantó muy temprano.') },
  ],
  tables: [
    { caption: T('El participio'), head: [T('Tipo'), T('Infinitivo'), 'Perfekt'], rows: [[T('débil'), 'sagen', 'er hat gesagt'], [T('fuerte'), 'sehen', 'er hat gesehen'], [T('fuerte, con sein'), 'kommen', 'er ist gekommen'], [T('separable'), 'aufstehen', 'er ist aufgestanden'], [T('prefijo fijo'), 'verstehen', 'er hat verstanden'], [T('en -ieren'), 'studieren', 'er hat studiert']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él vino» es:'), options: [T('Er ist gekommen.'), T('Er hat gekommen.'), T('Er ist gekommt.')], answer: 0, explanation: T('{kommen} indica desplazamiento y usa {sein}; es fuerte, con participio en {-en}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {sehen}: «Wir haben den Stern ___» («Hemos visto la estrella»).'), answer: 'gesehen', hint: T('Participio de un verbo fuerte.'), explanation: T('{sehen}, {sah}, {gesehen}: el participio cierra la frase.') },
    { kind: 'choose', prompt: T('¿Cuál es el participio de {verstehen}?'), options: [T('verstanden'), T('geverstanden'), T('vergestanden')], answer: 0, explanation: T('{ver-} es prefijo fijo, y con él no entra {ge-}.') },
    { kind: 'match', prompt: T('Une el infinitivo con el participio.'), pairs: [{ a: 'ankommen', b: 'angekommen' }, { a: 'bekommen', b: 'bekommen' }, { a: 'besuchen', b: 'besucht' }, { a: 'aufstehen', b: 'aufgestanden' }], answer: [0, 1, 2, 3], explanation: T('Con {an} y {auf}, {-ge-} queda en medio; con {be-} no aparece.') },
  ],
};
