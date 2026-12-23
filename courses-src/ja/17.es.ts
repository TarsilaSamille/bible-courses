import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('La frase antes del nombre'),
  subtitle: T('信じる者 (shinjiru mono), 来た人 (kita hito)'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.16', 'MAT.5.14', 'ROM.8.28', 'PSA.121.2'],
  body: C(`En «la persona que vino», el español pone la descripción después del nombre y la une con «que». El japonés pone la frase entera antes del nombre, sin palabra de enlace.

## Cómo funciona

{来た} (kita) es «vino». Delante de {人} (hito) «persona», tenemos {来た人} (kita hito) «la persona que vino». Del mismo modo, {信じる者} (shinjiru mono) es «el que cree».

## Con más piezas

La frase de delante puede tener partículas: {水を飲む人} (mizu o nomu hito) «la persona que bebe agua». El verbo queda en general en la forma simple, incluso en un texto cortés.

## Verbo que se vuelve nombre

{こと} (koto) «hecho, cosa» convierte la acción en nombre: {信じること} (shinjiru koto) «creer, el acto de creer».

## Poder hacer

Con {こと} se dice también lo que es posible: {見ることができる} (miru koto ga dekiru) «poder ver». La negativa es {見ることができない} (miru koto ga dekinai).

## Cómo leer

Si después de un verbo simple viene un nombre, la frase hasta ahí describe ese nombre. Lee primero el nombre, después vuelve.`),
  vocab: [
    V('者', '者', 'mono, el que, persona'),
    V('こと', 'こと', 'koto, hecho, cosa'),
    V('できる', 'できる', 'dekiru, poder, ser posible'),
    V('御子', '御子', 'miko, el Hijo (de Dios)'),
    V('隠れる', '隠れる', 'kakureru, esconderse'),
    V('愛する', '愛する', 'aisuru, amar'),
    V('造る', '造る', 'tsukuru, hacer, crear'),
    V('助け', '助け', 'tasuke, socorro'),
  ],
  rules: [
    { n: '1', text: T('Frase + nombre: la frase describe el nombre.') },
    { n: '2', text: T('Verbo + {こと} (koto): la acción se vuelve nombre.') },
    { n: '3', text: T('Verbo + {ことができる} (koto ga dekiru): poder hacer.') },
  ],
  notes: [
    { label: T('{が} (ga) o {の} (no) dentro de la frase'), text: T('En la frase que describe, quien actúa lleva {が} (ga), y a veces {の} (no): {神が造った人} (Kami ga tsukutta hito) y {神の造った人} (Kami no tsukutta hito) son las dos «la persona que Dios hizo».') },
  ],
  examples: [
    { text: '御子を信じる者', translit: 'miko o shinjiru mono', gloss: T('El que cree en el Hijo.') },
    { text: '山の上にある町は隠れることができない', translit: 'Yama no ue ni aru machi wa kakureru koto ga dekinai.', gloss: T('Una ciudad que está sobre un monte no puede esconderse.') },
    { text: '神を愛する者たち', translit: 'Kami o aisuru monotachi', gloss: T('Los que aman a Dios.') },
    { text: '天と地を造られた主から来る', translit: 'Ten to chi o tsukurareta Shu kara kuru.', gloss: T('Viene del Señor, que hizo el cielo y la tierra.') },
  ],
  tables: [
    { caption: T('La descripción va antes'), head: [T('Japonés'), T('Lectura'), T('Sentido')], rows: [['来る人', 'kuru hito', T('la persona que viene')], ['来ない人', 'konai hito', T('la persona que no viene')], ['来た人', 'kita hito', T('la persona que vino')], ['パンを食べる子供', 'pan o taberu kodomo', T('el niño que come pan')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «la persona que vino»?'), options: [T('人が来た (hito ga kita)'), T('来る人 (kuru hito)'), T('来た人 (kita hito)')], answer: 2, explanation: T('El verbo en pasado va antes del nombre. {人が来た} (hito ga kita) es la frase completa «una persona vino».') },
  exercises: [
    { kind: 'fill', prompt: T('«La persona que bebe agua»: {水} (mizu) {を} (o) {飲む} (nomu) ___. El kanji de «persona», leído hito.'), answer: ['人', 'ひと'], hint: T('Un solo kanji, de dos trazos.'), explanation: T('El nombre descrito va al final, después de la frase que lo describe.') },
    { kind: 'choose', prompt: T('{見ることができない} (miru koto ga dekinai) quiere decir:'), options: [T('no querer ver'), T('poder ver'), T('no poder ver')], answer: 2, explanation: T('{できない} (dekinai) es la negativa de {できる} (dekiru) «ser posible».') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '信じる者 (shinjiru mono)', b: T('el que cree') }, { a: '信じない者 (shinjinai mono)', b: T('el que no cree') }, { a: '信じた者 (shinjita mono)', b: T('el que creyó') }, { a: '信じること (shinjiru koto)', b: T('el acto de creer') }], answer: [0, 1, 2, 3], explanation: T('{者} (mono) es la persona; {こと} (koto) es la acción.') },
  ],
};
