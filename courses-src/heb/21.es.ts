import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('El día, la semana y las fiestas'),
  subtitle: T('עֶרֶב, בֹּקֶר, שַׁבָּת, חֹדֶשׁ'),
  section: T('Preposiciones, comparación, preguntas y tiempo'),
  bibleRef: ['GEN.1.5', 'GEN.2.3', 'LEV.23.24', 'ECC.3.1'],
  body: C(`Las palabras del tiempo aparecen en la Biblia desde la primera página.

## El día

{עֶרֶב} (ʿerev) «tarde, anochecer» y {בֹּקֶר} (boqer) «mañana» marcan el día en Génesis 1, en ese orden. {יוֹם} (yom) «día» puede ser el día entero o solo la parte clara, en contraste con {לַיְלָה} (layela) «noche».

## La semana

{שָׁבוּעַ} (shavuaʿ) «semana» viene de la misma raíz que {שֶׁבַע} (shevaʿ) «siete». El séptimo día es {שַׁבָּת} (shabbat), ligado al verbo {שָׁבַת} (shavat) «cesar, parar». Los otros días no tienen nombre propio en la Biblia: se cuentan.

## El mes

{חֹדֶשׁ} (ḥodesh) «mes» es también la luna nueva, y tiene la raíz de {חָדָשׁ} (ḥadash) «nuevo». En general los meses se numeran: {בַּחֹדֶשׁ הַשְּׁבִיעִי} (baḥodesh hashsheviʿi) «en el séptimo mes». Nombres como {נִיסָן} (nisan) aparecen en libros tardíos, como Ester.

## Las fiestas

{מוֹעֵד} (moʿed) es el tiempo señalado, el encuentro fijado. {חַג} (ḥag) es la fiesta de peregrinación: {פֶּסַח} (pesaḥ) «Pascua», {שָׁבֻעוֹת} (shavuʿot) «Semanas», {סֻכּוֹת} (sukkot) «Cabañas».`),
  vocab: [
    V('עֶרֶב', 'עֶרֶב', 'tarde, anochecer'),
    V('בֹּקֶר', 'בֹּקֶר', 'mañana'),
    V('שָׁבוּעַ', 'שָׁבוּעַ', 'semana'),
    V('חֹדֶשׁ', 'חֹדֶשׁ', 'mes, luna nueva'),
    V('מוֹעֵד', 'מוֹעֵד', 'tiempo señalado, fiesta'),
    V('חַג', 'חַג', 'fiesta de peregrinación'),
    V('פֶּסַח', 'פֶּסַח', 'Pascua'),
    V('שָׁבַת', 'שָׁבַת', 'cesar, parar'),
    V('מָחָר', 'מָחָר', 'mañana (el día siguiente)'),
    V('עַתָּה', 'עַתָּה', 'ahora'),
  ],
  rules: [
    { n: '1', text: T('La Biblia numera los días y, en general, también los meses.') },
    { n: '2', text: T('{בְּ} indica el momento: {בַּבֹּקֶר} (babboqer) «por la mañana».') },
    { n: '3', text: T('La misma raíz une palabras: {חָדָשׁ} «nuevo» y {חֹדֶשׁ} «mes»; {שֶׁבַע} «siete» y {שָׁבוּעַ} «semana».') },
  ],
  notes: [
    { label: T('Parar, no solo descansar'), text: T('El verbo de Génesis 2:2-3 es {שָׁבַת}: Dios cesó de su obra. Con ese «cesar» relaciona el texto el séptimo día.') },
  ],
  examples: [
    { text: 'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד', translit: 'vayehi ʿerev vayehi voqer yom eḥad', gloss: T('Y hubo tarde y hubo mañana, un día.') },
    { text: 'וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי', translit: 'vayevarekh elohim et yom hashsheviʿi', gloss: T('Y Dios bendijo el séptimo día.') },
    { text: 'לַכֹּל זְמָן וְעֵת לְכָל־חֵפֶץ', translit: 'lakkol zeman veʿet lekhol ḥefets', gloss: T('Para todo hay una ocasión, y un tiempo para cada propósito.') },
  ],
  tables: [
    { caption: T('De lo más corto a lo más largo'), head: [T('Hebreo'), T('Sentido'), 'Plural'], rows: [['יוֹם', T('día'), 'יָמִים'], ['שָׁבוּעַ', T('semana'), 'שָׁבֻעוֹת'], ['חֹדֶשׁ', T('mes'), 'חֳדָשִׁים'], ['שָׁנָה', T('año'), 'שָׁנִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('En Génesis 1:5, ¿qué va primero?'), options: [T('la tarde'), T('la mañana'), T('el séptimo día')], answer: 0, explanation: T('El versículo dice {וַיְהִי־עֶרֶב} y solo después {וַיְהִי־בֹקֶר}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hebreo el plural de {יוֹם}: ___ «días».'), answer: 'יָמִים', hint: T('La vav del medio desaparece, y se añade el final común del masculino plural.'), explanation: T('{יוֹם} es masculino y tiene plural irregular.') },
    { kind: 'choose', prompt: T('¿Con qué palabra comparte raíz {חֹדֶשׁ} «mes»?'), options: [T('חָדָשׁ'), T('חֹשֶׁךְ'), T('קֹדֶשׁ')], answer: 0, explanation: T('Las tres consonantes son {ח}, {ד} y {שׁ}: el mes empieza con la luna nueva.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'שָׁבוּעַ', b: T('semana') }, { a: 'בֹּקֶר', b: T('la mañana') }, { a: 'עֶרֶב', b: T('la tarde') }, { a: 'מוֹעֵד', b: T('tiempo señalado') }], answer: [0, 1, 2, 3], explanation: T('{מוֹעֵד} se usa también para las fiestas, que tienen fecha fija.') },
  ],
};
