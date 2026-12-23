import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Las preposiciones principales'),
  subtitle: T('مِنْ، إِلَى، فِي، عَلَى، عَنْ، مَعَ'),
  section: T('Las palabras pequeñas'),
  bibleRef: ['MAT.28.20', 'PSA.23.3', 'JHN.10.11', 'JHN.8.23'],
  body: C(`La preposición va antes del nombre y lo pone en genitivo, con final i: {عَلَى الْأَرْضِ} (ʿalā l-arḍi) «sobre la tierra».

## El sentido de cada una

{مِنْ} (min) es «de, desde», punto de partida. {إِلَى} (ilā) es «a, hacia», dirección. {فِي} (fī) es «en, dentro de». {عَلَى} (ʿalā) es «sobre, encima de», y a veces «contra». {عَنْ} (ʿan) es «de» en el sentido de alejarse, y también «acerca de». {مَعَ} (maʿa) es «con», en compañía. {حَتَّى} (ḥattā) es «hasta», límite.

## Encuentro con el artículo

{مِنْ} termina en consonante. Ante el artículo gana una a de apoyo: {مِنَ الْبَيْتِ} (mina l-bayti) «de la casa».

## Con pronombre

Los pronombres se pegan a la preposición: {فِيهِ} (fīhi) «en él», {مَعِي} (maʿī) «conmigo». En {إِلَى} y {عَلَى} el final pasa a {-ay}: {إِلَيْهِ} (ilayhi) «a él», {عَلَيْكَ} (ʿalayka) «sobre ti». Con «mí», {مِنْ} y {عَنْ} doblan la n: {مِنِّي} (minnī) «de mí», {عَنِّي} (ʿannī) «acerca de mí».

Como en los nombres, {-hu} suena {-hi} después de i o de {-ay}.`),
  vocab: [
    V('مِنْ', 'من', '(min) de, desde'),
    V('إِلَى', 'إلى', '(ilā) a, hacia'),
    V('فِي', 'في', '(fī) en'),
    V('عَلَى', 'على', '(ʿalā) sobre; contra'),
    V('عَنْ', 'عن', '(ʿan) de; acerca de'),
    V('مَعَ', 'مع', '(maʿa) con'),
    V('حَتَّى', 'حتى', '(ḥattā) hasta'),
    V('خَرُوف', 'خروف', '(kharūf) oveja, cordero'),
    V('بَذَلَ', 'بذل', '(badhala) dio, entregó'),
    V('بِرّ', 'بر', '(birr) justicia'),
  ],
  rules: [
    { n: '1', text: T('Después de preposición el nombre termina en i (o in, sin artículo).') },
    { n: '2', text: T('{مِنْ} + artículo: {مِنَ}. {عَنْ} + artículo: {عَنِ}.') },
    { n: '3', text: T('Con pronombre, {إِلَى} y {عَلَى} pasan a tener {-ay}.') },
  ],
  notes: [
    { label: T('«A mí» con dos y'), text: T('El {-ay} de {إِلَى} más el {-ī} de «mí» da {-ayya}, con shadda: {إِلَيَّ} (ilayya) «a mí», {عَلَيَّ} (ʿalayya) «sobre mí».') },
  ],
  examples: [
    { text: 'أَنَا مَعَكُمْ كُلَّ الْأَيَّامِ', translit: 'anā maʿakum kulla l-ayyāmi', gloss: T('Yo estoy con vosotros todos los días.') },
    { text: 'يَهْدِينِي إِلَى سُبُلِ الْبِرِّ', translit: 'yahdīnī ilā subuli l-birri', gloss: T('Me guía a sendas de justicia.') },
    { text: 'وَالرَّاعِي الصَّالِحُ يَبْذِلُ نَفْسَهُ عَنِ الْخِرَافِ', translit: 'wa-r-rāʿī ṣ-ṣāliḥu yabdhilu nafsahu ʿani l-khirāfi', gloss: T('Y el buen pastor da su vida por las ovejas.') },
    { text: 'أَنْتُمْ مِنْ هذَا الْعَالَمِ', translit: 'antum min hādhā l-ʿālami', gloss: T('Vosotros sois de este mundo.') },
  ],
  tables: [
    { caption: T('Preposición con pronombre'), head: [T('Preposición'), T('mí'), T('ti'), T('él'), T('ella')], rows: [['مِنْ (min)', 'مِنِّي (minnī)', 'مِنْكَ (minka)', 'مِنْهُ (minhu)', 'مِنْهَا (minhā)'], ['إِلَى (ilā)', 'إِلَيَّ (ilayya)', 'إِلَيْكَ (ilayka)', 'إِلَيْهِ (ilayhi)', 'إِلَيْهَا (ilayhā)'], ['عَلَى (ʿalā)', 'عَلَيَّ (ʿalayya)', 'عَلَيْكَ (ʿalayka)', 'عَلَيْهِ (ʿalayhi)', 'عَلَيْهَا (ʿalayhā)'], ['فِي (fī)', 'فِيَّ (fiyya)', 'فِيكَ (fīka)', 'فِيهِ (fīhi)', 'فِيهَا (fīhā)'], ['مَعَ (maʿa)', 'مَعِي (maʿī)', 'مَعَكَ (maʿaka)', 'مَعَهُ (maʿahu)', 'مَعَهَا (maʿahā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «sobre la tierra»?'), options: [T('إِلَى الْأَرْضِ'), T('مِنَ الْأَرْضِ'), T('عَلَى الْأَرْضِ')], answer: 2, explanation: T('{عَلَى} es «sobre». {إِلَى} es «hacia», y {مِنْ} es «de».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «conmigo», a partir de {مَعَ}: ___'), answer: 'معي', hint: T('Pega el pronombre de «yo» al final.'), explanation: T('La a final cede el lugar a {-ī}: {مَعِي}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «a él, hacia él»?'), options: [T('إِلَى هُوَ'), T('إِلَيْهَا'), T('إِلَيْهِ')], answer: 2, explanation: T('El pronombre va pegado, y {إِلَى} pasa a {-ay}. {إِلَيْهَا} es «a ella».') },
    { kind: 'match', prompt: T('Une la preposición con su sentido.'), pairs: [{ a: 'مِنْ', b: T('de, origen') }, { a: 'مَعَ', b: T('con') }, { a: 'فِي', b: T('en, dentro') }, { a: 'حَتَّى', b: T('hasta') }], answer: [0, 1, 2, 3], explanation: T('Todas estas piden el genitivo en el nombre que sigue.') },
  ],
};
