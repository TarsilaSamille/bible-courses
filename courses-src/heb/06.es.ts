import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Lectura: Génesis 1:1-3'),
  subtitle: T('בְּרֵאשִׁית בָּרָא אֱלֹהִים'),
  section: T('Primeros textos'),
  bibleRef: ['GEN.1.1-3'],
  body: C(`Tres versículos con mucho de lo que ya viste.

## Versículo 1

{בְּרֵאשִׁית} (bereshit) «en el principio» es {בְּ} (be) «en» pegado a {רֵאשִׁית} (reshit) «comienzo». El verbo va antes del sujeto: {בָּרָא אֱלֹהִים} (bara elohim) «Dios creó», qatal, «él». {אֱלֹהִים} va sin artículo porque aquí funciona como nombre propio. En cambio, {אֵת} (et) no se traduce: avisa que viene el objeto directo definido, en este caso {הַשָּׁמַיִם} (hashshamayim) «los cielos» y {הָאָרֶץ} (haarets) «la tierra».

## Versículo 2

{הָיְתָה} (hayeta) «era» es «ella» en el qatal, porque {אֶרֶץ} es femenino. {תֹהוּ וָבֹהוּ} (tohu vavohu) quiere decir «sin forma y vacía». {עַל־פְּנֵי} (ʿal pene) es «sobre la faz de». {מְרַחֶפֶת} (meraḥefet) «se cernía» está en femenino singular porque concuerda con {רוּחַ} (ruaḥ) «espíritu, viento».

## Versículo 3

{וַיֹּאמֶר} (vayyomer) «y dijo» es la forma propia de la narración. {יְהִי} (yehi) «haya» es una orden, y {וַיְהִי} (vayehi) «y hubo» cuenta que se cumplió. Las dos vienen de {הָיָה} (haya) «ser, haber».`),
  vocab: [
    V('רֵאשִׁית', 'רֵאשִׁית', 'comienzo'),
    V('אֱלֹהִים', 'אֱלֹהִים', 'Dios, dioses'),
    V('הָיָה', 'הָיָה', 'ser, haber, suceder'),
    V('תֹהוּ', 'תֹּהוּ', 'vacío, caos'),
    V('בֹהוּ', 'בֹּהוּ', 'vacío'),
    V('תְהוֹם', 'תְּהוֹם', 'abismo'),
    V('עַל', 'עַל', 'sobre'),
    V('פָּנִים', 'פָּנִים', 'rostro, faz'),
    V('מַיִם', 'מַיִם', 'agua, aguas'),
    V('אֵת', 'אֵת', 'marca del objeto directo definido'),
  ],
  rules: [
    { n: '1', text: T('{אֵת}, o {אֶת־}, va ante el objeto directo definido y no se traduce.') },
    { n: '2', text: T('Con el verbo delante, el orden común es verbo, sujeto, objeto: {בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם}.') },
    { n: '3', text: T('El verbo concuerda con el sujeto en género: {הָאָרֶץ הָיְתָה} «la tierra era», femenino.') },
  ],
  notes: [
    { label: T('La «y» pegada'), text: T('«Y» es {וְ} (ve), pegada a la palabra siguiente: {וְהָאָרֶץ} (vehaarets) «y la tierra». Cambia de vocal según lo que sigue: {וָבֹהוּ}, {וּבֵין} (uven) «y entre».') },
  ],
  examples: [
    { text: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', translit: 'bereshit bara elohim et hashshamayim veet haarets', gloss: T('En el principio Dios creó los cielos y la tierra.') },
    { text: 'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם', translit: 'vehaarets hayeta tohu vavohu veḥoshekh ʿal pene tehom', gloss: T('Y la tierra era sin forma y vacía, y había oscuridad sobre la faz del abismo.') },
    { text: 'וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם', translit: 'veruaḥ elohim meraḥefet ʿal pene hammayim', gloss: T('Y el espíritu de Dios se cernía sobre la faz de las aguas.') },
    { text: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר', translit: 'vayyomer elohim yehi or vayehi or', gloss: T('Y dijo Dios: Haya luz. Y hubo luz.') },
  ],
  tables: [
    { caption: T('Qué concuerda con qué'), head: [T('Palabra'), T('Forma'), T('Concuerda con')], rows: [['בָּרָא', T('él'), 'אֱלֹהִים'], ['הָיְתָה', T('ella'), 'הָאָרֶץ'], ['מְרַחֶפֶת', 'fem. sing.', 'רוּחַ'], ['וַיֹּאמֶר', T('él'), 'אֱלֹהִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {הָיְתָה} está en la forma de «ella»?'), options: [T('porque {הָאָרֶץ} es femenino'), T('porque {אֱלֹהִים} es plural'), T('porque {חֹשֶׁךְ} es el sujeto')], answer: 0, explanation: T('El sujeto es «la tierra», y el verbo sigue su género.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Génesis 1:1 con el verbo «creó»: {בְּרֵאשִׁית} ___ {אֱלֹהִים}'), answer: 'בָּרָא', hint: T('Tiene tres letras y termina en alef.'), explanation: T('Es la forma de «él» en el qatal, en singular, aunque {אֱלֹהִים} tenga final de plural.') },
    { kind: 'choose', prompt: T('¿Para qué sirve {אֵת} en Génesis 1:1?'), options: [T('marca el objeto directo definido'), T('quiere decir «y»'), T('marca el sujeto')], answer: 0, explanation: T('Va ante {הַשָּׁמַיִם} y {הָאָרֶץ}, las cosas creadas.') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'יְהִי אוֹר', b: T('haya luz') }, { a: 'וַיְהִי־אוֹר', b: T('y hubo luz') }, { a: 'וַיֹּאמֶר אֱלֹהִים', b: T('y dijo Dios') }, { a: 'עַל־פְּנֵי הַמָּיִם', b: T('sobre la faz de las aguas') }], answer: [0, 1, 2, 3], explanation: T('{יְהִי} manda; {וַיְהִי}, con el {וַ} de la narración, cuenta lo que ocurrió.') },
  ],
};
