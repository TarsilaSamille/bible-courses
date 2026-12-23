import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Lectura: Salmo 1:1-3'),
  subtitle: T('אַשְׁרֵי־הָאִישׁ'),
  section: T('Lecturas y formas compuestas'),
  bibleRef: ['PSA.1.1-3'],
  body: C(`El salmo describe a una persona primero por lo que no hace, después por lo que hace.

## Versículo 1

{אַשְׁרֵי־הָאִישׁ} (ashre haish) «feliz el hombre»: {אַשְׁרֵי} es un nombre en constructo plural, literalmente «felicidades de». Siguen tres qatal negados: {לֹא הָלַךְ} (lo halakh) «no anduvo», {לֹא עָמָד} (lo ʿamad) «no se detuvo», {לֹא יָשָׁב} (lo yashav) «no se sentó». Los tres pasan de andar a detenerse y a sentarse.

## Versículo 2

{בְּתוֹרַת יְהוָה חֶפְצוֹ} (betorat Adonai ḥeftso) «en la ley del Señor está su deleite»: oración sin verbo. Después viene un yiqtol, lo que él hace siempre: {יֶהְגֶּה} (yehge) «medita», o «murmura», en voz baja.

## Versículo 3

{כְּעֵץ שָׁתוּל} (keʿets shatul) «como un árbol plantado»: {שָׁתוּל} es participio pasivo. {פִּרְיוֹ יִתֵּן בְּעִתּוֹ} (piryo yitten beʿitto) «da su fruto a su tiempo» pone el objeto delante. {עָלֵהוּ לֹא־יִבּוֹל} (ʿalehu lo yibbol) «su hoja no se marchita». {יַצְלִיחַ} (yatsliaḥ) «prospera», «hace prosperar», es Hifil.`),
  vocab: [
    V('אַשְׁרֵי', 'אַשְׁרֵי', 'feliz, bienaventurado'),
    V('עֵצָה', 'עֵצָה', 'consejo'),
    V('רָשָׁע', 'רָשָׁע', 'impío, malvado'),
    V('חֵפֶץ', 'חֵפֶץ', 'deleite, deseo'),
    V('הָגָה', 'הָגָה', 'murmurar, meditar'),
    V('עֵץ', 'עֵץ', 'árbol, madera'),
    V('פְּרִי', 'פְּרִי', 'fruto'),
    V('עָלֶה', 'עָלֶה', 'hoja'),
    V('נָבֵל', 'נָבֵל', 'marchitarse'),
    V('הִצְלִיחַ', 'הִצְלִיחַ', 'prosperar, hacer prosperar'),
  ],
  rules: [
    { n: '1', text: T('El qatal puede describir lo que alguien suele o no suele hacer, visto como un todo.') },
    { n: '2', text: T('El objeto puede ir delante del verbo, para destacar: {פִּרְיוֹ יִתֵּן}.') },
    { n: '3', text: T('{כְּ} abre la comparación: {כְּעֵץ} «como un árbol».') },
  ],
  notes: [
    { label: T('Vocales de pausa'), text: T('Al final de una parte del versículo la voz se detiene, y la vocal muchas veces se alarga: {עָמַד} pasa a {עָמָד}, {יָשַׁב} pasa a {יָשָׁב}. El sentido es el mismo.') },
  ],
  examples: [
    { text: 'אַשְׁרֵי־הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים', translit: 'ashre haish asher lo halakh baʿatsat reshaʿim', gloss: T('Feliz el hombre que no anduvo en el consejo de los impíos.') },
    { text: 'וּבְתוֹרָתוֹ יֶהְגֶּה יוֹמָם וָלָיְלָה', translit: 'uvtorato yehge yomam valayela', gloss: T('Y en su ley medita de día y de noche.') },
    { text: 'וְהָיָה כְּעֵץ שָׁתוּל עַל־פַּלְגֵי מָיִם', translit: 'vehaya keʿets shatul ʿal palge mayim', gloss: T('Y será como un árbol plantado junto a corrientes de agua.') },
  ],
  tables: [
    { caption: T('Las formas del salmo'), head: [T('Forma'), T('Qué es'), T('Sentido')], rows: [['הָלַךְ', 'qatal', T('anduvo')], ['יֶהְגֶּה', 'yiqtol', T('medita')], ['שָׁתוּל', T('participio pasivo'), T('plantado')], ['יַצְלִיחַ', 'yiqtol, Hifil', T('prospera')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{שָׁתוּל} «plantado» tiene el mismo molde que:'), options: [T('כֹּתֵב'), T('יִכְתֹּב'), T('כָּתוּב')], answer: 2, explanation: T('«A» y después «u»: participio pasivo del Qal.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «como» pegado a la palabra {עֵץ}: ___ {שָׁתוּל} «como un árbol plantado».'), answer: 'כְּעֵץ', hint: T('Una preposición de una letra más la palabra.'), explanation: T('{כְּ} se pega al nombre; sin artículo, el sheva se queda.') },
    { kind: 'choose', prompt: T('En {פִּרְיוֹ יִתֵּן}, ¿qué es {פִּרְיוֹ}?'), options: [T('el sujeto: quien da'), T('una orden'), T('el objeto: «su fruto»')], answer: 2, explanation: T('Quien da es el árbol; el fruto es lo que da, puesto delante.') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'חֶפְצוֹ', b: T('su deleite') }, { a: 'פִּרְיוֹ', b: T('su fruto') }, { a: 'עָלֵהוּ', b: T('su hoja') }, { a: 'בְּעִתּוֹ', b: T('a su tiempo') }], answer: [0, 1, 2, 3], explanation: T('El final {־וֹ}, y aquí también {־הוּ}, es «de él».') },
  ],
};
