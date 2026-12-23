import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('El adjetivo y la comparación'),
  subtitle: T('كَبِير، أَكْبَر'),
  section: T('El nombre y la frase'),
  bibleRef: ['JHN.10.11', 'JHN.14.28', 'GEN.1.16', '1CO.13.13'],
  body: C(`El adjetivo va después del nombre y lo copia en cuatro cosas: género, número, caso y artículo. {الْبَيْتُ الْكَبِيرُ} (al-baytu l-kabīru) «la casa grande», {بَيْتٌ كَبِيرٌ} (baytun kabīrun) «una casa grande», {الْمَدِينَةُ الْكَبِيرَةُ} (al-madīnatu l-kabīratu) «la ciudad grande».

## El artículo decide

Con artículo en los dos, es una expresión: «la casa grande». Con artículo solo en el nombre, es una frase: {الْبَيْتُ كَبِيرٌ} (al-baytu kabīrun) «la casa es grande».

## Mayor, menor

El comparativo tiene un solo molde: {أَ}, dos consonantes juntas, a, última consonante. De {كَبِير} (kabīr) «grande» viene {أَكْبَر} (akbar) «mayor»; de {عَظِيم} (ʿaẓīm) «grandioso», {أَعْظَم} (aʿẓam). «Que» es {مِنْ} (min): {أَعْظَمُ مِنْ} (aʿẓamu min) «mayor que».

Esta forma no cambia para el femenino ni para el plural, y no lleva n.

## El mayor

Para «el mayor», la misma palabra lleva artículo, {النُّورَ الْأَكْبَرَ} (an-nūra l-akbara) «la luz mayor», o se une a lo que sigue: {أَكْبَرُ مَلِكٍ} (akbaru malikin) «el rey más grande», {أَعْظَمَهُنَّ} (aʿẓamahunna) «el mayor de ellos».

Con artículo existe un femenino propio: {الْعُظْمَى} (al-ʿuẓmā) «la grandiosa, la mayor», como con {الْوَصِيَّةُ} (al-waṣiyyatu) «el mandamiento», femenino en árabe.`),
  vocab: [
    V('كَبِير', 'كبير', '(kabīr) grande'),
    V('صَغِير', 'صغير', '(ṣaghīr) pequeño'),
    V('عَظِيم', 'عظيم', '(ʿaẓīm) grandioso'),
    V('صَالِح', 'صالح', '(ṣāliḥ) bueno'),
    V('رَاعٍ', 'راع', '(rāʿin) pastor'),
    V('أَعْظَم', 'أعظم', '(aʿẓam) mayor'),
    V('حُكْم', 'حكم', '(ḥukm) gobierno'),
    V('رَجَاء', 'رجاء', '(rajāʾ) esperanza'),
    V('إِيمَان', 'إيمان', '(īmān) fe'),
    V('قَدِيم', 'قديم', '(qadīm) antiguo'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo sigue al nombre en género, número, caso y artículo.') },
    { n: '2', text: T('Comparativo: molde {أَكْبَر} + {مِنْ} «que».') },
    { n: '3', text: T('El comparativo no lleva n final y no cambia con {مِنْ}.') },
  ],
  notes: [
    { label: T('Bueno, mejor'), text: T('{خَيْر} (khayr) quiere decir «el bien», y con {مِنْ} quiere decir «mejor que». Es un comparativo que perdió el molde común por ser muy usado.') },
  ],
  examples: [
    { text: 'أَنَا هُوَ الرَّاعِي الصَّالِحُ', translit: 'anā huwa r-rāʿī ṣ-ṣāliḥu', gloss: T('Yo soy el buen pastor.') },
    { text: 'لِأَنَّ أَبِي أَعْظَمُ مِنِّي', translit: 'li-anna abī aʿẓamu minnī', gloss: T('Porque mi Padre es mayor que yo.') },
    { text: 'النُّورَ الْأَكْبَرَ لِحُكْمِ النَّهَارِ', translit: 'an-nūra l-akbara li-ḥukmi n-nahāri', gloss: T('La luz mayor para gobernar el día.') },
    { text: 'وَلكِنَّ أَعْظَمَهُنَّ الْمَحَبَّةُ', translit: 'wa-lākinna aʿẓamahunna l-maḥabbatu', gloss: T('Pero el mayor de ellos es el amor.') },
  ],
  tables: [
    { caption: T('Del adjetivo al comparativo'), head: [T('Adjetivo'), T('Comparativo'), T('Sentido')], rows: [['كَبِير (kabīr)', 'أَكْبَر (akbar)', T('grande, mayor')], ['صَغِير (ṣaghīr)', 'أَصْغَر (aṣghar)', T('pequeño, menor')], ['عَظِيم (ʿaẓīm)', 'أَعْظَم (aʿẓam)', T('grandioso, mayor')], ['كَثِير (kathīr)', 'أَكْثَر (akthar)', T('mucho, más')], ['قَرِيب (qarīb)', 'أَقْرَب (aqrab)', T('cercano, más cercano')], ['حَسَن (ḥasan)', 'أَحْسَن (aḥsan)', T('bueno, mejor')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «la ciudad grande»?'), options: [T('الْمَدِينَةُ الْكَبِيرَةُ'), T('الْمَدِينَةُ كَبِيرَةٌ'), T('الْمَدِينَةُ الْكَبِيرُ')], answer: 0, explanation: T('El adjetivo copia el artículo y el femenino. La segunda opción es la frase «la ciudad es grande».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el comparativo de {كَبِير} («mayor»): ___'), answer: ['أكبر', 'اكبر'], hint: T('Una letra delante de las tres consonantes, sin vocal larga.'), explanation: T('La ī de {كَبِير} cae y entra {أَ} al comienzo: {أَكْبَر}.') },
    { kind: 'choose', prompt: T('Después de un comparativo, ¿qué palabra quiere decir «que»?'), options: [T('مِنْ'), T('إِلَى'), T('مَعَ')], answer: 0, explanation: T('Se dice {أَعْظَمُ مِنِّي} «mayor que yo», con {مِنْ}, que también es «de».') },
    { kind: 'match', prompt: T('Une el adjetivo con su comparativo.'), pairs: [{ a: 'صَغِير', b: 'أَصْغَر' }, { a: 'عَظِيم', b: 'أَعْظَم' }, { a: 'كَثِير', b: 'أَكْثَر' }, { a: 'قَرِيب', b: 'أَقْرَب' }], answer: [0, 1, 2, 3], explanation: T('Las tres consonantes son las mismas en los dos.') },
  ],
};
