import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('El artículo definido'),
  subtitle: T('הַמֶּלֶךְ, הָאָרֶץ'),
  section: T('Alfabeto y artículo'),
  bibleRef: ['GEN.1.1', '2SA.12.7'],
  body: C(`El hebreo tiene un solo artículo, «el, la, los, las». Es una sílaba pegada al comienzo de la palabra y no cambia con el género ni con el número.

## La forma común

Es {הַ} (ha) más un dagesh en la letra siguiente, que así se duplica: {מֶלֶךְ} (melekh) «un rey», {הַמֶּלֶךְ} (hammelekh) «el rey»; {יוֹם} (yom) «un día», {הַיּוֹם} (hayyom) «el día».

## Ante א, ע y ר

Esas letras no aceptan el dagesh que duplica. A cambio, la vocal del artículo se alarga: {הָאִישׁ} (haish) «el hombre», {הָעִיר} (haʿir) «la ciudad», {הָרֹאשׁ} (harosh) «la cabeza».

## Ante ה y ח

Tampoco hay dagesh, pero en general el artículo sigue siendo {הַ}: {הַחֹשֶׁךְ} (haḥoshekh) «la oscuridad». Ante {חָ}, y ante {הָ} o {עָ} sin acento, es {הֶ}: {הֶחָכָם} (heḥakham) «el sabio», {הֶהָרִים} (heharim) «los montes».

## Sin artículo

No existe palabra para «un» o «una»: {אִישׁ} (ish) es «hombre» o «un hombre», según la frase. Y {אֶרֶץ} (erets) «tierra» cambia de vocal con el artículo: {הָאָרֶץ} (haarets) «la tierra».`),
  vocab: [
    V('יוֹם', 'יוֹם', 'día'),
    V('אִישׁ', 'אִישׁ', 'hombre'),
    V('עִיר', 'עִיר', 'ciudad'),
    V('רֹאשׁ', 'רֹאשׁ', 'cabeza'),
    V('אֶרֶץ', 'אֶרֶץ', 'tierra'),
    V('שָׁמַיִם', 'שָׁמַיִם', 'cielos, cielo'),
    V('חֹשֶׁךְ', 'חֹשֶׁךְ', 'oscuridad, tinieblas'),
    V('הַר', 'הַר', 'monte'),
    V('בַּיִת', 'בַּיִת', 'casa'),
    V('חָכָם', 'חָכָם', 'sabio'),
  ],
  rules: [
    { n: '1', text: T('El artículo es {הַ} + dagesh: {הַבַּיִת} (habbayit) «la casa».') },
    { n: '2', text: T('Ante {א}, {ע} y {ר}, en general es {הָ}, sin dagesh.') },
    { n: '3', text: T('El artículo es el mismo para masculino, femenino, singular y plural.') },
  ],
  notes: [
    { label: T('Hoy'), text: T('{הַיּוֹם} es «el día», pero también quiere decir «hoy»: este día en que se habla.') },
  ],
  examples: [
    { text: 'אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', translit: 'et hashshamayim veet haarets', gloss: T('Los cielos y la tierra.') },
    { text: 'אַתָּה הָאִישׁ', translit: 'atta haish', gloss: T('Tú eres el hombre.') },
    { text: 'אֶל־הֶהָרִים', translit: 'el heharim', gloss: T('A los montes.') },
  ],
  tables: [
    { caption: T('El artículo ante cada letra'), head: [T('Ante'), T('Artículo'), T('Ejemplo')], rows: [[T('letra común'), 'הַ + dagesh', 'הַמֶּלֶךְ'], ['א, ע, ר', 'הָ', 'הָאִישׁ'], ['ה, ח', 'הַ', 'הַחֹשֶׁךְ'], [T('חָ; הָ, עָ sin acento'), 'הֶ', 'הֶהָרִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «el rey»?'), options: [T('הָמֶלֶךְ'), T('הֶמֶלֶךְ'), T('הַמֶּלֶךְ')], answer: 2, explanation: T('{מ} es una letra común: {הַ} con dagesh.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo a {אֶרֶץ} y escribe la palabra entera: ___ «la tierra».'), answer: 'הָאָרֶץ', hint: T('El artículo se pega delante de la alef.'), explanation: T('Ante {א} el artículo es {הָ}, y aquí también cambia la vocal de la palabra.') },
    { kind: 'choose', prompt: T('¿Por qué no hay dagesh tras el artículo en {הָעִיר}?'), options: [T('la palabra es femenina'), T('la palabra es corta'), T('{ע} no se duplica')], answer: 2, explanation: T('{ע} no acepta el dagesh que duplica, y la vocal del artículo se alarga.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'הַיּוֹם', b: T('el día') }, { a: 'הָרֹאשׁ', b: T('la cabeza') }, { a: 'הָעִיר', b: T('la ciudad') }, { a: 'הַבַּיִת', b: T('la casa') }], answer: [0, 1, 2, 3], explanation: T('Quita el artículo y aparece la palabra del vocabulario: {יוֹם}, {רֹאשׁ}, {עִיר}, {בַּיִת}.') },
  ],
};
