import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('El plural que cambia por dentro'),
  subtitle: T('كِتَاب، كُتُب؛ رَجُل، رِجَال'),
  section: T('El nombre y la frase'),
  bibleRef: ['JHN.14.2', 'PSA.23.6', 'MAT.10.1', 'JHN.10.27'],
  body: C(`En inglés, «foot» hace «feet»: la palabra cambia por dentro. En árabe, muchos nombres hacen eso: {كِتَاب} (kitāb), {كُتُب} (kutub) «libros»; {رَجُل} (rajul), {رِجَال} (rijāl) «hombres». Las consonantes de la raíz quedan; las vocales cambian. Es el plural roto.

## Los moldes

No hay regla que diga de antemano qué plural tiene cada nombre. Pero los moldes se repiten, y con el tiempo el oído los reconoce: {قَلْب} (qalb), {قُلُوب} (qulūb) «corazones»; {وَلَد} (walad), {أَوْلَاد} (awlād) «hijos»; {مَنْزِل} (manzil), {مَنَازِل} (manāzil) «moradas»; {تِلْمِيذ} (tilmīdh), {تَلَامِيذ} (talāmīdh) «discípulos». Aprende cada nombre con su plural.

## Las cosas en plural cuentan como «ella»

El plural de cosas y de animales suele pedir concordancia en femenino singular: {كُتُبٌ جَدِيدَةٌ} (kutubun jadīdatun) «libros nuevos», {هذِهِ الْكُتُبُ} (hādhihi l-kutubu) «estos libros». En Juan 10:27 también las ovejas: {خِرَافِي تَسْمَعُ} (khirāfī tasmaʿu) «mis ovejas oyen», con el verbo de «ella».

El plural de personas pide plural: {رِجَالٌ صَالِحُونَ} (rijālun ṣāliḥūna) «hombres buenos».

## Los casos

Muchos de estos plurales llevan las tres vocales comunes. Los de molde largo, como {مَنَازِلُ} (manāzilu), no llevan n.`),
  vocab: [
    V('رِجَال', 'رجل', '(rijāl) hombres'),
    V('قُلُوب', 'قلب', '(qulūb) corazones'),
    V('أَوْلَاد', 'ولد', '(awlād) hijos'),
    V('تَلَامِيذ', 'تلميذ', '(talāmīdh) discípulos'),
    V('مَنَازِل', 'منزل', '(manāzil) moradas'),
    V('أَيَّام', 'يوم', '(ayyām) días'),
    V('مِيَاه', 'ماء', '(miyāh) aguas'),
    V('خِرَاف', 'خروف', '(khirāf) ovejas'),
    V('كَثِير', 'كثير', '(kathīr) mucho, numeroso'),
    V('جَدِيد', 'جديد', '(jadīd) nuevo'),
  ],
  rules: [
    { n: '1', text: T('En el plural roto las consonantes quedan y las vocales cambian.') },
    { n: '2', text: T('Plural de cosas o animales: concordancia común en femenino singular.') },
    { n: '3', text: T('Plural de personas: adjetivo en plural.') },
  ],
  notes: [
    { label: T('El alif que se mete'), text: T('Muchos plurales tienen una ā antes de la última parte de la palabra: {رِجَال}, {مَنَازِل}, {أَوْلَاد}. Cuando veas una palabra desconocida así, quita la ā y busca la raíz: suele llevar al singular.') },
  ],
  examples: [
    { text: 'فِي بَيْتِ أَبِي مَنَازِلُ كَثِيرَةٌ', translit: 'fī bayti abī manāzilu kathīratun', gloss: T('En la casa de mi Padre hay muchas moradas.') },
    { text: 'كُلَّ أَيَّامِ حَيَاتِي', translit: 'kulla ayyāmi ḥayātī', gloss: T('Todos los días de mi vida.') },
    { text: 'ثُمَّ دَعَا تَلَامِيذَهُ', translit: 'thumma daʿā talāmīdhahu', gloss: T('Después llamó a sus discípulos.') },
  ],
  tables: [
    { caption: T('Algunos moldes'), head: ['Singular', 'Plural', T('Sentido')], rows: [['كِتَاب (kitāb)', 'كُتُب (kutub)', T('libros')], ['سَبِيل (sabīl)', 'سُبُل (subul)', T('caminos')], ['بَيْت (bayt)', 'بُيُوت (buyūt)', T('casas')], ['قَلْب (qalb)', 'قُلُوب (qulūb)', T('corazones')], ['رَجُل (rajul)', 'رِجَال (rijāl)', T('hombres')], ['وَلَد (walad)', 'أَوْلَاد (awlād)', T('hijos')], ['غُصْن (ghuṣn)', 'أَغْصَان (aghṣān)', T('ramas')], ['مَنْزِل (manzil)', 'مَنَازِل (manāzil)', T('moradas')], ['رَغِيف (raghīf)', 'أَرْغِفَة (arghifa)', T('panes')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {كِتَاب}?'), options: [T('كِتَابَانِ'), T('كِتَابُونَ'), T('كُتُب')], answer: 2, explanation: T('Las vocales cambian a u, u. {كِتَابَانِ} es «dos libros».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el plural de {رَجُل} («hombres»): ___'), answer: 'رجال', hint: T('Las tres consonantes quedan, y entra una ā antes de la última.'), explanation: T('Singular {رَجُل}, plural {رِجَال}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «libros nuevos»?'), options: [T('كُتُبٌ جَدِيدٌ'), T('كُتُبٌ جَدِيدُونَ'), T('كُتُبٌ جَدِيدَةٌ')], answer: 2, explanation: T('Los libros son cosas: el adjetivo va en femenino singular.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'قَلْب', b: 'قُلُوب' }, { a: 'وَلَد', b: 'أَوْلَاد' }, { a: 'مَنْزِل', b: 'مَنَازِل' }, { a: 'يَوْم', b: 'أَيَّام' }], answer: [0, 1, 2, 3], explanation: T('Las consonantes de la raíz ayudan a reconocer el par.') },
  ],
};
