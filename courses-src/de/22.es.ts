import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Los verbos modales'),
  subtitle: T('können, müssen, sollen, wollen, dürfen, mögen'),
  section: T('Los verbos'),
  bibleRef: ['JHN.15.5', 'MAT.22.39', 'LUK.10.25'],
  body: C(`Seis verbos dicen si algo es posible, obligatorio o deseado. El verbo principal va al final, en infinitivo, sin {zu}: {Ich kann das Buch lesen} «puedo leer el libro».

## El sentido de cada uno

{können} «poder, saber hacer»; {müssen} «tener que»; {sollen} «deber», por orden o petición de alguien; {wollen} «querer»; {dürfen} «tener permiso»; {mögen} «gustar».

## Las formas

En singular la vocal suele cambiar, y {ich} y {er} son iguales, sin terminación: {ich kann}, {er kann}; {ich muss}, {er muss}; {ich darf}, {er darf}; {ich will}, {er will}; {ich mag}, {er mag}. {sollen} no cambia la vocal: {ich soll}. En plural todo es regular: {wir können}.

## möchte

{ich möchte} «me gustaría, quisiera» es la forma amable de pedir: {Ich möchte Wasser}.

## Dos negaciones distintas

{Du darfst nicht gehen} «no tienes permiso para ir». {Du musst nicht gehen} «no tienes que ir». La segunda solo quita la obligación.`),
  vocab: [
    V('können', 'können', 'poder, saber hacer'),
    V('müssen', 'müssen', 'tener que'),
    V('sollen', 'sollen', 'deber'),
    V('wollen', 'wollen', 'querer'),
    V('dürfen', 'dürfen', 'tener permiso'),
    V('mögen', 'mögen', 'gustar'),
    V('das Buch', 'Buch', 'libro'),
    V('der Nächste', 'Nächste', 'prójimo'),
    V('nichts', 'nichts', 'nada'),
    V('selbst', 'selbst', 'mismo'),
  ],
  rules: [
    { n: '1', text: T('Modal en segundo lugar, infinitivo al final, sin {zu}.') },
    { n: '2', text: T('{ich} y {er} tienen la misma forma: {ich kann}, {er kann}.') },
    { n: '3', text: T('{nicht dürfen} prohíbe; {nicht müssen} exime.') },
  ],
  notes: [
    { label: T('Du sollst'), text: T('Los mandamientos usan {sollen}, porque la orden viene de otro: {Du sollst} «debes», en el sentido de «Dios te lo manda». {müssen} habla de una necesidad.') },
  ],
  examples: [
    { text: 'denn ohne mich könnt ihr nichts tun', gloss: T('Porque sin mí no podéis hacer nada.') },
    { text: 'Du sollst deinen Nächsten lieben wie dich selbst.', gloss: T('Amarás a tu prójimo como a ti mismo.') },
    { text: 'Meister, was muß ich tun', gloss: T('Maestro, ¿qué debo hacer?') },
    { text: 'Ich will dich verstehen.', gloss: T('Quiero entenderte.') },
  ],
  tables: [
    { caption: T('Los modales en presente'), head: [T('Persona'), 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen'], rows: [['ich', 'kann', 'muss', 'soll', 'will', 'darf', 'mag'], ['du', 'kannst', 'musst', 'sollst', 'willst', 'darfst', 'magst'], ['er, sie, es', 'kann', 'muss', 'soll', 'will', 'darf', 'mag'], ['wir', 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen'], ['ihr', 'könnt', 'müsst', 'sollt', 'wollt', 'dürft', 'mögt'], ['sie, Sie', 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él puede leer» es:'), options: [T('Er kannt lesen.'), T('Er kann lesen.'), T('Er kann zu lesen.')], answer: 1, explanation: T('{er kann} no lleva {-t}, y el infinitivo va sin {zu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {wollen}: «Ich ___ dich verstehen» («Quiero entenderte»).'), answer: 'will', hint: T('Presente; la vocal cambia en singular.'), explanation: T('{wollen} tiene {will} con {ich} y {er}, sin terminación.') },
    { kind: 'choose', prompt: T('«Du musst nicht gehen» quiere decir:'), options: [T('No tienes permiso para ir'), T('No tienes que ir'), T('No quieres ir')], answer: 1, explanation: T('{nicht müssen} quita la obligación; prohibir es {nicht dürfen}.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'müssen', b: T('tener que') }, { a: 'wollen', b: T('querer') }, { a: 'dürfen', b: T('tener permiso') }, { a: 'mögen', b: T('gustar') }], answer: [0, 1, 2, 3], explanation: T('{dürfen} es el poder de quien recibió permiso; {können}, el de quien es capaz.') },
  ],
};
