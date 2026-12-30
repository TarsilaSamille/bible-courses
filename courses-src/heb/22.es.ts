import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Lectura: Rut 1:16-17'),
  subtitle: T('עַמֵּךְ עַמִּי'),
  section: T('Lecturas y formas compuestas'),
  bibleRef: ['RUT.1.16-17'],
  body: C(`Rut habla con Noemí, su suegra. Por eso todo «tú» de este texto está en femenino.

## El pedido

{אַל־תִּפְגְּעִי־בִי} (al tifgeʿi vi) «no insistas conmigo»: {אַל} más la forma de «tú» femenina, con {־ִי} al final. {לְעָזְבֵךְ} (leʿozvekh) «en dejarte» es un infinitivo con el sufijo {־ֵךְ}, «te», dicho a una mujer.

## Ir y pasar la noche

{אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ} (el asher telekhi elekh) «adonde vayas, iré». El mismo verbo viene dos veces: {תֵּלְכִי} es «tú», {אֵלֵךְ} es «yo». El par se repite con «pasar la noche»: {תָּלִינִי אָלִין} (talini alin).

## Pueblo y Dios

{עַמֵּךְ עַמִּי} (ʿammekh ʿammi) «tu pueblo es mi pueblo». No hay verbo; solo los sufijos «tu» y «mi».

## Versículo 17

{תָּמוּתִי אָמוּת} (tamuti amut) «mueras, moriré», en el mismo molde. {אֶקָּבֵר} (eqqaver) «seré sepultada» es Nifal, con sentido pasivo. {הַמָּוֶת יַפְרִיד} (hammavet yafrid) «la muerte separará» es Hifil, con «él», porque {מָוֶת} es masculino en hebreo.`),
  vocab: [
    V('פָּגַע', 'פָּגַע', 'encontrar; con {בְּ}, insistir con'),
    V('עָזַב', 'עָזַב', 'dejar, abandonar'),
    V('שׁוּב', 'שׁוּב', 'volver'),
    V('לָן', 'לוּן', 'pasar la noche'),
    V('עַם', 'עַם', 'pueblo'),
    V('מֵת', 'מוּת', 'morir'),
    V('קָבַר', 'קָבַר', 'sepultar'),
    V('מָוֶת', 'מָוֶת', 'muerte'),
    V('שָׁם', 'שָׁם', 'allí'),
    V('כֹּה', 'כֹּה', 'así'),
  ],
  rules: [
    { n: '1', text: T('«Tú» femenino en el yiqtol: {ת} delante y {־ִי} al final: {תֵּלְכִי}.') },
    { n: '2', text: T('Sufijo de «tu, te» para una mujer: {־ֵךְ}.') },
    { n: '3', text: T('Dos términos uno al lado del otro forman oración: {עַמֵּךְ עַמִּי}.') },
  ],
  notes: [
    { label: T('La fórmula del juramento'), text: T('{כֹּה יַעֲשֶׂה יְהוָה לִי וְכֹה יֹסִיף} (ko yaʿase Adonai li vekho yosif) «así me haga el Señor, y aún más» es un juramento: Rut llama sobre sí un castigo que no nombra, si falta a su palabra.') },
  ],
  examples: [
    { text: 'כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ וּבַאֲשֶׁר תָּלִינִי אָלִין', translit: 'ki el asher telekhi elekh uvaasher talini alin', gloss: T('Porque adonde vayas, iré, y donde pases la noche, pasaré la noche.') },
    { text: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי', translit: 'ʿammekh ʿammi velohayikh elohay', gloss: T('Tu pueblo es mi pueblo, y tu Dios es mi Dios.') },
    { text: 'בַּאֲשֶׁר תָּמוּתִי אָמוּת וְשָׁם אֶקָּבֵר', translit: 'baasher tamuti amut vesham eqqaver', gloss: T('Donde mueras, moriré, y allí seré sepultada.') },
  ],
  tables: [
    { caption: T('Tú y yo'), head: [T('Tú, femenino'), T('Yo'), T('Verbo')], rows: [['תֵּלְכִי', 'אֵלֵךְ', T('ir')], ['תָּלִינִי', 'אָלִין', T('pasar la noche')], ['תָּמוּתִי', 'אָמוּת', T('morir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué Rut dice {תֵּלְכִי} y no {תֵּלֵךְ}?'), options: [T('porque ella misma es mujer'), T('porque habla con una mujer'), T('porque habla con varias personas')], answer: 1, explanation: T('La {־ִי} marca el género de quien escucha, Noemí, y no el de quien habla.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «mi pueblo»: {עַמֵּךְ} ___'), answer: 'עַמִּי', hint: T('La misma palabra, con el sufijo de «yo».'), explanation: T('{עַם} más {־ִי} da {עַמִּי}, con la {מ} duplicada.') },
    { kind: 'choose', prompt: T('{אֶקָּבֵר} quiere decir:'), options: [T('sepultaré'), T('seré sepultada'), T('serás sepultada')], answer: 1, explanation: T('Es Nifal, pasivo, y la {א} inicial es «yo». La {נ} del Nifal se fundió en la {קּ}.') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'אֵלֵךְ', b: T('iré') }, { a: 'תֵּלְכִי', b: T('irás') }, { a: 'אָמוּת', b: T('moriré') }, { a: 'תָּמוּתִי', b: T('morirás') }], answer: [0, 1, 2, 3], explanation: T('{א} delante es «yo»; {ת} delante con {־ִי} al final es «tú», femenino.') },
  ],
};
