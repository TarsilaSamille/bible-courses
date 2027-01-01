import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Preguntas y oraciones con «que»'),
  subtitle: T('מִי, מָה, אֲשֶׁר'),
  section: T('Preposiciones, comparación, preguntas y tiempo'),
  bibleRef: ['GEN.4.9', 'GEN.24.58', 'ISA.6.8', 'PSA.22.2', 'EXO.3.5'],
  body: C(`El hebreo bíblico no tiene signos de interrogación. Quien lee reconoce la pregunta por las palabras.

## Pregunta de sí o no

Se pone {הֲ} (ha) pegada a la primera palabra: {הֲשֹׁמֵר אָחִי אָנֹכִי} (hashomer aḥi anokhi) «¿soy yo guardián de mi hermano?». No la confundas con el artículo: este suele llevar {הַ} o {הָ}. {הֲלֹא} (halo) «¿no es que...?» espera un «sí».

## Las palabras de pregunta

{מִי} (mi) «quién», {מָה} (ma) «qué», {אֵי} (e) y {אַיֵּה} (ayye) «dónde», {לָמָּה} (lamma) y {מַדּוּעַ} (madduaʿ) «por qué», {מָתַי} (matay) «cuándo», {אֵיךְ} (ekh) «cómo». La vocal de {מָה} varía: {מַה־טּוֹב} (mattov) «¿qué es bueno?».

## El «que» de las relativas

{אֲשֶׁר} (asher) une una oración a un nombre: {הָאָרֶץ אֲשֶׁר אַרְאֶךָּ} (haarets asher arekka) «la tierra que te mostraré». No cambia con el género ni con el número.

## Con preposición

Cuando hay un nombre antes de {אֲשֶׁר}, la preposición suele quedar después, con sufijo. Sin ese nombre, puede pegarse a {אֲשֶׁר}: {בַּאֲשֶׁר} (baasher) «donde». {הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו} (hammaqom asher atta ʿomed ʿalav), literalmente «el lugar que tú estás sobre él», es «el lugar donde estás».`),
  vocab: [
    V('מִי', 'מִי', 'quién'),
    V('מָה', 'מָה', 'qué'),
    V('אַיֵּה', 'אַיֵּה', 'dónde'),
    V('לָמָּה', 'לָמָּה', 'por qué, para qué'),
    V('מַדּוּעַ', 'מַדּוּעַ', 'por qué'),
    V('מָתַי', 'מָתַי', 'cuándo'),
    V('אֵיךְ', 'אֵיךְ', 'cómo'),
    V('אֲשֶׁר', 'אֲשֶׁר', 'que, el cual'),
    V('אֱנוֹשׁ', 'אֱנוֹשׁ', 'ser humano, mortal'),
  ],
  rules: [
    { n: '1', text: T('{הֲ} en la primera palabra hace la pregunta de sí o no.') },
    { n: '2', text: T('{מִי} pregunta por personas, {מָה} por cosas.') },
    { n: '3', text: T('{אֲשֶׁר} es el mismo para masculino, femenino, singular y plural.') },
  ],
  notes: [
    { label: T('Responder «sí»'), text: T('Para decir «sí», es común repetir la palabra principal de la pregunta. En Génesis 24:58 preguntan a Rebeca {הֲתֵלְכִי} (hatelekhi) «¿irás?», y ella responde {אֵלֵךְ} (elekh) «iré».') },
  ],
  examples: [
    { text: 'אֵי הֶבֶל אָחִיךָ', translit: 'e hevel aḥikha', gloss: T('¿Dónde está Abel, tu hermano?') },
    { text: 'אֶת־מִי אֶשְׁלַח וּמִי יֵלֶךְ־לָנוּ', translit: 'et mi eshlaḥ umi yelekh lanu', gloss: T('¿A quién enviaré, y quién irá por nosotros?') },
    { text: 'אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי', translit: 'eli eli lama ʿazavtani', gloss: T('Dios mío, Dios mío, ¿por qué me has abandonado?') },
    { text: 'הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו', translit: 'hammaqom asher atta ʿomed ʿalav', gloss: T('El lugar donde estás.') },
  ],
  tables: [
    { caption: T('Palabras de pregunta'), head: [T('Hebreo'), T('Pregunta por')], rows: [['מִי', T('persona')], ['מָה', T('cosa')], ['אַיֵּה, אֵי', T('lugar')], ['מָתַי', T('tiempo')], ['לָמָּה, מַדּוּעַ', T('motivo')], ['אֵיךְ', T('modo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estas frases es una pregunta?'), options: [T('אָנֹכִי שֹׁמֵר'), T('הָאִישׁ הַשֹּׁמֵר'), T('הֲשֹׁמֵר אָחִי אָנֹכִי')], answer: 2, explanation: T('La {הֲ} pegada a la primera palabra abre una pregunta de sí o no.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «quién»: {אֶת־}___ {אֶשְׁלַח} «¿a quién enviaré?».'), answer: 'מִי', hint: T('Dos letras; pregunta por una persona.'), explanation: T('{מִי} no cambia; es {אֶת־} lo que muestra que es el objeto.') },
    { kind: 'choose', prompt: T('En {הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו}, ¿a qué se refiere el sufijo de {עָלָיו}?'), options: [T('{אַתָּה} «tú»'), T('a Dios'), T('{הַמָּקוֹם} «el lugar»')], answer: 2, explanation: T('«Sobre él» retoma el lugar: así dice el hebreo «donde» o «sobre el cual».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'מָה', b: T('qué') }, { a: 'אַיֵּה', b: T('dónde') }, { a: 'מָתַי', b: T('cuándo') }, { a: 'לָמָּה', b: T('por qué') }], answer: [0, 1, 2, 3], explanation: T('{לָמָּה} une {לְ} y {מָה}: «¿para qué?».') },
  ],
};
