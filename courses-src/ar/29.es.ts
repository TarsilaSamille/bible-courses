import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Los números'),
  subtitle: T('وَاحِد، اِثْنَان، ثَلَاثَة'),
  section: T('El nombre y la frase'),
  bibleRef: ['JHN.6.9', 'MAT.14.17', 'MAT.4.2', 'JHN.2.1', 'GEN.1.5'],
  body: C(`Contar en árabe pide atención al género y a la forma del nombre contado.

## Uno y dos

{وَاحِد} (wāḥid) es adjetivo y va después: {رَجُلٌ وَاحِدٌ} (rajulun wāḥidun), {كَلِمَةٌ وَاحِدَةٌ} (kalimatun wāḥidatun). Para dos basta el dual: {رَجُلَانِ} (rajulāni).

## De tres a diez

El número va antes, y el nombre va en plural, en genitivo. El género se cruza: número con {ة} para nombre masculino, sin {ة} para nombre femenino. {ثَلَاثَةُ رِجَالٍ} (thalāthatu rijālin) «tres hombres», {ثَلَاثُ كَلِمَاتٍ} (thalāthu kalimātin) «tres palabras». Lo que cuenta es el género del singular.

## De once a noventa y nueve

El nombre queda en singular, en {-an}: {أَحَدَ عَشَرَ رَجُلًا} (aḥada ʿashara rajulan) «once hombres», {عِشْرُونَ رَجُلًا} (ʿishrūna rajulan) «veinte hombres». La unidad va antes de la decena: {خَمْسَةٌ وَعِشْرُونَ} (khamsatun wa-ʿishrūna) «veinticinco», palabra por palabra «cinco y veinte». Las decenas terminan en {-ūna}, o {-īna} fuera del nominativo.

## Cien y mil

El nombre queda en singular, en genitivo: {مِائَةُ رَجُلٍ} (miʾatu rajulin), {أَلْفُ رَجُلٍ} (alfu rajulin).

## Primero, segundo, tercero

{أَوَّل} (awwal) «primero», {ثَانٍ} (thānin) «segundo», {ثَالِث} (thālith) «tercero», {رَابِع} (rābiʿ) «cuarto». Son adjetivos y concuerdan con el nombre.`),
  vocab: [
    V('وَاحِد', 'واحد', '(wāḥid) uno'),
    V('اِثْنَانِ', 'اثنان', '(ithnāni) dos'),
    V('ثَلَاثَة', 'ثلاثة', '(thalātha) tres'),
    V('خَمْسَة', 'خمسة', '(khamsa) cinco'),
    V('سَبْعَة', 'سبعة', '(sabʿa) siete'),
    V('عَشَرَة', 'عشرة', '(ʿashara) diez'),
    V('أَرْبَعُونَ', 'أربعون', '(arbaʿūna) cuarenta'),
    V('مِائَة', 'مائة', '(miʾa) cien'),
    V('أَلْف', 'ألف', '(alf) mil'),
    V('رَغِيف', 'رغيف', '(raghīf) pan (pieza)'),
  ],
  rules: [
    { n: '1', text: T('3 a 10: nombre en plural, genitivo, con el género cruzado.') },
    { n: '2', text: T('11 a 99: nombre en singular, en {-an}.') },
    { n: '3', text: T('100 y 1000: nombre en singular, genitivo.') },
  ],
  notes: [
    { label: T('Panes en masculino'), text: T('En Mateo 14:17 leemos {خَمْسَةُ أَرْغِفَةٍ} (khamsatu arghifatin). El singular {رَغِيف} (raghīf) es masculino, y por eso el número lleva {ة}. El plural {أَرْغِفَة} (arghifa) termina en {ة}, pero no es eso lo que decide.') },
  ],
  examples: [
    { text: 'خَمْسَةُ أَرْغِفَةِ شَعِيرٍ وَسَمَكَتَانِ', translit: 'khamsatu arghifati shaʿīrin wa-samakatāni', gloss: T('Cinco panes de cebada y dos peces.') },
    { text: 'صَامَ أَرْبَعِينَ نَهَارًا وَأَرْبَعِينَ لَيْلَةً', translit: 'ṣāma arbaʿīna nahāran wa-arbaʿīna laylatan', gloss: T('Ayunó cuarenta días y cuarenta noches.') },
    { text: 'وَفِي الْيَوْمِ الثَّالِثِ كَانَ عُرْسٌ', translit: 'wa-fī l-yawmi th-thālithi kāna ʿursun', gloss: T('Y al tercer día hubo una boda.') },
    { text: 'وَكَانَ مَسَاءٌ وَكَانَ صَبَاحٌ يَوْمًا وَاحِدًا', translit: 'wa-kāna masāʾun wa-kāna ṣabāḥun yawman wāḥidan', gloss: T('Y hubo tarde y hubo mañana, un día.') },
  ],
  tables: [
    { caption: T('De uno a diez'), head: [T('Número'), T('Con masculino'), T('Con femenino')], rows: [['1', 'رَجُلٌ وَاحِدٌ (rajulun wāḥidun)', 'كَلِمَةٌ وَاحِدَةٌ (kalimatun wāḥidatun)'], ['2', 'رَجُلَانِ (rajulāni)', 'كَلِمَتَانِ (kalimatāni)'], ['3', 'ثَلَاثَةُ رِجَالٍ (thalāthatu rijālin)', 'ثَلَاثُ كَلِمَاتٍ (thalāthu kalimātin)'], ['4', 'أَرْبَعَةُ رِجَالٍ (arbaʿatu rijālin)', 'أَرْبَعُ كَلِمَاتٍ (arbaʿu kalimātin)'], ['5', 'خَمْسَةُ رِجَالٍ (khamsatu rijālin)', 'خَمْسُ كَلِمَاتٍ (khamsu kalimātin)'], ['6', 'سِتَّةُ رِجَالٍ (sittatu rijālin)', 'سِتُّ كَلِمَاتٍ (sittu kalimātin)'], ['7', 'سَبْعَةُ رِجَالٍ (sabʿatu rijālin)', 'سَبْعُ كَلِمَاتٍ (sabʿu kalimātin)'], ['8', 'ثَمَانِيَةُ رِجَالٍ (thamāniyatu rijālin)', 'ثَمَانِي كَلِمَاتٍ (thamānī kalimātin)'], ['9', 'تِسْعَةُ رِجَالٍ (tisʿatu rijālin)', 'تِسْعُ كَلِمَاتٍ (tisʿu kalimātin)'], ['10', 'عَشَرَةُ رِجَالٍ (ʿasharatu rijālin)', 'عَشْرُ كَلِمَاتٍ (ʿashru kalimātin)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «siete palabras»?'), options: [T('سَبْعَةُ كَلِمَاتٍ'), T('سَبْعُ كَلِمَةٍ'), T('سَبْعُ كَلِمَاتٍ')], answer: 2, explanation: T('«Palabra» es femenino: el número queda sin {ة}, y el nombre va en plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «cinco»: «___ رِجَالٍ» («cinco hombres»)'), answer: 'خمسة', hint: T('El género se cruza.'), explanation: T('«Hombre» es masculino, y el número lleva {ة}: {خَمْسَةُ رِجَالٍ}.') },
    { kind: 'choose', prompt: T('En {أَرْبَعِينَ نَهَارًا} «cuarenta días», ¿en qué forma está «día»?'), options: [T('plural, en -in'), T('dual'), T('singular, en -an')], answer: 2, explanation: T('De 11 a 99 el nombre contado queda en singular, en acusativo.') },
    { kind: 'match', prompt: T('Une el número con su sentido.'), pairs: [{ a: 'ثَالِث', b: T('tercero') }, { a: 'ثَلَاثَة', b: T('tres') }, { a: 'مِائَة', b: T('cien') }, { a: 'أَلْف', b: T('mil') }], answer: [0, 1, 2, 3], explanation: T('{ثَالِث} y {ثَلَاثَة} tienen la misma raíz; el molde con ā después de la primera letra da el orden.') },
  ],
};
