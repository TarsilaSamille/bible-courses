import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Las palabras pequeñas que unen'),
  subtitle: T('כִּי, אִם, הִנֵּה, גַּם'),
  section: T('Partículas'),
  bibleRef: ['GEN.1.10', 'PSA.23.4', 'ISA.1.18', 'ISA.6.8'],
  body: C(`Las partículas son palabras que en general no cambian de forma. Muestran cómo una oración se une a otra.

## כִּי

{כִּי} (ki) tiene varios usos. Puede ser «porque»: {כִּי־טוֹב יְהוָה} (ki tov Adonai) «porque el Señor es bueno». Después de «ver» o «saber» es «que»: {וַיַּרְא כִּי־טוֹב} (vayyar ki tov) «y vio que era bueno». También puede ser «cuando».

## אִם

{אִם} (im) es «si»: {אִם־שָׁמוֹעַ תִּשְׁמְעוּ} (im shamoaʿ tishmeʿu) «si de veras escucháis». Juntas, {כִּי אִם} (ki im) quieren decir «sino», «excepto».

## הִנֵּה

{הִנֵּה} (hinne) «he aquí» dirige la mirada a algo que está ahí. Con sufijo: {הִנְנִי} (hineni) «heme aquí», la respuesta de Isaías.

## Sumar y limitar

{גַּם} (gam) «también», {אַף} (af) «y aun», {אַךְ} (akh) y {רַק} (raq) «solamente», {אוֹ} (o) «o».

## נָא

{נָא} (na) suaviza un pedido o una invitación: {לְכוּ־נָא} (lekhu na) «venid, pues».`),
  vocab: [
    V('כִּי', 'כִּי', 'porque, que, cuando'),
    V('אִם', 'אִם', 'si'),
    V('הִנֵּה', 'הִנֵּה', 'he aquí'),
    V('גַּם', 'גַּם', 'también'),
    V('אַף', 'אַף', 'y aun, hasta'),
    V('אַךְ', 'אַךְ', 'solamente, pero'),
    V('רַק', 'רַק', 'solamente'),
    V('אוֹ', 'אוֹ', 'o'),
    V('נָא', 'נָא', 'pues, por favor'),
  ],
  rules: [
    { n: '1', text: T('{כִּי}: «porque», «que» o «cuando»; mira el verbo anterior y el contexto.') },
    { n: '2', text: T('{אִם} abre una condición: «si».') },
    { n: '3', text: T('{הִנֵּה} presenta algo y puede llevar sufijo: {הִנְנִי}.') },
  ],
  notes: [
    { label: T('Una «y» que vale «pero»'), text: T('{וְ} (ve) une oraciones sin decir de qué modo. Según el contexto, se traduce por «y», «pero», «entonces» o «mientras».') },
  ],
  examples: [
    { text: 'וַיַּרְא אֱלֹהִים כִּי־טוֹב', translit: 'vayyar elohim ki tov', gloss: T('Y vio Dios que era bueno.') },
    { text: 'גַּם כִּי־אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא־אִירָא רָע', translit: 'gam ki elekh bege tsalmavet lo ira raʿ', gloss: T('Aunque ande por el valle de sombra de muerte, no temeré mal alguno.') },
    { text: 'אִם־יִהְיוּ חֲטָאֵיכֶם כַּשָּׁנִים כַּשֶּׁלֶג יַלְבִּינוּ', translit: 'im yihyu ḥataekhem kashshanim kashsheleg yalbinu', gloss: T('Si vuestros pecados son como la grana, quedarán blancos como la nieve.') },
    { text: 'וָאֹמַר הִנְנִי שְׁלָחֵנִי', translit: 'vaomar hineni shelaḥeni', gloss: T('Y yo dije: Heme aquí, envíame.') },
  ],
  tables: [
    { caption: T('Partículas y su trabajo'), head: [T('Partícula'), T('Qué hace'), T('Sentido')], rows: [['כִּי', T('explica o completa'), T('porque, que')], ['אִם', T('pone una condición'), T('si')], ['הִנֵּה', T('presenta'), T('he aquí')], ['גַּם', T('suma'), T('también')], ['רַק', T('limita'), T('solamente')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {וַיַּרְא אֱלֹהִים כִּי־טוֹב}, ¿cómo se traduce {כִּי}?'), options: [T('si'), T('o'), T('que')], answer: 2, explanation: T('Después de «vio», {כִּי} introduce lo que se vio: «que era bueno».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe la partícula que quiere decir «si», de condición: ___'), answer: 'אִם', hint: T('Es la palabra que abre el ejemplo de Isaías 1:18.'), explanation: T('{אִם} con «i» es «si»; con «e» larga, {אֵם} es «madre».') },
    { kind: 'choose', prompt: T('¿Qué dice Isaías con {הִנְנִי}?'), options: [T('envíame'), T('¿quién irá?'), T('heme aquí')], answer: 2, explanation: T('Es {הִנֵּה} con el sufijo «yo»; {שְׁלָחֵנִי} (shelaḥeni) es lo que significa «envíame».') },
    { kind: 'match', prompt: T('Une la partícula con su sentido.'), pairs: [{ a: 'גַּם', b: T('también') }, { a: 'אוֹ', b: T('o') }, { a: 'רַק', b: T('solamente') }, { a: 'הִנֵּה', b: T('he aquí') }], answer: [0, 1, 2, 3], explanation: T('De estas cuatro, {הִנֵּה} es la que recibe sufijos.') },
  ],
};
