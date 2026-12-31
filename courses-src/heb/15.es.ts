import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Los participios'),
  subtitle: T('כֹּתֵב, כָּתוּב'),
  section: T('Otras formas del verbo y guturales'),
  bibleRef: ['PSA.1.6', 'PSA.118.26', 'EXO.13.21', 'GEN.4.9'],
  body: C(`El participio es mitad verbo y mitad nombre. No marca persona, solo género y número, como un adjetivo.

## El activo

En el Qal, la primera vocal es «o»: {כֹּתֵב} (kotev) «escribiendo, que escribe». El femenino suele ser {כֹּתֶבֶת} (kotevet), y los plurales son {כֹּתְבִים} (kotevim) y {כֹּתְבוֹת} (kotevot).

## El pasivo

{כָּתוּב} (katuv) «escrito», femenino {כְּתוּבָה} (ketuva). De él viene la costumbre de citar: «está escrito».

## El tiempo viene del contexto

El participio muestra algo en curso. Hay que decir quién actúa: {אֲנִי הֹלֵךְ} (ani holekh) «yo estoy yendo», «yo iba». También puede indicar lo que está por ocurrir.

## Como nombre

Con frecuencia nombra a quien hace: {שֹׁמֵר} (shomer) «guardia, guardián», {רֹעֶה} (roʿe) «pastor». Con artículo equivale a «el que»: {הַבָּא} (habba) «el que viene».

## En los otros moldes

Piel, Pual, Hifil, Hofal e Hitpael ponen {מ} delante: {מְדַבֵּר} (medabber) «hablando», {מְבָרֵךְ} (mevarekh) «bendiciendo», {מַשְׁלִיךְ} (mashlikh) «lanzando».`),
  vocab: [
    V('כֹּתֵב', 'כָּתַב', 'que escribe'),
    V('כָּתוּב', 'כָּתוּב', 'escrito'),
    V('שֹׁמֵר', 'שֹׁמֵר', 'guardián, que guarda'),
    V('יוֹשֵׁב', 'יָשַׁב', 'sentado, habitante'),
    V('אֹיֵב', 'אֹיֵב', 'enemigo'),
    V('בָּרוּךְ', 'בָּרוּךְ', 'bendito'),
    V('מְדַבֵּר', 'דִּבֶּר', 'que habla'),
    V('דֶּרֶךְ', 'דֶּרֶךְ', 'camino'),
    V('רָשָׁע', 'רָשָׁע', 'impío, malvado'),
  ],
  rules: [
    { n: '1', text: T('Participio activo del Qal: vocal «o» después de la primera letra.') },
    { n: '2', text: T('Participio pasivo del Qal: {־ָ־} y {־וּ־}, como {כָּתוּב}.') },
    { n: '3', text: T('Artículo + participio = «el que».') },
  ],
  notes: [
    { label: T('Bendito y que bendice'), text: T('{בָּרוּךְ} (barukh) «bendito» es participio pasivo del Qal. El verbo «bendecir», en cambio, es Piel: {בֵּרַךְ} (berakh), y «que bendice» es {מְבָרֵךְ}.') },
  ],
  examples: [
    { text: 'כִּי־יוֹדֵעַ יְהוָה דֶּרֶךְ צַדִּיקִים', translit: 'ki yodeaʿ Adonai derekh tsaddiqim', gloss: T('Porque el Señor conoce el camino de los justos.') },
    { text: 'בָּרוּךְ הַבָּא בְּשֵׁם יְהוָה', translit: 'barukh habba beshem Adonai', gloss: T('Bendito el que viene en el nombre del Señor.') },
    { text: 'וַיהוָה הֹלֵךְ לִפְנֵיהֶם', translit: 'vadonai holekh lifnehem', gloss: T('Y el Señor iba delante de ellos.') },
  ],
  tables: [
    { caption: T('Los participios del Qal'), head: [T('Forma'), T('Activo'), T('Pasivo')], rows: [['masc. sing.', 'כֹּתֵב', 'כָּתוּב'], ['fem. sing.', 'כֹּתֶבֶת', 'כְּתוּבָה'], ['masc. pl.', 'כֹּתְבִים', 'כְּתוּבִים'], ['fem. pl.', 'כֹּתְבוֹת', 'כְּתוּבוֹת']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {הַבָּא}?'), options: [T('el que viene'), T('él vendrá'), T('¡ven!')], answer: 0, explanation: T('Artículo más participio se traduce por «el que».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el participio pasivo de {כָּתַב}: ___ «escrito».'), answer: ['כָּתוּב', 'כָּתֻב'], hint: T('Entre las dos últimas letras entra la vocal «u».'), explanation: T('El pasivo del Qal tiene «a» y después «u»: katuv.') },
    { kind: 'choose', prompt: T('{אֹיֵב} (oyev) «enemigo» tiene la forma de:'), options: [T('un participio activo del Qal'), T('un participio pasivo del Qal'), T('un qatal')], answer: 0, explanation: T('Las vocales son «o» y «e», como en {כֹּתֵב}: «el que odia».') },
    { kind: 'match', prompt: T('Une el participio con su sentido.'), pairs: [{ a: 'שֹׁמֵר', b: T('que guarda') }, { a: 'כֹּתֵב', b: T('que escribe') }, { a: 'מְדַבֵּר', b: T('que habla') }, { a: 'בָּרוּךְ', b: T('bendito') }], answer: [0, 1, 2, 3], explanation: T('{מְ} delante, aquí, es del Piel; «a» y «u» marcan el pasivo.') },
  ],
};
