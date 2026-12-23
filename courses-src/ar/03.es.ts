import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Sonidos nuevos, la hamza y la letra doble'),
  subtitle: T('قَلْب، كَلْب؛ عَلِمَ، عَلَّمَ'),
  section: T('Las letras y los sonidos'),
  bibleRef: ['JHN.4.24', 'JHN.8.32', 'MAT.28.20'],
  body: C(`Algunos sonidos del árabe no existen en español. Oír la diferencia importa, porque separa palabras.

## Cuatro letras pesadas

{ص} (ṣ), {ض} (ḍ), {ط} (ṭ) y {ظ} (ẓ) se dicen con el fondo de la lengua levantado, y la vocal de al lado suena más oscura. Compara {سَيْف} (sayf) «espada» y {صَيْف} (ṣayf) «verano», {تِين} (tīn) «higo» y {طِين} (ṭīn) «barro».

## Sonidos de la garganta

{ح} (ḥ) es una h fuerte, soplada desde el medio de la garganta: {حَقّ} (ḥaqq) «verdad». {ع} (ʿ) sale del mismo lugar, con voz: {عَيْن} (ʿayn) «ojo». {خ} (kh) raspa como la j de «jota» en gran parte de España. {غ} (gh) es el mismo sonido con voz. {ق} (q) es una k dicha muy atrás: {قَلْب} (qalb) «corazón», pero {كَلْب} (kalb) «perro».

## La hamza

La hamza {ء} (ʾ) es un corte breve de la voz. Al comienzo de la palabra se apoya en el alif: {أَنَا} (anā) «yo», {إِلَى} (ilā) «a, hacia». Dentro de la palabra el apoyo varía: {سَأَلَ} (saʾala) «preguntó», {مُؤْمِن} (muʾmin) «creyente», {بِئْر} (biʾr) «pozo», {مَاء} (māʾ) «agua».

## La letra doble

La shadda hace durar el doble la consonante. {عَلِمَ} (ʿalima) es «supo»; {عَلَّمَ} (ʿallama) es «enseñó».`),
  vocab: [
    V('قَلْب', 'قلب', '(qalb) corazón'),
    V('كَلْب', 'كلب', '(kalb) perro'),
    V('سَيْف', 'سيف', '(sayf) espada'),
    V('عَيْن', 'عين', '(ʿayn) ojo'),
    V('حَقّ', 'حق', '(ḥaqq) verdad'),
    V('مَاء', 'ماء', '(māʾ) agua'),
    V('سَأَلَ', 'سأل', '(saʾala) preguntó, pidió'),
    V('عَلِمَ', 'علم', '(ʿalima) supo'),
    V('عَلَّمَ', 'علم', '(ʿallama) enseñó'),
    V('مُؤْمِن', 'مؤمن', '(muʾmin) creyente'),
  ],
  rules: [
    { n: '1', text: T('{ص}, {ض}, {ط} y {ظ} son las pesadas de {س}, {د}, {ت} y {ذ}.') },
    { n: '2', text: T('Al comienzo de la palabra, la hamza va encima del alif con a o u, y debajo con i.') },
    { n: '3', text: T('La shadda vale dos consonantes: la sílaba se cierra en la primera y se abre en la segunda.') },
  ],
  notes: [
    { label: T('El alif con tilde'), text: T('La hamza seguida de ā se escribe {آ}. Así empiezan {آدَم} (ādam) «Adán» y {آمَنَ} (āmana) «creyó».') },
  ],
  examples: [
    { text: 'وَالْحَقُّ يُحَرِّرُكُمْ', translit: 'wa-l-ḥaqqu yuḥarrirukum', gloss: T('Y la verdad os hará libres.') },
    { text: 'وَعَلِّمُوهُمْ', translit: 'wa-ʿallimūhum', gloss: T('Y enseñadles.') },
    { text: 'قَلْبٌ وَكَلْبٌ', translit: 'qalbun wa-kalbun', gloss: T('Un corazón y un perro.') },
  ],
  tables: [
    { caption: T('Ligeras y pesadas'), head: [T('Ligera'), T('Pesada'), T('Ejemplo'), T('Sentido')], rows: [['س (s)', 'ص (ṣ)', 'صَيْف (ṣayf)', T('verano')], ['ت (t)', 'ط (ṭ)', 'طِين (ṭīn)', T('barro')], ['د (d)', 'ض (ḍ)', 'أَرْض (arḍ)', T('tierra')], ['ذ (dh)', 'ظ (ẓ)', 'ظِلّ (ẓill)', T('sombra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {قَلْب} (qalb)?'), options: [T('corazón'), T('perro'), T('espada')], answer: 0, explanation: T('Con {ق} es «corazón»; con {ك}, {كَلْب}, es «perro».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe māʾ («agua») en árabe: ___'), answer: 'ماء', hint: T('Termina en hamza sin apoyo, en la línea.'), explanation: T('Después de la vocal larga ā, la hamza final queda sola: {مَاء}.') },
    { kind: 'choose', prompt: T('¿Qué cambia la shadda en {عَلَّمَ}?'), options: [T('La l dura el doble'), T('La l pierde la vocal'), T('La a se hace larga')], answer: 0, explanation: T('Se lee ʿal-la-ma, con dos l. Sin la shadda y con i, {عَلِمَ}, la palabra es «supo».') },
    { kind: 'match', prompt: T('Une la letra ligera con la pesada.'), pairs: [{ a: 'س', b: 'ص' }, { a: 'ت', b: 'ط' }, { a: 'د', b: 'ض' }, { a: 'ذ', b: 'ظ' }], answer: [0, 1, 2, 3], explanation: T('Cada par se dice casi en el mismo lugar; en las pesadas sube el fondo de la lengua.') },
  ],
};
