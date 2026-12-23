import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('«La casa del Señor»: dos nombres juntos'),
  subtitle: T('بَيْتُ الرَّبِّ، كِتَابِي'),
  section: T('El nombre y la frase'),
  bibleRef: ['GEN.1.2', 'JHN.6.35', 'PSA.119.105', 'JHN.17.17'],
  body: C(`Para decir «de», el árabe pone dos nombres uno al lado del otro: {بَيْتُ الرَّبِّ} (baytu r-rabbi) «la casa del Señor». Los gramáticos llaman a esto iḍāfa, «unión».

## Tres reglas

El primer nombre no lleva artículo ni n final. El segundo va en genitivo, con final i. Y es el segundo el que decide si el conjunto es definido: {كِتَابُ مَلِكٍ} (kitābu malikin) «un libro de un rey», pero {مَلِكُ الْأَرْضِ} (maliku l-arḍi) «el rey de la tierra».

El primer nombre cambia de caso según la frase: u, a o i. Nada puede entrar entre los dos, ni siquiera un adjetivo.

La cadena puede crecer: {بَابُ بَيْتِ الْمَلِكِ} (bābu bayti l-maliki) «la puerta de la casa del rey».

## Mi, tu, su

El poseedor puede ser un pronombre pegado al nombre: {كِتَابِي} (kitābī) «mi libro», {كِتَابُكَ} (kitābuka) «tu libro», {كِتَابُهُ} (kitābuhu) «el libro de él». El final {-ī} «mi» absorbe la vocal del caso. Después de i, {-hu} suena {-hi}: {فِي بَيْتِهِ} (fī baytihi) «en su casa».

La letra {ة} pasa a {ت} ante el pronombre: {كَلِمَة} (kalima), {كَلِمَتُهُ} (kalimatuhu) «su palabra».

## Padre y hermano

{أَب} (ab) «padre» y {أَخ} (akh) «hermano» alargan la vocal del caso en esta unión: {أَبُو} (abū), {أَبَا} (abā), {أَبِي} (abī). Por eso el Padrenuestro empieza con {أَبَانَا} (abānā).`),
  vocab: [
    V('رَبّ', 'رب', '(rabb) señor'),
    V('أَخ', 'أخ', '(akh) hermano'),
    V('سِرَاج', 'سراج', '(sirāj) lámpara'),
    V('رِجْل', 'رجل', '(rijl) pie'),
    V('كَلَام', 'كلام', '(kalām) palabras, habla'),
    V('سَبِيل', 'سبيل', '(sabīl) camino'),
    V('اسْم', 'اسم', '(ism) nombre'),
    V('مَلَكُوت', 'ملكوت', '(malakūt) reino'),
    V('مَجْد', 'مجد', '(majd) gloria'),
    V('حَقّ', 'حق', '(ḥaqq) verdad'),
  ],
  rules: [
    { n: '1', text: T('Primer nombre: sin artículo y sin n. Segundo nombre: genitivo.') },
    { n: '2', text: T('El segundo nombre decide si el conjunto es definido.') },
    { n: '3', text: T('Con pronombre, {ة} pasa a {ت}: {كَلِمَة}, {كَلِمَتُهُ}.') },
  ],
  notes: [
    { label: T('Posesivo y artículo no combinan'), text: T('{كِتَابِي} ya es definido, y por eso no recibe {ال}. Funciona como en español: «mi libro», no «el mi libro».') },
  ],
  examples: [
    { text: 'وَرُوحُ اللهِ يَرِفُّ عَلَى وَجْهِ الْمِيَاهِ', translit: 'wa-rūḥu llāhi yariffu ʿalā wajhi l-miyāhi', gloss: T('Y el Espíritu de Dios se movía sobre la faz de las aguas.') },
    { text: 'سِرَاجٌ لِرِجْلِي كَلَامُكَ وَنُورٌ لِسَبِيلِي', translit: 'sirājun li-rijlī kalāmuka wa-nūrun li-sabīlī', gloss: T('Lámpara es a mi pie tu palabra, y luz para mi camino.') },
    { text: 'أَنَا هُوَ خُبْزُ الْحَيَاةِ', translit: 'anā huwa khubzu l-ḥayāti', gloss: T('Yo soy el pan de vida.') },
  ],
  tables: [
    { caption: T('Los pronombres pegados'), head: [T('Dueño'), T('Final'), T('Ejemplo')], rows: [[T('yo'), '{-ī}', 'كِتَابِي (kitābī)'], [T('tú (hombre)'), '{-ka}', 'كِتَابُكَ (kitābuka)'], [T('tú (mujer)'), '{-ki}', 'كِتَابُكِ (kitābuki)'], [T('él'), '{-hu}', 'كِتَابُهُ (kitābuhu)'], [T('ella'), '{-hā}', 'كِتَابُهَا (kitābuhā)'], [T('nosotros'), '{-nā}', 'كِتَابُنَا (kitābunā)'], [T('vosotros'), '{-kum}', 'كِتَابُكُمْ (kitābukum)'], [T('ellos'), '{-hum}', 'كِتَابُهُمْ (kitābuhum)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «el espíritu de Dios»?'), options: [T('الرُّوحُ اللهِ'), T('رُوحُ اللهِ'), T('رُوحٌ اللهُ')], answer: 1, explanation: T('El primer nombre no lleva artículo ni n, y el segundo termina en i.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «mi palabra», a partir de {كَلِمَة}: ___'), answer: 'كلمتي', hint: T('La letra final del femenino cambia ante el pronombre.'), explanation: T('{ة} pasa a {ت} y recibe {-ī}: {كَلِمَتِي}.') },
    { kind: 'choose', prompt: T('¿Por qué {بَيْتُ الرَّبِّ} quiere decir «la casa» y no «una casa»?'), options: [T('El primer nombre termina en u'), T('El segundo nombre es definido'), T('El segundo nombre termina en i')], answer: 1, explanation: T('Decide el segundo nombre: {الرَّبِّ} tiene artículo, y todo el conjunto queda definido.') },
    { kind: 'match', prompt: T('Une el posesivo con el dueño.'), pairs: [{ a: 'كِتَابُنَا', b: T('nosotros') }, { a: 'كِتَابُهُ', b: T('él') }, { a: 'كِتَابُهَا', b: T('ella') }, { a: 'كِتَابُكُمْ', b: T('vosotros') }], answer: [0, 1, 2, 3], explanation: T('El pronombre pegado dice de quién es el libro.') },
  ],
};
