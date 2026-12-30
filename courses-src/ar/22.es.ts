import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Verbos derivados: formas V a X'),
  subtitle: T('تَعَلَّمَ، اِجْتَمَعَ، اِسْتَغْفَرَ'),
  section: T('El verbo'),
  bibleRef: ['MAT.11.29', '1CO.13.4', 'MAT.3.16', 'MAT.18.20', 'PHP.4.13'],
  body: C(`Las formas siguientes añaden {ت} (t), {ن} (n) o {ست} (st). En general la acción vuelve a quien actúa.

## V y VI: {تَ} delante de II y III

La forma V es la II con {تَ}: {عَلَّمَ} (ʿallama) «enseñó», {تَعَلَّمَ} (taʿallama) «aprendió», es decir, se enseñó a sí mismo. La VI es la III con {تَ}, muchas veces acción de unos con otros o actitud: {تَفَاخَرَ} (tafākhara) «se jactó».

## VII y VIII: un alif y una letra

La VII pone {انـ} delante y recuerda a nuestro «se»: {فَتَحَ} (fataḥa) «abrió», {اِنْفَتَحَ} (infataḥa) «se abrió».

La VIII pone {ت} después de la primera letra de la raíz: {جَمَعَ} (jamaʿa) «juntó», {اِجْتَمَعَ} (ijtamaʿa) «se reunió»; {اِعْتَرَفَ} (iʿtarafa) «confesó».

## X: {است}

Muchas veces es «pedir» o «buscar tener»: {غَفَرَ} (ghafara) «perdonó», {اِسْتَغْفَرَ} (istaghfara) «pidió perdón». Pero también {اِسْتَطَاعَ} (istaṭāʿa) «pudo, fue capaz» e {اِسْتَيْقَظَ} (istayqaẓa) «despertó».

## El presente

V y VI tienen a en todas las vocales del medio: {يَتَعَلَّمُ} (yataʿallamu). VII, VIII y X tienen i antes de la última letra: {يَجْتَمِعُ} (yajtamiʿu), {يَسْتَغْفِرُ} (yastaghfiru). El alif del comienzo solo ayuda a pronunciar y, en el habla, desaparece después de vocal.

La forma IX es rara y sirve casi solo para colores.`),
  vocab: [
    V('تَعَلَّمَ', 'تعلم', '(taʿallama) aprendió'),
    V('تَفَاخَرَ', 'تفاخر', '(tafākhara) se jactó'),
    V('اِنْفَتَحَ', 'انفتح', '(infataḥa) se abrió'),
    V('جَمَعَ', 'جمع', '(jamaʿa) juntó'),
    V('اِجْتَمَعَ', 'اجتمع', '(ijtamaʿa) se reunió'),
    V('اِعْتَرَفَ', 'اعترف', '(iʿtarafa) confesó'),
    V('غَفَرَ', 'غفر', '(ghafara) perdonó'),
    V('اِسْتَغْفَرَ', 'استغفر', '(istaghfara) pidió perdón'),
    V('اِسْتَطَاعَ', 'استطاع', '(istaṭāʿa) pudo'),
    V('اِسْتَيْقَظَ', 'استيقظ', '(istayqaẓa) despertó'),
  ],
  rules: [
    { n: '1', text: T('V: {تَ} + medio doble. VI: {تَ} + ā.') },
    { n: '2', text: T('VII: {انـ} antes de la raíz. VIII: {ت} después de la primera letra. X: {است} antes de la raíz.') },
    { n: '3', text: T('El alif inicial de VII, VIII y X cae en el habla después de vocal.') },
  ],
  notes: [
    { label: T('Dónde está la raíz'), text: T('En {اِجْتَمَعَ} la {ت} no es de la raíz, que es {ج م ع}. Si un verbo empieza con {ا} y tiene {ت} en tercer lugar, sospecha de la forma VIII; pero, si empieza con {است}, suele ser la X.') },
  ],
  examples: [
    { text: 'وَتَعَلَّمُوا مِنِّي', translit: 'wa-taʿallamū minnī', gloss: T('Y aprended de mí.') },
    { text: 'الْمَحَبَّةُ لَا تَتَفَاخَرُ', translit: 'al-maḥabbatu lā tatafākharu', gloss: T('El amor no se jacta.') },
    { text: 'السَّمَاوَاتُ قَدِ انْفَتَحَتْ لَهُ', translit: 'as-samāwātu qadi nfataḥat lahu', gloss: T('Los cielos se le abrieron.') },
    { text: 'أَسْتَطِيعُ كُلَّ شَيْءٍ فِي الْمَسِيحِ', translit: 'astaṭīʿu kulla shayʾin fī l-masīḥi', gloss: T('Todo lo puedo en Cristo.') },
  ],
  tables: [
    { caption: T('Las formas V a X'), head: [T('Forma'), T('Pasado'), T('Presente'), T('Sentido')], rows: [['V', 'تَعَلَّمَ (taʿallama)', 'يَتَعَلَّمُ (yataʿallamu)', T('aprender')], ['VI', 'تَفَاخَرَ (tafākhara)', 'يَتَفَاخَرُ (yatafākharu)', T('jactarse')], ['VII', 'اِنْفَتَحَ (infataḥa)', 'يَنْفَتِحُ (yanfatiḥu)', T('abrirse')], ['VIII', 'اِجْتَمَعَ (ijtamaʿa)', 'يَجْتَمِعُ (yajtamiʿu)', T('reunirse')], ['X', 'اِسْتَغْفَرَ (istaghfara)', 'يَسْتَغْفِرُ (yastaghfiru)', T('pedir perdón')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{عَلَّمَ} es «enseñó». ¿Qué quiere decir {تَعَلَّمَ}?'), options: [T('hizo enseñar'), T('aprendió'), T('perdonó')], answer: 1, explanation: T('La {تَ} de la forma V hace volver la acción a quien actúa.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe la forma X de {غَفَرَ} («pidió perdón»): ___'), answer: 'استغفر', hint: T('Tres letras entran antes de la raíz.'), explanation: T('Con {است} delante, «perdonar» pasa a «pedir perdón»: {اِسْتَغْفَرَ}.') },
    { kind: 'choose', prompt: T('¿Cuál es la raíz de {اِجْتَمَعَ}?'), options: [T('ج ت م'), T('ج م ع'), T('ا ج ت')], answer: 1, explanation: T('En la forma VIII el alif y la {ت} son añadidos.') },
    { kind: 'match', prompt: T('Une el verbo simple con el derivado.'), pairs: [{ a: 'فَتَحَ', b: 'اِنْفَتَحَ' }, { a: 'جَمَعَ', b: 'اِجْتَمَعَ' }, { a: 'غَفَرَ', b: 'اِسْتَغْفَرَ' }, { a: 'عَلِمَ', b: 'تَعَلَّمَ' }], answer: [0, 1, 2, 3], explanation: T('Las tres consonantes de la raíz son las mismas en cada par.') },
  ],
};
