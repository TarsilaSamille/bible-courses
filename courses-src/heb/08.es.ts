import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Los sufijos: «mi», «tu», «nuestro»'),
  subtitle: T('סוּסִי, סוּסֵנוּ, אָבִינוּ'),
  section: T('Primeros textos'),
  bibleRef: ['PSA.27.1', 'PSA.119.105', 'RUT.1.16', 'ISA.9.6'],
  body: C(`«Mi», «tu» y «nuestro» no son palabras aparte: son finales unidos al nombre. Se llaman sufijos pronominales.

## En el nombre singular

{סוּס} (sus) «caballo»: {סוּסִי} (susi) «mi caballo», {סוּסְךָ} (susekha) «tu caballo», dicho a un hombre, {סוּסֵךְ} (susekh), dicho a una mujer, {סוּסוֹ} (suso) «el caballo de él», {סוּסָהּ} (susah) «el caballo de ella», {סוּסֵנוּ} (susenu) «nuestro caballo».

## En el nombre plural

Una {י} aparece antes del sufijo: {סוּסַי} (susay) «mis caballos», {סוּסֶיךָ} (susekha) «tus caballos», {סוּסָיו} (susav) «los caballos de él», {סוּסֵינוּ} (susenu) «nuestros caballos».

## Ya es definido

El nombre con sufijo es definido y no lleva artículo. El adjetivo que lo acompaña sí lo lleva: {סוּסִי הַטּוֹב} (susi hattov) «mi caballo bueno».

## Con preposiciones

Los mismos finales se unen a las preposiciones: {לִי} (li) «a mí», {לְךָ} (lekha) «a ti», {לוֹ} (lo) «a él», {לָנוּ} (lanu) «a nosotros». Con {לְ} se expresa también la posesión, pues el hebreo no tiene un verbo «tener»: {לִי סוּס} (li sus) «tengo un caballo», literalmente «a mí un caballo».`),
  vocab: [
    V('אָב', 'אָב', 'padre'),
    V('אֵם', 'אֵם', 'madre'),
    V('אָח', 'אָח', 'hermano'),
    V('נֵר', 'נֵר', 'lámpara'),
    V('רֶגֶל', 'רֶגֶל', 'pie'),
    V('יֵשַׁע', 'יֵשַׁע', 'salvación'),
    V('קוֹל', 'קוֹל', 'voz, sonido'),
    V('נֶפֶשׁ', 'נֶפֶשׁ', 'vida, alma, persona'),
    V('לְ', 'לְ', 'a, para'),
  ],
  rules: [
    { n: '1', text: T('{־ִי} «mi», {־ְךָ} «tu», {־וֹ} «de él», {־ָהּ} «de ella», {־ֵנוּ} «nuestro».') },
    { n: '2', text: T('Una {י} antes del sufijo suele indicar que las cosas poseídas son varias.') },
    { n: '3', text: T('El nombre con sufijo no recibe artículo.') },
  ],
  notes: [
    { label: T('Padre y hermano'), text: T('{אָב} y {אָח} (aḥ) «hermano» ganan una {י} incluso en singular: {אָבִי} (avi) «mi padre», {אָבִיךָ} (avikha) «tu padre», {אָבִינוּ} (avinu) «nuestro padre», {אָחִיךָ} (aḥikha) «tu hermano».') },
  ],
  examples: [
    { text: 'יְהוָה אוֹרִי וְיִשְׁעִי', translit: 'Adonai ori veyishʿi', gloss: T('El Señor es mi luz y mi salvación.') },
    { text: 'נֵר־לְרַגְלִי דְבָרֶךָ', translit: 'ner leragli devarekha', gloss: T('Lámpara para mi pie es tu palabra.') },
    { text: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי', translit: 'ʿammekh ʿammi velohayikh elohay', gloss: T('Tu pueblo es mi pueblo, y tu Dios es mi Dios.') },
    { text: 'בֵּן נִתַּן־לָנוּ', translit: 'ben nittan lanu', gloss: T('Un hijo nos ha sido dado.') },
  ],
  tables: [
    { caption: T('Los sufijos con un nombre y con una preposición'), head: [T('Persona'), T('Un caballo'), T('Varios'), 'לְ'], rows: [[T('yo'), 'סוּסִי', 'סוּסַי', 'לִי'], [T('tú, masc.'), 'סוּסְךָ', 'סוּסֶיךָ', 'לְךָ'], [T('tú, fem.'), 'סוּסֵךְ', 'סוּסַיִךְ', 'לָךְ'], [T('él'), 'סוּסוֹ', 'סוּסָיו', 'לוֹ'], [T('ella'), 'סוּסָהּ', 'סוּסֶיהָ', 'לָהּ'], [T('nosotros'), 'סוּסֵנוּ', 'סוּסֵינוּ', 'לָנוּ'], [T('vosotros'), 'סוּסְכֶם', 'סוּסֵיכֶם', 'לָכֶם'], [T('ellos'), 'סוּסָם', 'סוּסֵיהֶם', 'לָהֶם']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {סוּסוֹ}?'), options: [T('el caballo de ella'), T('mi caballo'), T('el caballo de él')], answer: 2, explanation: T('{־וֹ} al final es «de él»; «de ella» sería {־ָהּ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «mi voz», a partir de {קוֹל}: ___'), answer: ['קוֹלִי', 'קֹלִי'], hint: T('Solo se añade una letra.'), explanation: T('El sufijo de «mi» es {־ִי}.') },
    { kind: 'choose', prompt: T('¿Cuál de estas formas habla de varios caballos?'), options: [T('סוּסֵנוּ'), T('סוּסָם'), T('סוּסֵינוּ')], answer: 2, explanation: T('La {י} antes de {־נוּ} muestra que son varios: «nuestros caballos».') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'לִי', b: T('a mí') }, { a: 'לָנוּ', b: T('a nosotros') }, { a: 'לוֹ', b: T('a él') }, { a: 'לָהּ', b: T('a ella') }], answer: [0, 1, 2, 3], explanation: T('Son los mismos finales del nombre, ahora unidos a {לְ}.') },
  ],
};
