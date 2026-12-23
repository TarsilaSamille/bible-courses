import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('El orden de la oración'),
  subtitle: T('בָּרָא אֱלֹהִים; יְהוָה הוּא הָאֱלֹהִים'),
  section: T('La oración'),
  bibleRef: ['GEN.1.5', 'GEN.27.22', 'GEN.13.12', '1KI.18.39'],
  body: C(`Hay dos tipos de oración en hebreo: la que tiene verbo y la que no lo tiene.

## La oración con verbo

El verbo suele ir primero, después el sujeto y el objeto: {בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם} (bara elohim et hashshamayim) «Dios creó los cielos». El verbo ya lleva la persona en su forma, y por eso el sujeto puede faltar: {וַיֹּאמֶר} (vayyomer) es «y él dijo».

## Cuando otra cosa va primero

Si el sujeto o el objeto pasa delante, hay una razón: énfasis, contraste o un tema nuevo. En Génesis 13:12, {אַבְרָם יָשַׁב … וְלוֹט יָשַׁב} (avram yashav … velot yashav) pone a Abram y a Lot frente a frente: «Abram habitó aquí, pero Lot habitó allí».

## La oración sin verbo

Une dos términos y en general se traduce con «ser»: {הַקֹּל קוֹל יַעֲקֹב} (haqqol qol yaʿaqov) «la voz es voz de Jacob». A veces entra un pronombre en medio: {יְהוָה הוּא הָאֱלֹהִים} (Adonai hu haelohim) «el Señor, él es Dios».

## El tiempo

La oración sin verbo no dice el tiempo. Para el pasado o el futuro se puede usar {הָיָה} (haya).`),
  vocab: [
    V('קוֹל', 'קוֹל', 'voz, sonido'),
    V('יָשַׁב', 'יָשַׁב', 'sentarse, habitar'),
    V('קָרָא', 'קָרָא', 'llamar, leer'),
    V('הֵם', 'הֵם', 'ellos'),
    V('אֲנַחְנוּ', 'אֲנַחְנוּ', 'nosotros'),
    V('צֹאן', 'צֹאן', 'rebaño, ovejas'),
    V('לֵב', 'לֵב', 'corazón'),
    V('פֶּה', 'פֶּה', 'boca'),
  ],
  rules: [
    { n: '1', text: T('Orden más común con verbo: verbo, sujeto, objeto.') },
    { n: '2', text: T('Sujeto u objeto antes del verbo: busca énfasis, contraste o tema nuevo.') },
    { n: '3', text: T('Oración sin verbo: traduce en general con «es», «son», «era», según el contexto.') },
  ],
  notes: [
    { label: T('¿Llamarlo cómo?'), text: T('Con {קָרָא} (qara), «llamar», quien recibe el nombre va con {לְ}: {וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם} (vayyiqra elohim laor yom) es «y Dios llamó a la luz día».') },
  ],
  examples: [
    { text: 'וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה', translit: 'vayyiqra elohim laor yom velaḥoshekh qara layela', gloss: T('Y Dios llamó a la luz día, y a la oscuridad llamó noche.') },
    { text: 'הַקֹּל קוֹל יַעֲקֹב', translit: 'haqqol qol yaʿaqov', gloss: T('La voz es la voz de Jacob.') },
    { text: 'אַבְרָם יָשַׁב בְּאֶרֶץ־כְּנָעַן וְלוֹט יָשַׁב בְּעָרֵי הַכִּכָּר', translit: 'avram yashav beerets kenaʿan velot yashav beʿare hakkikkar', gloss: T('Abram habitó en la tierra de Canaán, y Lot habitó en las ciudades de la llanura.') },
    { text: 'יְהוָה הוּא הָאֱלֹהִים', translit: 'Adonai hu haelohim', gloss: T('El Señor, él es Dios.') },
  ],
  tables: [
    { caption: T('Dos tipos de oración'), head: [T('Tipo'), T('Ejemplo'), T('Sentido')], rows: [[T('con verbo'), 'בָּרָא אֱלֹהִים', T('Dios creó')], [T('sin verbo, nombre + nombre'), 'אַתָּה הָאִישׁ', T('tú eres el hombre')], [T('sin verbo, nombre + adjetivo'), 'הָאִישׁ טוֹב', T('el hombre es bueno')], [T('con pronombre en medio'), 'יְהוָה הוּא הָאֱלֹהִים', T('el Señor, él es Dios')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En Génesis 1:5, ¿por qué {לַחֹשֶׁךְ} va antes de {קָרָא}?'), options: [T('para contrastar con la luz'), T('porque es el sujeto'), T('porque es una pregunta')], answer: 0, explanation: T('La oración opone luz y oscuridad, día y noche; el sujeto sigue siendo Dios.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el pronombre «él»: {יְהוָה} ___ {הָאֱלֹהִים}'), answer: 'הוּא', hint: T('Tres letras, entre los dos términos de la oración.'), explanation: T('El pronombre retoma el sujeto y lo une al otro término.') },
    { kind: 'choose', prompt: T('¿Cuál de estas oraciones no tiene verbo?'), options: [T('אַתָּה הָאִישׁ'), T('בָּרָא אֱלֹהִים'), T('וַיֵּלֶךְ אַבְרָם')], answer: 0, explanation: T('«Tú eres el hombre»: un pronombre y un nombre, sin verbo «ser».') },
    { kind: 'match', prompt: T('Une la oración con su sentido.'), pairs: [{ a: 'וַיֵּלֶךְ אַבְרָם', b: T('y Abram fue') }, { a: 'הָאִישׁ טוֹב', b: T('el hombre es bueno') }, { a: 'אֲנִי יְהוָה', b: T('yo soy el Señor') }, { a: 'בָּרָא אֱלֹהִים', b: T('Dios creó') }], answer: [0, 1, 2, 3], explanation: T('Con verbo, el sujeto va después; sin verbo, los términos quedan uno al lado del otro.') },
  ],
};
