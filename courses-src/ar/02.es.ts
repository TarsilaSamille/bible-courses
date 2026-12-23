import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Las vocales y los demás signos'),
  subtitle: T('بَ، بُ، بِ، بْ، بّ'),
  section: T('Las letras y los sonidos'),
  bibleRef: ['GEN.1.3', 'PSA.23.1'],
  body: C(`Las letras del árabe son sobre todo consonantes. Las vocales breves son pequeños signos encima o debajo de la letra. La Biblia impresa suele traerlos todos; los periódicos y las novelas casi no los usan.

## Las tres vocales

Un trazo encima es a (fatḥa): {بَ} (ba). Un trazo debajo es i (kasra): {بِ} (bi). Un pequeño caracol encima es u (ḍamma): {بُ} (bu). La vocal se lee después de la letra que la lleva.

El signo cambia la palabra. Con las mismas letras tenemos {كَتَبَ} (kataba) «escribió», {كُتِبَ} (kutiba) «fue escrito» y {كُتُب} (kutub) «libros».

## Vocales largas

Signo más letra da vocal larga: {بَا} (bā), {بِي} (bī), {بُو} (bū). La larga dura cerca del doble. Al final de la palabra, ā a veces se escribe {ى}: {إِلَى} (ilā) «a, hacia».

## Sin vocal y con letra doble

Un pequeño círculo (sukūn) dice que la letra no tiene vocal: {بْ}. Así nacen los diptongos: {بَيْت} (bayt) «casa», {يَوْم} (yawm) «día». El signo {ّ} (shadda) dobla la letra: {رَبّ} (rabb) «señor».

## Final con n

Dos signos iguales al final de la palabra se leen con n: {ـٌ} (un), {ـً} (an), {ـٍ} (in). {كِتَابٌ} (kitābun) es «un libro».`),
  vocab: [
    V('كَتَبَ', 'كتب', '(kataba) escribió'),
    V('كُتُب', 'كتاب', '(kutub) libros'),
    V('إِلَى', 'إلى', '(ilā) a, hacia'),
    V('فِي', 'في', '(fī) en'),
    V('مَنْ', 'من', '(man) quién'),
    V('مِنْ', 'من', '(min) de'),
    V('قَالَ', 'قال', '(qāla) dijo'),
    V('كَانَ', 'كان', '(kāna) era, estaba'),
    V('شَيْء', 'شيء', '(shayʾ) cosa'),
    V('لَيْل', 'ليل', '(layl) noche'),
  ],
  rules: [
    { n: '1', text: T('Trazo encima: a. Trazo debajo: i. Caracol encima: u.') },
    { n: '2', text: T('La vocal larga junta el signo y una letra: {ا}, {و} o {ي}.') },
    { n: '3', text: T('El signo doble al final de la palabra añade n: un, an, in.') },
  ],
  notes: [
    { label: T('Leer sin signos'), text: T('Sin los signos, {من} puede ser {مَنْ} (man) «quién» o {مِنْ} (min) «de». El lector decide por el contexto. Por eso conviene aprender cada palabra ya con sus vocales.') },
  ],
  examples: [
    { text: 'وَقَالَ اللهُ: «لِيَكُنْ نُورٌ»', translit: 'wa-qāla llāhu: li-yakun nūrun', gloss: T('Y dijo Dios: «Haya luz».') },
    { text: 'الرَّبُّ رَاعِيَّ', translit: 'ar-rabbu rāʿiyya', gloss: T('El Señor es mi pastor.') },
    { text: 'كَانَ فِي الْعَالَمِ', translit: 'kāna fī l-ʿālami', gloss: T('Estaba en el mundo.') },
  ],
  tables: [
    { caption: T('Los signos sobre la {ب}'), head: [T('Signo'), T('Nombre'), T('Lectura')], rows: [['بَ', 'fatḥa', 'ba'], ['بِ', 'kasra', 'bi'], ['بُ', 'ḍamma', 'bu'], ['بَا', 'fatḥa + alif', 'bā'], ['بِي', 'kasra + yāʾ', 'bī'], ['بُو', 'ḍamma + wāw', 'bū'], ['بْ', 'sukūn', 'b'], ['بَّ', 'shadda + fatḥa', 'bba'], ['بٌ، بًا، بٍ', 'tanwīn', 'bun, ban, bin']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se lee {كُتُب}?'), options: [T('kataba'), T('kitāb'), T('kutub')], answer: 2, explanation: T('Las dos primeras letras llevan el caracol de la u.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe yawm («día») en árabe: ___'), answer: 'يوم', hint: T('Los signos no son obligatorios; escribe solo las letras.'), explanation: T('El diptongo aw se escribe con la letra wāw sin vocal: {يَوْم}.') },
    { kind: 'choose', prompt: T('¿Qué signo muestra que la letra no tiene vocal?'), options: [T('بُ'), T('بِ'), T('بْ')], answer: 2, explanation: T('El pequeño círculo se llama sukūn, «reposo».') },
    { kind: 'match', prompt: T('Une el árabe con su lectura.'), pairs: [{ a: 'بَ', b: 'ba' }, { a: 'بُو', b: 'bū' }, { a: 'بِ', b: 'bi' }, { a: 'بٌ', b: 'bun' }], answer: [0, 1, 2, 3], explanation: T('El signo da la vocal, la letra que sigue la alarga, y el signo doble añade n.') },
  ],
};
