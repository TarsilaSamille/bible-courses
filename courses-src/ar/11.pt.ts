import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('As preposições principais'),
  subtitle: T('مِنْ، إِلَى، فِي، عَلَى، عَنْ، مَعَ'),
  section: T('As palavras pequenas'),
  bibleRef: ['MAT.28.20', 'PSA.23.3', 'JHN.10.11', 'JHN.8.23'],
  body: C(`A preposição vem antes do nome e o leva para o genitivo, com final i: {عَلَى الْأَرْضِ} (ʿalā l-arḍi) «sobre a terra».

## O sentido de cada uma

{مِنْ} (min) é «de», ponto de partida. {إِلَى} (ilā) é «para, até», direção. {فِي} (fī) é «em, dentro de». {عَلَى} (ʿalā) é «sobre, em cima de», e às vezes «contra». {عَنْ} (ʿan) é «de» no sentido de afastar-se, e também «a respeito de». {مَعَ} (maʿa) é «com», em companhia. {حَتَّى} (ḥattā) é «até», limite.

## Encontro com o artigo

{مِنْ} termina em consoante. Antes do artigo ganha um a de apoio: {مِنَ الْبَيْتِ} (mina l-bayti) «da casa».

## Com pronome

Os pronomes se colam à preposição: {فِيهِ} (fīhi) «nele», {مَعِي} (maʿī) «comigo». Em {إِلَى} e {عَلَى} o final vira {-ay}: {إِلَيْهِ} (ilayhi) «a ele», {عَلَيْكَ} (ʿalayka) «sobre ti». Com «mim», {مِنْ} e {عَنْ} dobram o n: {مِنِّي} (minnī) «de mim», {عَنِّي} (ʿannī) «a meu respeito».

Como nos nomes, {-hu} soa {-hi} depois de i ou de {-ay}.`),
  vocab: [
    V('مِنْ', 'من', '(min) de (origem)'),
    V('إِلَى', 'إلى', '(ilā) para, até'),
    V('فِي', 'في', '(fī) em'),
    V('عَلَى', 'على', '(ʿalā) sobre; contra'),
    V('عَنْ', 'عن', '(ʿan) de; a respeito de'),
    V('مَعَ', 'مع', '(maʿa) com'),
    V('حَتَّى', 'حتى', '(ḥattā) até'),
    V('خَرُوف', 'خروف', '(kharūf) ovelha, cordeiro'),
    V('بَذَلَ', 'بذل', '(badhala) deu, entregou'),
    V('بِرّ', 'بر', '(birr) justiça'),
  ],
  rules: [
    { n: '1', text: T('Depois de preposição o nome termina em i (ou in, sem artigo).') },
    { n: '2', text: T('{مِنْ} + artigo: {مِنَ}. {عَنْ} + artigo: {عَنِ}.') },
    { n: '3', text: T('Com pronome, {إِلَى} e {عَلَى} passam a ter {-ay}.') },
  ],
  notes: [
    { label: T('«A mim» com dois y'), text: T('O {-ay} de {إِلَى} mais o {-ī} de «mim» dá {-ayya}, com shadda: {إِلَيَّ} (ilayya) «a mim», {عَلَيَّ} (ʿalayya) «sobre mim».') },
  ],
  examples: [
    { text: 'أَنَا مَعَكُمْ كُلَّ الْأَيَّامِ', translit: 'anā maʿakum kulla l-ayyāmi', gloss: T('Eu estou convosco todos os dias.') },
    { text: 'يَهْدِينِي إِلَى سُبُلِ الْبِرِّ', translit: 'yahdīnī ilā subuli l-birri', gloss: T('Ele me guia para caminhos de justiça.') },
    { text: 'وَالرَّاعِي الصَّالِحُ يَبْذِلُ نَفْسَهُ عَنِ الْخِرَافِ', translit: 'wa-r-rāʿī ṣ-ṣāliḥu yabdhilu nafsahu ʿani l-khirāfi', gloss: T('E o bom pastor dá a vida pelas ovelhas.') },
    { text: 'أَنْتُمْ مِنْ هذَا الْعَالَمِ', translit: 'antum min hādhā l-ʿālami', gloss: T('Vós sois deste mundo.') },
  ],
  tables: [
    { caption: T('Preposição com pronome'), head: [T('Preposição'), T('mim'), T('ti'), T('ele'), T('ela')], rows: [['مِنْ (min)', 'مِنِّي (minnī)', 'مِنْكَ (minka)', 'مِنْهُ (minhu)', 'مِنْهَا (minhā)'], ['إِلَى (ilā)', 'إِلَيَّ (ilayya)', 'إِلَيْكَ (ilayka)', 'إِلَيْهِ (ilayhi)', 'إِلَيْهَا (ilayhā)'], ['عَلَى (ʿalā)', 'عَلَيَّ (ʿalayya)', 'عَلَيْكَ (ʿalayka)', 'عَلَيْهِ (ʿalayhi)', 'عَلَيْهَا (ʿalayhā)'], ['فِي (fī)', 'فِيَّ (fiyya)', 'فِيكَ (fīka)', 'فِيهِ (fīhi)', 'فِيهَا (fīhā)'], ['مَعَ (maʿa)', 'مَعِي (maʿī)', 'مَعَكَ (maʿaka)', 'مَعَهُ (maʿahu)', 'مَعَهَا (maʿahā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «sobre a terra»?'), options: [T('إِلَى الْأَرْضِ'), T('مِنَ الْأَرْضِ'), T('عَلَى الْأَرْضِ')], answer: 2, explanation: T('{عَلَى} é «sobre». {إِلَى} é «para», e {مِنْ} é «de».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «comigo», a partir de {مَعَ}: ___'), answer: 'معي', hint: T('Cole o pronome de «eu» no fim.'), explanation: T('O a final cede lugar ao {-ī}: {مَعِي}.') },
    { kind: 'choose', prompt: T('Como se diz «a ele, até ele»?'), options: [T('إِلَى هُوَ'), T('إِلَيْهَا'), T('إِلَيْهِ')], answer: 2, explanation: T('O pronome vai colado, e {إِلَى} passa a {-ay}. {إِلَيْهَا} é «a ela».') },
    { kind: 'match', prompt: T('Ligue a preposição ao sentido.'), pairs: [{ a: 'مِنْ', b: T('de, origem') }, { a: 'مَعَ', b: T('com') }, { a: 'فِي', b: T('em, dentro') }, { a: 'حَتَّى', b: T('até') }], answer: [0, 1, 2, 3], explanation: T('Todas pedem o genitivo no nome que vem depois.') },
  ],
};
