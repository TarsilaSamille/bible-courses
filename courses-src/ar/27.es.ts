import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('«Que», «quien» y las preguntas'),
  subtitle: T('الَّذِي، مَنْ، هَلْ، أَيْنَ'),
  section: T('Las palabras pequeñas'),
  bibleRef: ['GEN.3.9', 'JHN.18.38', 'JHN.21.16', 'JHN.20.2', 'PHP.4.13'],
  body: C(`Para unir una descripción a un nombre, el árabe usa una palabra que concuerda con él.

## {الَّذِي} y compañía

{الَّذِي} (alladhī) es «que, el cual» para un masculino, {الَّتِي} (allatī) para un femenino, {الَّذِينَ} (alladhīna) para varios hombres. {الرَّجُلُ الَّذِي جَاءَ} (ar-rajulu lladhī jāʾa) «el hombre que vino».

Cuando acompaña a un nombre, ese nombre es definido. Sola, quiere decir «el que», como en Juan 15:5. Con un nombre indefinido, la frase va directamente: {رَجُلٌ جَاءَ} (rajulun jāʾa) «un hombre que vino».

## El pronombre que vuelve

Si el nombre es el objeto de la frase que sigue, un pronombre suele recordarlo: {الْكِتَابُ الَّذِي كَتَبْتُهُ} (al-kitābu lladhī katabtuhu) «el libro que escribí», palabra por palabra «el libro que lo escribí».

## {مَنْ} y {مَا}

{مَنْ} (man) es «quien, el que»; {مَا} (mā) es «lo que, aquello que». Sirven para unir y para preguntar.

## Preguntar

La pregunta de sí o no empieza con {هَلْ} (hal) o con {أَ} (a) pegado: {هَلْ تُحِبُّنِي؟} (hal tuḥibbunī?), {أَتُحِبُّنِي؟} (a-tuḥibbunī?) «¿me amas?». El orden de las palabras no cambia.

Otras preguntas: {مَاذَا} (mādhā) «¿qué?», {لِمَاذَا} (li-mādhā) «¿por qué?», {أَيْنَ} (ayna) «¿dónde?», {مَتَى} (matā) «¿cuándo?», {كَيْفَ} (kayfa) «¿cómo?». El signo de interrogación va al revés: {؟}.`),
  vocab: [
    V('الَّذِي', 'الذي', '(alladhī) que, el cual'),
    V('الَّتِي', 'التي', '(allatī) que, la cual'),
    V('مَنْ', 'من', '(man) quién'),
    V('مَاذَا', 'ماذا', '(mādhā) ¿qué?'),
    V('هَلْ', 'هل', '(hal) (abre pregunta de sí o no)'),
    V('أَيْنَ', 'أين', '(ayna) ¿dónde?'),
    V('مَتَى', 'متى', '(matā) ¿cuándo?'),
    V('كَيْفَ', 'كيف', '(kayfa) ¿cómo?'),
    V('أَحَبَّ', 'أحب', '(aḥabba) amó'),
    V('قَوَّى', 'قوى', '(qawwā) fortaleció'),
  ],
  rules: [
    { n: '1', text: T('{الَّذِي} acompaña a un nombre definido, no a uno indefinido, y concuerda con él.') },
    { n: '2', text: T('El objeto suele recordarse con un pronombre: {الْكِتَابُ الَّذِي كَتَبْتُهُ}.') },
    { n: '3', text: T('Sí o no: {هَلْ} o {أَ} al comienzo, sin cambiar el orden.') },
  ],
  notes: [
    { label: T('Dos usos de {مَا}'), text: T('Antes de un verbo en pasado, {مَا} puede ser «no» o «lo que». En Juan 19:22, {مَا كَتَبْتُ} (mā katabtu) es «lo que escribí», porque la frase sigue con otro verbo.') },
  ],
  examples: [
    { text: 'أَيْنَ أَنْتَ؟', translit: 'ayna anta?', gloss: T('¿Dónde estás?') },
    { text: 'مَا هُوَ الْحَقُّ؟', translit: 'mā huwa l-ḥaqqu?', gloss: T('¿Qué es la verdad?') },
    { text: 'أَتُحِبُّنِي؟', translit: 'a-tuḥibbunī?', gloss: T('¿Me amas?') },
    { text: 'فِي الْمَسِيحِ الَّذِي يُقَوِّينِي', translit: 'fī l-masīḥi lladhī yuqawwīnī', gloss: T('En Cristo, que me fortalece.') },
  ],
  tables: [
    { caption: T('Las palabras de pregunta'), head: [T('Palabra'), T('Sentido'), T('Ejemplo')], rows: [['مَنْ (man)', T('¿quién?'), 'مَنْ أَنْتَ (man anta)'], ['مَا (mā)', T('¿qué es?'), 'مَا هذَا (mā hādhā)'], ['مَاذَا (mādhā)', T('¿qué?'), 'مَاذَا فَعَلْتَ (mādhā faʿalta)'], ['أَيْنَ (ayna)', T('¿dónde?'), 'أَيْنَ الْبَيْتُ (ayna l-baytu)'], ['مَتَى (matā)', T('¿cuándo?'), 'مَتَى جِئْتَ (matā jiʾta)'], ['كَيْفَ (kayfa)', T('¿cómo?'), 'كَيْفَ عَرَفْتَ (kayfa ʿarafta)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «un hombre que vino»?'), options: [T('رَجُلٌ جَاءَ'), T('رَجُلٌ الَّذِي جَاءَ'), T('الرَّجُلُ الَّذِي جَاءَ')], answer: 0, explanation: T('Después de nombre indefinido no se usa {الَّذِي}. La tercera opción es «el hombre que vino».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «___ أَنْتَ؟» («¿dónde estás?»)'), answer: ['أين', 'اين'], hint: T('Es la pregunta de Dios a Adán.'), explanation: T('{أَيْنَ} pregunta por el lugar; el verbo «estar» no aparece.') },
    { kind: 'choose', prompt: T('En {الْكِتَابُ الَّذِي كَتَبْتُهُ}, ¿a qué se refiere el {-hu} del verbo?'), options: [T('al libro'), T('a quien escribió'), T('a quien lee')], answer: 0, explanation: T('El pronombre recuerda el objeto, «libro», que quedó delante.') },
    { kind: 'match', prompt: T('Une la pregunta con su sentido.'), pairs: [{ a: 'مَنْ', b: T('¿quién?') }, { a: 'مَتَى', b: T('¿cuándo?') }, { a: 'كَيْفَ', b: T('¿cómo?') }, { a: 'لِمَاذَا', b: T('¿por qué?') }], answer: [0, 1, 2, 3], explanation: T('{لِمَاذَا} es {لِ} «para» más {مَاذَا} «qué».') },
  ],
};
