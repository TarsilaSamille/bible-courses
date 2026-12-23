import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('El presente y el futuro'),
  subtitle: T('يَكْتُبُ، سَيَكْتُبُ'),
  section: T('El verbo'),
  bibleRef: ['JHN.10.27', 'PSA.23.6', 'JHN.14.26'],
  body: C(`El pasado marca la persona al final. El presente la marca al comienzo, y a veces también al final: {كَتَبَ} (kataba) «escribió», {يَكْتُبُ} (yaktubu) «él escribe, está escribiendo».

## Las cuatro letras del comienzo

{أَ} «yo», {تَ} «tú, ella», {يَ} «él, ellos», {نَ} «nosotros»: {أَكْتُبُ} (aktubu), {تَكْتُبُ} (taktubu), {يَكْتُبُ}, {نَكْتُبُ} (naktubu). {تَكْتُبُ} sirve para «tú», hombre, y para «ella»; el contexto decide.

Algunas personas llevan también un final: {تَكْتُبِينَ} (taktubīna) «tú escribes» (mujer), {يَكْتُبُونَ} (yaktubūna) «ellos escriben».

## La vocal del medio

Cambia de verbo a verbo y se aprende junto con él: {كَتَبَ}, {يَكْتُبُ}, con u; {سَمِعَ} (samiʿa), {يَسْمَعُ} (yasmaʿu), con a; {عَرَفَ} (ʿarafa), {يَعْرِفُ} (yaʿrifu), con i.

## El futuro

Basta poner {سَ} (sa) pegado delante: {سَيَكْتُبُ} (sa-yaktubu) «él escribirá». La palabra {سَوْفَ} (sawfa) hace lo mismo: {سَوْفَ يَكْتُبُ} (sawfa yaktubu).

## Otros usos

Con {كَانَ} delante, el presente describe un hábito o una escena del pasado: {كَانَ يَكْتُبُ} (kāna yaktubu) «él escribía».

El objeto puede ser un pronombre pegado; «me» es {-nī}: {يَعْرِفُنِي} (yaʿrifunī) «él me conoce».`),
  vocab: [
    V('سَمِعَ', 'سمع', '(samiʿa) oyó'),
    V('عَرَفَ', 'عرف', '(ʿarafa) conoció'),
    V('تَبِعَ', 'تبع', '(tabiʿa) siguió'),
    V('سَكَنَ', 'سكن', '(sakana) habitó'),
    V('أَرْسَلَ', 'أرسل', '(arsala) envió'),
    V('فَعَلَ', 'فعل', '(faʿala) hizo'),
    V('عَمِلَ', 'عمل', '(ʿamila) hizo, trabajó'),
    V('صَوْت', 'صوت', '(ṣawt) voz'),
    V('سَوْفَ', 'سوف', '(sawfa) (marca el futuro)'),
    V('كُلّ', 'كل', '(kull) todo, cada'),
  ],
  rules: [
    { n: '1', text: T('Comienzo del presente: {أَ} yo, {تَ} tú o ella, {يَ} él, {نَ} nosotros.') },
    { n: '2', text: T('Futuro: {سَ} pegado, o {سَوْفَ} separado, antes del presente.') },
    { n: '3', text: T('{كَانَ} + presente: acción que duraba o se repetía en el pasado.') },
  ],
  notes: [
    { label: T('El verbo con ā vuelve a la raíz'), text: T('{قَالَ} (qāla) «dijo» hace {يَقُولُ} (yaqūlu) «dice»: la {و} de la raíz reaparece en el presente. Lo mismo pasa con {كَانَ} (kāna), que hace {يَكُونُ} (yakūnu).') },
  ],
  examples: [
    { text: 'خِرَافِي تَسْمَعُ صَوْتِي، وَأَنَا أَعْرِفُهَا', translit: 'khirāfī tasmaʿu ṣawtī, wa-anā aʿrifuhā', gloss: T('Mis ovejas oyen mi voz, y yo las conozco.') },
    { text: 'وَأَسْكُنُ فِي بَيْتِ الرَّبِّ', translit: 'wa-askunu fī bayti r-rabbi', gloss: T('Y habito en la casa del Señor.') },
    { text: 'سَيُرْسِلُهُ الْآبُ بِاسْمِي', translit: 'sa-yursiluhu l-ābu bi-smī', gloss: T('El Padre lo enviará en mi nombre.') },
  ],
  tables: [
    { caption: T('El presente de {كَتَبَ}'), head: [T('Persona'), 'Singular', 'Dual', 'Plural'], rows: [[T('él, ellos'), 'يَكْتُبُ (yaktubu)', 'يَكْتُبَانِ (yaktubāni)', 'يَكْتُبُونَ (yaktubūna)'], [T('ella, ellas'), 'تَكْتُبُ (taktubu)', 'تَكْتُبَانِ (taktubāni)', 'يَكْتُبْنَ (yaktubna)'], [T('tú, vosotros'), 'تَكْتُبُ (taktubu)', 'تَكْتُبَانِ (taktubāni)', 'تَكْتُبُونَ (taktubūna)'], [T('tú, vosotras'), 'تَكْتُبِينَ (taktubīna)', 'تَكْتُبَانِ (taktubāni)', 'تَكْتُبْنَ (taktubna)'], [T('yo, nosotros'), 'أَكْتُبُ (aktubu)', '–', 'نَكْتُبُ (naktubu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «ellos escriben»?'), options: [T('كَتَبُوا'), T('يَكْتُبُونَ'), T('تَكْتُبِينَ')], answer: 1, explanation: T('El presente de «ellos» tiene {يَ} al comienzo y {-ūna} al final. {كَتَبُوا} es pasado.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «nosotros oímos» en presente (verbo {سَمِعَ}): ___'), answer: 'نسمع', hint: T('La letra de «nosotros» va al comienzo.'), explanation: T('{نَ} marca «nosotros» y la vocal del medio es a: {نَسْمَعُ}.') },
    { kind: 'choose', prompt: T('¿Qué forma es futuro?'), options: [T('يَكْتُبُ'), T('سَيَكْتُبُ'), T('كَانَ يَكْتُبُ')], answer: 1, explanation: T('{سَ} pegado al presente da el futuro. Con {كَانَ} tenemos «él escribía».') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'أَكْتُبُ', b: T('yo') }, { a: 'نَكْتُبُ', b: T('nosotros') }, { a: 'يَكْتُبُ', b: T('él') }, { a: 'تَكْتُبِينَ', b: T('tú (mujer)') }], answer: [0, 1, 2, 3], explanation: T('La primera letra dice la persona; el final {-īna} marca «tú» dicho a una mujer.') },
  ],
};
