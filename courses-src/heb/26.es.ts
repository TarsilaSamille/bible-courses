import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Los adverbios'),
  subtitle: T('מְאֹד, שָׁם, הַיּוֹם'),
  section: T('Adverbio y negación'),
  bibleRef: ['GEN.1.7', 'GEN.12.5', 'GEN.15.1', 'PSA.121.6'],
  body: C(`El adverbio dice cómo, dónde, cuándo o cuánto. El hebreo no tiene un final propio para él, como nuestro «-mente», y por eso lo saca de varios lugares.

## Palabras que ya son adverbios

{מְאֹד} (meod) «muy», {שָׁם} (sham) «allí», {פֹּה} (po) «aquí», {כֹּה} (ko) y {כֵּן} (ken) «así», {עַתָּה} (ʿatta) «ahora», {אָז} (az) «entonces», {עוֹד} (ʿod) «aún, más». {מְאֹד} va después del adjetivo: {טוֹב מְאֹד} (tov meod) «muy bueno».

## Un nombre usado como adverbio

{הַיּוֹם} (hayyom) «hoy» es «el día». Con {בְּ}, un nombre dice de qué modo: {בְּשָׁלוֹם} (beshalom) «en paz».

## El final ־ָם

Algunas palabras lo tienen: {יוֹמָם} (yomam) «de día», {חִנָּם} (ḥinnam) «gratis, sin motivo».

## Hacia dónde

Una {־ָה} sin acento al final indica dirección: {אֶרֶץ} (erets) «tierra», {אַרְצָה} (artsa) «a la tierra»; {שָׁמָּה} (shamma) «hacia allí».

## Un verbo que hace de adverbio

{שָׁב} (shav) «volver» junto a otro verbo puede querer decir «de nuevo»: {וַיָּשָׁב וַיִּשְׁלַח} (vayyashov vayyishlaḥ) «y envió de nuevo».`),
  vocab: [
    V('שָׁם', 'שָׁם', 'allí'),
    V('פֹּה', 'פֹּה', 'aquí'),
    V('כֵּן', 'כֵּן', 'así'),
    V('עַתָּה', 'עַתָּה', 'ahora'),
    V('אָז', 'אָז', 'entonces'),
    V('עוֹד', 'עוֹד', 'aún, más'),
    V('יוֹמָם', 'יוֹמָם', 'de día'),
    V('חִנָּם', 'חִנָּם', 'gratis, sin motivo'),
    V('הַרְבֵּה', 'הַרְבֵּה', 'mucho'),
    V('מְעַט', 'מְעַט', 'poco'),
  ],
  rules: [
    { n: '1', text: T('{מְאֹד} va después de la palabra que refuerza.') },
    { n: '2', text: T('{־ָה} sin acento al final = «a, hacia».') },
    { n: '3', text: T('{בְּ} + nombre puede valer por un adverbio de modo.') },
  ],
  notes: [
    { label: T('Dos {־ָה} diferentes'), text: T('La {־ָה} del femenino lleva el acento: {טוֹבָה} (tova). La de dirección no: en {אַרְצָה} la fuerza queda al comienzo, ÁRtsa.') },
  ],
  examples: [
    { text: 'וַיְהִי־כֵן', translit: 'vayehi khen', gloss: T('Y así fue.') },
    { text: 'וַיֵּצְאוּ לָלֶכֶת אַרְצָה כְּנַעַן', translit: 'vayyetseu lalekhet artsa kenaʿan', gloss: T('Y salieron para ir a la tierra de Canaán.') },
    { text: 'שְׂכָרְךָ הַרְבֵּה מְאֹד', translit: 'sekharekha harbe meod', gloss: T('Tu recompensa es muy grande.') },
    { text: 'יוֹמָם הַשֶּׁמֶשׁ לֹא־יַכֶּכָּה', translit: 'yomam hashshemesh lo yakkekka', gloss: T('De día el sol no te herirá.') },
  ],
  tables: [
    { caption: T('Adverbios comunes'), head: [T('Pregunta'), T('Hebreo'), T('Sentido')], rows: [[T('¿dónde?'), 'פֹּה, שָׁם', T('aquí, allí')], [T('¿cuándo?'), 'עַתָּה, אָז', T('ahora, entonces')], [T('¿cómo?'), 'כֹּה, כֵּן', T('así')], [T('¿cuánto?'), 'מְאֹד, מְעַט', T('muy, poco')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué muestra el final de {אַרְצָה}?'), options: [T('femenino: «tierra buena»'), T('posesión: «mi tierra»'), T('dirección: «a la tierra»')], answer: 2, explanation: T('Es la {־ָה} sin acento, que indica hacia dónde se va.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «muy»: {טוֹב} ___ «muy bueno».'), answer: 'מְאֹד', hint: T('Está al final de la creación, en Génesis 1:31.'), explanation: T('En hebreo este adverbio va después del adjetivo.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «de día»?'), options: [T('יוֹמַיִם'), T('יָמִים'), T('יוֹמָם')], answer: 2, explanation: T('El final {־ָם} hace el adverbio; {יוֹמַיִם} es «dos días» y {יָמִים} es «días».') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'שָׁם', b: T('allí') }, { a: 'עַתָּה', b: T('ahora') }, { a: 'כֵּן', b: T('así') }, { a: 'עוֹד', b: T('aún') }], answer: [0, 1, 2, 3], explanation: T('No confundas {שָׁם} «allí» con {שֵׁם} «nombre».') },
  ],
};
