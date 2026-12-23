import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Verbos esenciales del relato'),
  subtitle: T('كَانَ، قَالَ، جَاءَ، ذَهَبَ'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.10', 'GEN.12.4', 'JHN.20.18'],
  body: C(`Seis verbos llevan buena parte de las historias de la Biblia: {كَانَ} (kāna) «era, estaba», {قَالَ} (qāla) «dijo», {جَاءَ} (jāʾa) «vino», {ذَهَبَ} (dhahaba) «fue», {رَأَى} (raʾā) «vio», {صَارَ} (ṣāra) «llegó a ser».

## Verbos con ā en medio

En {كَانَ}, {قَالَ}, {جَاءَ} y {صَارَ} la letra del medio de la raíz es débil y se volvió ā. Ante un final que empieza por consonante, la vocal larga se acorta y cambia: {كُنْتُ} (kuntu) «yo era», {قُلْتُ} (qultu) «dije», {جِئْتُ} (jiʾtu) «vine». En las otras formas la ā queda: {كَانَتْ} (kānat) «ella era», {قَالُوا} (qālū) «dijeron».

{ذَهَبَ} es regular: {ذَهَبْتُ} (dhahabtu) «fui».

## El pasado de «ser»

En presente la frase no tiene verbo: {هُوَ مَلِكٌ} (huwa malikun) «él es rey». En pasado entra {كَانَ}, y lo que se dice del sujeto termina en {-an}: {كَانَ مَلِكًا} (kāna malikan) «era rey».

## Venir e ir

El destino lleva {إِلَى} (ilā) «a»: {جَاءَ إِلَى الْبَيْتِ} (jāʾa ilā l-bayti) «vino a la casa». {جَاءَ} acerca; {ذَهَبَ} aleja.

## Y entonces

{فَ} (fa) pegado al verbo encadena el relato: «y entonces, pues».`),
  vocab: [
    V('كَانَ', 'كان', '(kāna) era, estaba'),
    V('قَالَ', 'قال', '(qāla) dijo'),
    V('جَاءَ', 'جاء', '(jāʾa) vino'),
    V('ذَهَبَ', 'ذهب', '(dhahaba) fue (ir)'),
    V('رَأَى', 'رأى', '(raʾā) vio'),
    V('صَارَ', 'صار', '(ṣāra) llegó a ser'),
    V('أَخْبَرَ', 'أخبر', '(akhbara) informó, contó'),
    V('فَ', 'ف', '(fa) y entonces'),
    V('كَمَا', 'كما', '(kamā) como'),
    V('رَجُل', 'رجل', '(rajul) hombre'),
  ],
  rules: [
    { n: '1', text: T('Ante {-tu}, {-ta}, {-ti}, {-nā}, la ā se acorta: {كُنْتُ}, {قُلْتُ}, {جِئْتُ}.') },
    { n: '2', text: T('«Ser» en presente: sin verbo. En pasado: {كَانَ}.') },
    { n: '3', text: T('«Venir a» e «ir a» llevan {إِلَى}.') },
  ],
  notes: [
    { label: T('El color de la vocal corta'), text: T('En {كَانَ} y {قَالَ} la raíz tiene {و}, y la vocal corta es u: {قُلْتُ}. En {جَاءَ} y {صَارَ} la raíz tiene {ي}, y la vocal corta es i: {جِئْتُ}.') },
  ],
  examples: [
    { text: 'كَانَ فِي الْعَالَمِ', translit: 'kāna fī l-ʿālami', gloss: T('Estaba en el mundo.') },
    { text: 'فَذَهَبَ أَبْرَامُ كَمَا قَالَ لَهُ الرَّبُّ', translit: 'fa-dhahaba abrāmu kamā qāla lahu r-rabbu', gloss: T('Y Abram fue, como el Señor le había dicho.') },
    { text: 'فَجَاءَتْ مَرْيَمُ الْمَجْدَلِيَّةُ وَأَخْبَرَتِ التَّلَامِيذَ', translit: 'fa-jāʾat maryamu l-majdaliyyatu wa-akhbarati t-talāmīdha', gloss: T('Y María Magdalena vino y contó a los discípulos.') },
  ],
  tables: [
    { caption: T('El pasado de los cuatro verbos'), head: [T('Persona'), 'كَانَ', 'قَالَ', 'جَاءَ', 'ذَهَبَ'], rows: [[T('él'), 'كَانَ (kāna)', 'قَالَ (qāla)', 'جَاءَ (jāʾa)', 'ذَهَبَ (dhahaba)'], [T('ella'), 'كَانَتْ (kānat)', 'قَالَتْ (qālat)', 'جَاءَتْ (jāʾat)', 'ذَهَبَتْ (dhahabat)'], [T('tú (hombre)'), 'كُنْتَ (kunta)', 'قُلْتَ (qulta)', 'جِئْتَ (jiʾta)', 'ذَهَبْتَ (dhahabta)'], [T('yo'), 'كُنْتُ (kuntu)', 'قُلْتُ (qultu)', 'جِئْتُ (jiʾtu)', 'ذَهَبْتُ (dhahabtu)'], [T('ellos'), 'كَانُوا (kānū)', 'قَالُوا (qālū)', 'جَاءُوا (jāʾū)', 'ذَهَبُوا (dhahabū)'], [T('nosotros'), 'كُنَّا (kunnā)', 'قُلْنَا (qulnā)', 'جِئْنَا (jiʾnā)', 'ذَهَبْنَا (dhahabnā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «yo dije»?'), options: [T('قَالْتُ'), T('قَالَتْ'), T('قُلْتُ')], answer: 2, explanation: T('Ante {-tu} la ā se acorta y pasa a u. {قَالَتْ} es «ella dijo».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «ella vino» con el verbo {جَاءَ}: ___'), answer: 'جاءت', hint: T('El final de «ella» empieza por vocal: la ā no cambia.'), explanation: T('Con el final {-at} la ā larga queda: {جَاءَتْ}.') },
    { kind: 'choose', prompt: T('¿Qué frase dice «él estaba en el mundo»?'), options: [T('هُوَ فِي الْعَالَمِ'), T('كُنْتُ فِي الْعَالَمِ'), T('كَانَ فِي الْعَالَمِ')], answer: 2, explanation: T('{هُوَ فِي الْعَالَمِ} es presente, «él está»; {كُنْتُ} es «yo estaba».') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'ذَهَبْتُ', b: T('fui') }, { a: 'جَاءُوا', b: T('vinieron') }, { a: 'كُنَّا', b: T('éramos') }, { a: 'قَالَتْ', b: T('ella dijo') }], answer: [0, 1, 2, 3], explanation: T('En {كُنَّا} la n de la raíz y la n del final se juntan en una shadda.') },
  ],
};
