import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Tener, estar cerca y otras relaciones'),
  subtitle: T('لِ، بِ، عِنْدَ، بَيْنَ'),
  section: T('Las palabras pequeñas'),
  bibleRef: ['PSA.24.1', 'MAT.14.17', 'JHN.1.14', 'MAT.6.13'],
  body: C(`Algunas palabras de relación tienen una sola letra y se pegan al nombre siguiente. Otras son antiguos nombres de lugar, con final a.

## {لِ}: para, de quién es

{لِ} (li) marca el dueño o el destinatario. Con el artículo, el alif cae: {لِلرَّبِّ} (li-r-rabbi) «del Señor, al Señor». Con pronombre la vocal pasa a a: {لَهُ} (lahu) «suyo, a él», {لَكَ} (laka) «tuyo, a ti»; pero {لِي} (lī) «mío, a mí».

## Decir «tener»

El árabe no usa un verbo «tener» como el nuestro. Dice «a él hay»: {لَهُ ابْنٌ} (lahu bnun) «él tiene un hijo», {لِي كِتَابٌ} (lī kitābun) «tengo un libro». La cosa poseída es el sujeto, con final u. En pasado entra {كَانَ}: {كَانَ لَهُ ابْنٌ} (kāna lahu bnun) «él tenía un hijo».

## {بِ}: con, por medio de

{بِ} (bi) indica el medio o el contacto: {بِاسْمِي} (bi-smī) «en mi nombre», {بِالْحَقِّ} (bi-l-ḥaqqi) «con la verdad».

## Lugar y tiempo

{عِنْدَ} (ʿinda) es «junto a» y también «tener consigo»: {عِنْدَنَا} (ʿindanā) «tenemos aquí». {بَيْنَ} (bayna) es «entre», {قَبْلَ} (qabla) «antes de», {بَعْدَ} (baʿda) «después de», {تَحْتَ} (taḥta) «debajo de», {فَوْقَ} (fawqa) «encima de», {أَمَامَ} (amāma) «delante de». El nombre que va después de ellas va en genitivo.`),
  vocab: [
    V('لِ', 'ل', '(li) para, de'),
    V('بِ', 'ب', '(bi) con, por, en'),
    V('عِنْدَ', 'عند', '(ʿinda) junto a'),
    V('بَيْنَ', 'بين', '(bayna) entre'),
    V('قَبْلَ', 'قبل', '(qabla) antes de'),
    V('بَعْدَ', 'بعد', '(baʿda) después de'),
    V('تَحْتَ', 'تحت', '(taḥta) debajo de'),
    V('فَوْقَ', 'فوق', '(fawqa) encima de'),
    V('أَمَامَ', 'أمام', '(amāma) delante de'),
    V('جَسَد', 'جسد', '(jasad) cuerpo, carne'),
  ],
  rules: [
    { n: '1', text: T('{لِ} + {ال} se escribe {لِلْ}, sin alif.') },
    { n: '2', text: T('«Tener» es {لِ} o {عِنْدَ} + dueño, y la cosa poseída queda en nominativo.') },
    { n: '3', text: T('Ante pronombre, {لِ} pasa a {لَ}, menos en {لِي}.') },
  ],
  notes: [
    { label: T('«Entre» con pronombre'), text: T('{بَيْنَ} se pega al pronombre: {بَيْنَنَا} (baynanā) «entre nosotros», como en Juan 1:14. Con dos pronombres la palabra se repite: {بَيْنِي وَبَيْنَكَ} (baynī wa-baynaka) «entre tú y yo».') },
  ],
  examples: [
    { text: 'لِلرَّبِّ الْأَرْضُ وَمِلْؤُهَا', translit: 'li-r-rabbi l-arḍu wa-milʾuhā', gloss: T('Del Señor es la tierra y su plenitud.') },
    { text: 'لَيْسَ عِنْدَنَا ههُنَا إِلَّا خَمْسَةُ أَرْغِفَةٍ وَسَمَكَتَانِ', translit: 'laysa ʿindanā hāhunā illā khamsatu arghifatin wa-samakatāni', gloss: T('No tenemos aquí más que cinco panes y dos peces.') },
    { text: 'وَالْكَلِمَةُ صَارَ جَسَدًا وَحَلَّ بَيْنَنَا', translit: 'wa-l-kalimatu ṣāra jasadan wa-ḥalla baynanā', gloss: T('Y el Verbo se hizo carne y habitó entre nosotros.') },
    { text: 'لِأَنَّ لَكَ الْمُلْكَ', translit: 'li-anna laka l-mulka', gloss: T('Porque tuyo es el reino.') },
  ],
  tables: [
    { caption: T('«Tener» con {لِ}'), head: [T('Dueño'), T('Tiene un libro')], rows: [[T('yo'), 'لِي كِتَابٌ (lī kitābun)'], [T('tú (hombre)'), 'لَكَ كِتَابٌ (laka kitābun)'], [T('él'), 'لَهُ كِتَابٌ (lahu kitābun)'], [T('ella'), 'لَهَا كِتَابٌ (lahā kitābun)'], [T('nosotros'), 'لَنَا كِتَابٌ (lanā kitābun)'], [T('ellos'), 'لَهُمْ كِتَابٌ (lahum kitābun)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se escribe «al Señor»?'), options: [T('لِلرَّبِّ'), T('لِالرَّبِّ'), T('لِلرَّبُّ')], answer: 0, explanation: T('El alif del artículo desaparece después de {لِ}, y el nombre termina en i.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {لِ} + «él»: «___ ابْنٌ» («él tiene un hijo»)'), answer: 'له', hint: T('Una sola palabra: la preposición con el pronombre pegado.'), explanation: T('Ante pronombre {لِ} lleva a: {لَهُ}. «Un hijo» es el sujeto.') },
    { kind: 'choose', prompt: T('En {لِي كِتَابٌ}, ¿por qué la última palabra termina en un?'), options: [T('Porque «libro» es el sujeto'), T('Porque va después de preposición'), T('Porque «libro» es el objeto')], answer: 0, explanation: T('La frase dice «a mí hay un libro»: el libro es el sujeto, en nominativo.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'قَبْلَ', b: T('antes de') }, { a: 'بَعْدَ', b: T('después de') }, { a: 'تَحْتَ', b: T('debajo de') }, { a: 'فَوْقَ', b: T('encima de') }], answer: [0, 1, 2, 3], explanation: T('Son dos pares de opuestos: uno de tiempo, otro de lugar.') },
  ],
};
