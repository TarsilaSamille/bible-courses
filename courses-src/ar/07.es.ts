import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El pasado: كَتَبَ'),
  subtitle: T('كَتَبَ، كَتَبَتْ، كَتَبْتُ'),
  section: T('El verbo'),
  bibleRef: ['GEN.1.1', 'JHN.19.22', 'MAT.14.20'],
  body: C(`Casi toda palabra árabe nace de una raíz de tres consonantes. De {ك ت ب} vienen {كَتَبَ} (kataba) «escribió», {كِتَاب} (kitāb) «libro», {كَاتِب} (kātib) «escritor» y {مَكْتُوب} (maktūb) «escrito». El diccionario da el verbo en la forma «él, en pasado», porque es la más corta.

## La persona va al final

En pasado, el final dice quién actuó: {كَتَبْتُ} (katabtu) «escribí», {كَتَبْتَ} (katabta) «escribiste» (hombre), {كَتَبْتِ} (katabti) (mujer), {كَتَبَتْ} (katabat) «ella escribió», {كَتَبْنَا} (katabnā) «escribimos», {كَتَبُوا} (katabū) «escribieron». El pronombre no hace falta.

El alif al final de {كَتَبُوا} se escribe y no se lee.

## La vocal del medio

Puede ser a, i o, más raramente, u: {كَتَبَ}, pero {سَمِعَ} (samiʿa) «oyó». Se aprende con el verbo.

## Verbo antes del sujeto

El orden más común en la Biblia es verbo, sujeto, objeto. Con el verbo delante, queda en singular aunque el sujeto sea plural: {سَمِعَ التَّلَامِيذُ} (samiʿa t-talāmīdhu) «los discípulos oyeron». Si el sujeto va antes, el verbo concuerda en número: {التَّلَامِيذُ سَمِعُوا} (at-talāmīdhu samiʿū).

## قَدْ

{قَدْ} (qad) antes del pasado confirma que el hecho ya se cumplió: «ya», o nada en la traducción.`),
  vocab: [
    V('خَلَقَ', 'خلق', '(khalaqa) creó'),
    V('أَكَلَ', 'أكل', '(akala) comió'),
    V('شَبِعَ', 'شبع', '(shabiʿa) se sació'),
    V('سَمِعَ', 'سمع', '(samiʿa) oyó'),
    V('أَخَذَ', 'أخذ', '(akhadha) tomó'),
    V('فَتَحَ', 'فتح', '(fataḥa) abrió'),
    V('عَرَفَ', 'عرف', '(ʿarafa) conoció'),
    V('تِلْمِيذ', 'تلميذ', '(tilmīdh) discípulo'),
    V('جَمِيع', 'جميع', '(jamīʿ) todos'),
    V('قَدْ', 'قد', '(qad) ya (antes del verbo)'),
  ],
  rules: [
    { n: '1', text: T('«Yo» {-tu}, «tú» {-ta} o {-ti}, «ella» {-at}, «nosotros» {-nā}, «ellos» {-ū}.') },
    { n: '2', text: T('Verbo antes del sujeto: singular. Sujeto antes del verbo: concuerdan en número.') },
    { n: '3', text: T('La forma del diccionario es «él», en pasado: {كَتَبَ}.') },
  ],
  notes: [
    { label: T('Un versículo, dos concordancias'), text: T('Mateo 14:20 dice {فَأَكَلَ الْجَمِيعُ وَشَبِعُوا} (fa-akala l-jamīʿu wa-shabiʿū). El primer verbo va antes del sujeto y queda en singular; el segundo va después y pasa al plural.') },
  ],
  examples: [
    { text: 'فِي الْبَدْءِ خَلَقَ اللهُ السَّمَاوَاتِ وَالْأَرْضَ', translit: 'fī l-badʾi khalaqa llāhu s-samāwāti wa-l-arḍa', gloss: T('En el principio creó Dios los cielos y la tierra.') },
    { text: 'مَا كَتَبْتُ قَدْ كَتَبْتُ', translit: 'mā katabtu qad katabtu', gloss: T('Lo que he escrito, he escrito.') },
    { text: 'فَأَكَلَ الْجَمِيعُ وَشَبِعُوا', translit: 'fa-akala l-jamīʿu wa-shabiʿū', gloss: T('Todos comieron y se saciaron.') },
  ],
  tables: [
    { caption: T('كَتَبَ «escribir» en pasado'), head: [T('Persona'), 'Singular', T('Dual'), 'Plural'], rows: [[T('él, ellos'), 'كَتَبَ (kataba)', 'كَتَبَا (katabā)', 'كَتَبُوا (katabū)'], [T('ella, ellas'), 'كَتَبَتْ (katabat)', 'كَتَبَتَا (katabatā)', 'كَتَبْنَ (katabna)'], [T('tú, vosotros'), 'كَتَبْتَ (katabta)', 'كَتَبْتُمَا (katabtumā)', 'كَتَبْتُمْ (katabtum)'], [T('tú, vosotras'), 'كَتَبْتِ (katabti)', 'كَتَبْتُمَا (katabtumā)', 'كَتَبْتُنَّ (katabtunna)'], [T('yo, nosotros'), 'كَتَبْتُ (katabtu)', '–', 'كَتَبْنَا (katabnā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma quiere decir «ella escribió»?'), options: [T('كَتَبْتُ'), T('كَتَبَتْ'), T('كَتَبْتَ')], answer: 1, explanation: T('El final de «ella» es {-at}: la vocal va antes de la t. En {-tu} y {-ta} va después.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «nosotros escribimos» en pasado (verbo {كَتَبَ}): ___'), answer: 'كتبنا', hint: T('El final de «nosotros» es -nā.'), explanation: T('Se quita la a final y se pone el final de «nosotros»: {كَتَبْنَا}.') },
    { kind: 'choose', prompt: T('Verbo delante: ¿cómo se dice «los discípulos oyeron»?'), options: [T('سَمِعُوا التَّلَامِيذُ'), T('سَمِعَ التَّلَامِيذُ'), T('سَمِعْنَا التَّلَامِيذُ')], answer: 1, explanation: T('Antes del sujeto el verbo queda en singular. El plural aparece solo cuando el sujeto va primero.') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'كَتَبُوا', b: T('ellos') }, { a: 'كَتَبْنَا', b: T('nosotros') }, { a: 'كَتَبْتِ', b: T('tú (mujer)') }, { a: 'كَتَبَ', b: T('él') }], answer: [0, 1, 2, 3], explanation: T('El final del verbo ya dice quién actuó.') },
  ],
};
