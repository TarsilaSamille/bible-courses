import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Las 28 letras y cómo se unen'),
  subtitle: T('ا ب ت ث ج ح خ'),
  section: T('Las letras y los sonidos'),
  bibleRef: ['JHN.11.35', 'JHN.4.24', 'JHN.8.12'],
  body: C(`El árabe se escribe de derecha a izquierda. Son 28 letras y no hay mayúsculas. La forma entre paréntesis, en letras latinas, muestra cómo suena cada palabra: {نُور} (nūr) «luz», {بَاب} (bāb) «puerta».

## Cada letra tiene formas

Dentro de la palabra las letras se dan la mano, como en nuestra letra cursiva. Por eso la misma letra cambia un poco al comienzo, en medio y al final. La {ب} (b) sola tiene una cola larga; al comienzo de la palabra queda solo el diente con el punto: {بـ}.

## Los puntos

Muchas letras tienen el mismo cuerpo y se distinguen por los puntos. {ب} (b) tiene un punto debajo, {ت} (t) tiene dos encima, {ث} (th) tiene tres encima. Lo mismo vale para {ج} (j), {ح} (ḥ) y {خ} (kh).

## Seis que sueltan la mano

{ا}, {د}, {ذ}, {ر}, {ز} y {و} se unen a la letra anterior, pero no a la siguiente. Después de ellas la próxima letra vuelve a empezar. En {نُور}, la {ن} toca la {و}, y la {ر} queda separada.

## Tres letras largas

{ا}, {و} y {ي} sirven también para escribir las vocales largas ā, ū e ī. Las vocales breves son signos fuera de la línea, tema de la próxima lección.`),
  vocab: [
    V('نُور', 'نور', '(nūr) luz'),
    V('بَاب', 'باب', '(bāb) puerta'),
    V('بَيْت', 'بيت', '(bayt) casa'),
    V('كِتَاب', 'كتاب', '(kitāb) libro'),
    V('رَبّ', 'رب', '(rabb) señor'),
    V('سَلَام', 'سلام', '(salām) paz'),
    V('يَوْم', 'يوم', '(yawm) día'),
    V('رُوح', 'روح', '(rūḥ) espíritu'),
    V('عَالَم', 'عالم', '(ʿālam) mundo'),
    V('يَسُوع', 'يسوع', '(yasūʿ) Jesús'),
  ],
  rules: [
    { n: '1', text: T('Se lee de derecha a izquierda.') },
    { n: '2', text: T('{ا}, {د}, {ذ}, {ر}, {ز} y {و} no se unen a la letra siguiente.') },
    { n: '3', text: T('Los puntos son parte de la letra: cambiar el punto cambia la letra.') },
  ],
  notes: [
    { label: T('Dos letras en una pieza'), text: T('{ل} (l) seguida de {ا} (ā) se escribe en una pieza especial: {لا} (lā), la palabra «no». También se ve dentro de {سَلَام} (salām) «paz».') },
  ],
  examples: [
    { text: 'بَكَى يَسُوعُ.', translit: 'bakā yasūʿu.', gloss: T('Jesús lloró.') },
    { text: 'اللهُ رُوحٌ', translit: 'Allāhu rūḥun', gloss: T('Dios es espíritu.') },
    { text: 'أَنَا هُوَ نُورُ الْعَالَمِ', translit: 'anā huwa nūru l-ʿālami', gloss: T('Yo soy la luz del mundo.') },
  ],
  tables: [
    { caption: T('Las letras en orden alfabético'), head: [T('Letra'), T('Sonido'), T('Nombre'), T('Comienzo'), T('Medio'), T('Final')], rows: [['ا', 'ā', 'alif', 'ا', 'ـا', 'ـا'], ['ب', 'b', 'bāʾ', 'بـ', 'ـبـ', 'ـب'], ['ت', 't', 'tāʾ', 'تـ', 'ـتـ', 'ـت'], ['ث', 'th', 'thāʾ', 'ثـ', 'ـثـ', 'ـث'], ['ج', 'j', 'jīm', 'جـ', 'ـجـ', 'ـج'], ['ح', 'ḥ', 'ḥāʾ', 'حـ', 'ـحـ', 'ـح'], ['خ', 'kh', 'khāʾ', 'خـ', 'ـخـ', 'ـخ'], ['د', 'd', 'dāl', 'د', 'ـد', 'ـد'], ['ذ', 'dh', 'dhāl', 'ذ', 'ـذ', 'ـذ'], ['ر', 'r', 'rāʾ', 'ر', 'ـر', 'ـر'], ['ز', 'z', 'zāy', 'ز', 'ـز', 'ـز'], ['س', 's', 'sīn', 'سـ', 'ـسـ', 'ـس'], ['ش', 'sh', 'shīn', 'شـ', 'ـشـ', 'ـش'], ['ص', 'ṣ', 'ṣād', 'صـ', 'ـصـ', 'ـص'], ['ض', 'ḍ', 'ḍād', 'ضـ', 'ـضـ', 'ـض'], ['ط', 'ṭ', 'ṭāʾ', 'طـ', 'ـطـ', 'ـط'], ['ظ', 'ẓ', 'ẓāʾ', 'ظـ', 'ـظـ', 'ـظ'], ['ع', 'ʿ', 'ʿayn', 'عـ', 'ـعـ', 'ـع'], ['غ', 'gh', 'ghayn', 'غـ', 'ـغـ', 'ـغ'], ['ف', 'f', 'fāʾ', 'فـ', 'ـفـ', 'ـف'], ['ق', 'q', 'qāf', 'قـ', 'ـقـ', 'ـق'], ['ك', 'k', 'kāf', 'كـ', 'ـكـ', 'ـك'], ['ل', 'l', 'lām', 'لـ', 'ـلـ', 'ـل'], ['م', 'm', 'mīm', 'مـ', 'ـمـ', 'ـم'], ['ن', 'n', 'nūn', 'نـ', 'ـنـ', 'ـن'], ['ه', 'h', 'hāʾ', 'هـ', 'ـهـ', 'ـه'], ['و', 'w, ū', 'wāw', 'و', 'ـو', 'ـو'], ['ي', 'y, ī', 'yāʾ', 'يـ', 'ـيـ', 'ـي']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estas letras no se une a la siguiente?'), options: [T('ب'), T('د'), T('س')], answer: 1, explanation: T('{د} es una de las seis letras que sueltan la mano: {ا}, {د}, {ذ}, {ر}, {ز}, {و}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «puerta» (bāb) en árabe: ___'), answer: 'باب', hint: T('Tres letras; la vocal larga también se escribe.'), explanation: T('El sonido ā se escribe con alif, y el alif no se une a la letra que sigue.') },
    { kind: 'choose', prompt: T('¿Qué letra tiene tres puntos encima?'), options: [T('ت'), T('ث'), T('ب')], answer: 1, explanation: T('{ث} (th) tiene tres puntos encima; {ت} (t) tiene dos; {ب} (b) tiene uno debajo.') },
    { kind: 'match', prompt: T('Une la letra con su sonido.'), pairs: [{ a: 'ن', b: 'n' }, { a: 'ر', b: 'r' }, { a: 'م', b: 'm' }, { a: 'ك', b: 'k' }], answer: [0, 1, 2, 3], explanation: T('Cada una de estas cuatro letras tiene un solo sonido, y la transcripción usa un solo signo para él.') },
  ],
};
