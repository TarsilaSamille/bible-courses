import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El estado constructo: «la casa del rey»'),
  subtitle: T('בֵּית הַמֶּלֶךְ, דְּבַר יְהוָה'),
  section: T('Primeros textos'),
  bibleRef: ['SNG.1.1', 'JER.1.4', 'EXO.3.6'],
  body: C(`Para decir «la casa del rey», el hebreo en general no usa una palabra para «de». Pone los dos nombres uno al lado del otro: {בֵּית הַמֶּלֶךְ} (bet hammelekh). El primero queda en estado constructo, la forma del nombre que se apoya en el siguiente.

## Qué cambia en la forma

Muchas veces la vocal se acorta: {דָּבָר} (davar) «palabra» pasa a {דְּבַר} (devar). El final {־ָה} pasa a {־ַת}: {תּוֹרָה} (tora) «ley», {תּוֹרַת} (torat). El plural {־ִים} pasa a {־ֵי}: {דְּבָרִים} (devarim), {דִּבְרֵי} (divre). Otros, como {מֶלֶךְ} (melekh) y {שֵׁם} (shem) «nombre», no cambian en singular.

## Dónde va el artículo

El artículo va solo en el último nombre y vale para todo el conjunto: {בֵּית הַמֶּלֶךְ} «la casa del rey»; {בֵּית מֶלֶךְ} (bet melekh) «una casa de rey». El nombre propio ya es definido: {דְּבַר יְהוָה} (devar Adonai) «la palabra del Señor».

## Nada en medio

Los dos nombres van juntos. El adjetivo espera al final: {בֵּית הַמֶּלֶךְ הַגָּדוֹל} (bet hammelekh haggadol) puede ser «la casa grande del rey» o «la casa del gran rey». El contexto decide.`),
  vocab: [
    V('בֵּית', 'בַּיִת', 'casa de'),
    V('דְּבַר', 'דָּבָר', 'palabra de'),
    V('שֵׁם', 'שֵׁם', 'nombre'),
    V('שִׁיר', 'שִׁיר', 'canto, cantar'),
    V('אֱלֹהֵי', 'אֱלֹהִים', 'Dios de'),
    V('אֵשֶׁת', 'אִשָּׁה', 'mujer de'),
    V('עֶבֶד', 'עֶבֶד', 'siervo'),
    V('עַם', 'עַם', 'pueblo'),
    V('הֵיכָל', 'הֵיכָל', 'templo, palacio'),
    V('נָבִיא', 'נָבִיא', 'profeta'),
  ],
  rules: [
    { n: '1', text: T('El primer nombre va en constructo; el segundo dice de quién o de qué.') },
    { n: '2', text: T('El artículo queda solo en el último nombre de la secuencia.') },
    { n: '3', text: T('{־ָה} pasa a {־ַת}, e {־ִים} pasa a {־ֵי}.') },
  ],
  notes: [
    { label: T('El superlativo con dos nombres'), text: T('Repetir el nombre en plural da el grado más alto: {שִׁיר הַשִּׁירִים} (shir hashshirim) «el cantar de los cantares» es el cantar por excelencia.') },
  ],
  examples: [
    { text: 'שִׁיר הַשִּׁירִים אֲשֶׁר לִשְׁלֹמֹה', translit: 'shir hashshirim asher lishlomo', gloss: T('El cantar de los cantares, que es de Salomón.') },
    { text: 'וַיְהִי דְבַר־יְהוָה אֵלַי', translit: 'vayehi devar Adonai elay', gloss: T('Y vino a mí la palabra del Señor.') },
    { text: 'אֱלֹהֵי אַבְרָהָם אֱלֹהֵי יִצְחָק', translit: 'elohe avraham elohe yitsḥaq', gloss: T('El Dios de Abraham, el Dios de Isaac.') },
  ],
  tables: [
    { caption: T('Absoluto y constructo'), head: [T('Sentido'), T('Absoluto'), T('Constructo')], rows: [[T('casa'), 'בַּיִת', 'בֵּית'], [T('palabra'), 'דָּבָר', 'דְּבַר'], [T('palabras'), 'דְּבָרִים', 'דִּבְרֵי'], [T('ley'), 'תּוֹרָה', 'תּוֹרַת'], [T('hijo'), 'בֵּן', 'בֶּן'], [T('hijos'), 'בָּנִים', 'בְּנֵי'], [T('mujer'), 'אִשָּׁה', 'אֵשֶׁת'], [T('rey'), 'מֶלֶךְ', 'מֶלֶךְ']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «la casa del rey»?'), options: [T('הַבַּיִת הַמֶּלֶךְ'), T('בֵּית הַמֶּלֶךְ'), T('בֵּית מֶלֶךְ')], answer: 1, explanation: T('El artículo va solo en el último nombre; sin él, sería «una casa de rey».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {תּוֹרָה} en constructo: ___ {יְהוָה} «la ley del Señor».'), answer: 'תּוֹרַת', hint: T('La última letra cambia.'), explanation: T('El final {־ָה} del femenino pasa a {־ַת} en constructo.') },
    { kind: 'choose', prompt: T('En {דִּבְרֵי הַנָּבִיא}, ¿qué está en constructo?'), options: [T('la segunda palabra'), T('la primera palabra'), T('las dos palabras')], answer: 1, explanation: T('«Las palabras del profeta»: {דִּבְרֵי} es el constructo plural de {דָּבָר}, y {הַנָּבִיא} está en absoluto.') },
    { kind: 'match', prompt: T('Une el absoluto con el constructo.'), pairs: [{ a: 'בַּיִת', b: 'בֵּית' }, { a: 'בָּנִים', b: 'בְּנֵי' }, { a: 'אִשָּׁה', b: 'אֵשֶׁת' }, { a: 'דָּבָר', b: 'דְּבַר' }], answer: [0, 1, 2, 3], explanation: T('El constructo suele ser más corto, porque la palabra se apoya en la siguiente.') },
  ],
};
