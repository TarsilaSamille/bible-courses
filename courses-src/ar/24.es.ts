import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Quien hace, lo hecho y la acción'),
  subtitle: T('كَاتِب، مَكْتُوب، كِتَابَة'),
  section: T('El verbo'),
  bibleRef: ['MAT.4.4', 'JHN.1.6', 'MAT.9.9', 'LUK.2.11'],
  body: C(`De un verbo el árabe saca tres nombres muy útiles: quien actúa, lo que recibió la acción y la acción misma.

## Quien actúa

En el verbo simple el molde es ā después de la primera letra e i después de la segunda: {كَاتِب} (kātib) «quien escribe, escritor», {خَالِق} (khāliq) «creador», {جَالِس} (jālis) «sentado».

## Lo hecho

El molde es {مَـ} y ū: {مَكْتُوب} (maktūb) «escrito».

## En los verbos derivados

Los dos empiezan con {مُـ}. La vocal antes de la última letra decide: i es quien actúa, a es quien recibe. {مُرْسِل} (mursil) «quien envía», {مُرْسَل} (mursal) «enviado». Así también {مُعَلِّم} (muʿallim) «maestro», {مُخَلِّص} (mukhalliṣ) «salvador» y {مُؤْمِن} (muʾmin) «creyente».

Son nombres y adjetivos: tienen género, número, caso y artículo.

## La acción

El nombre de acción del verbo simple se aprende uno a uno: {كِتَابَة} (kitāba) «escritura», {دُخُول} (dukhūl) «entrada», {مَعْرِفَة} (maʿrifa) «conocimiento». En los derivados el molde es regular: II {تَعْلِيم} (taʿlīm) «enseñanza», IV {إِرْسَال} (irsāl) «envío», VIII {اِجْتِمَاع} (ijtimāʿ) «reunión», X {اِسْتِغْفَار} (istighfār) «petición de perdón».`),
  vocab: [
    V('كَاتِب', 'كاتب', '(kātib) escritor, escriba'),
    V('مَكْتُوب', 'مكتوب', '(maktūb) escrito'),
    V('خَالِق', 'خالق', '(khāliq) creador'),
    V('مُعَلِّم', 'معلم', '(muʿallim) maestro'),
    V('مُخَلِّص', 'مخلص', '(mukhalliṣ) salvador'),
    V('مُرْسَل', 'مرسل', '(mursal) enviado'),
    V('جَالِس', 'جالس', '(jālis) sentado'),
    V('مَعْرِفَة', 'معرفة', '(maʿrifa) conocimiento'),
    V('تَعْلِيم', 'تعليم', '(taʿlīm) enseñanza'),
    V('مَسِيح', 'مسيح', '(masīḥ) Mesías, Cristo'),
  ],
  rules: [
    { n: '1', text: T('Verbo simple: {كَاتِب} quien actúa, {مَكْتُوب} lo hecho.') },
    { n: '2', text: T('Verbos derivados: {مُـ} con i, quien actúa; {مُـ} con a, quien recibe.') },
    { n: '3', text: T('El nombre de acción es regular solo en los verbos derivados.') },
  ],
  notes: [
    { label: T('Una vocal separa dos papeles'), text: T('En Juan 1:6, Juan el Bautista es {مُرْسَلٌ مِنَ اللهِ} (mursalun mina llāhi) «enviado de Dios», con a. Con i, {مُرْسِل} sería «el que envía».') },
  ],
  examples: [
    { text: 'مَكْتُوبٌ: لَيْسَ بِالْخُبْزِ وَحْدَهُ يَحْيَا الْإِنْسَانُ', translit: 'maktūbun: laysa bi-l-khubzi waḥdahu yaḥyā l-insānu', gloss: T('Está escrito: no solo de pan vive el hombre.') },
    { text: 'كَانَ إِنْسَانٌ مُرْسَلٌ مِنَ اللهِ', translit: 'kāna insānun mursalun mina llāhi', gloss: T('Hubo un hombre enviado de Dios.') },
    { text: 'رَأَى إِنْسَانًا جَالِسًا', translit: 'raʾā insānan jālisan', gloss: T('Vio a un hombre sentado.') },
    { text: 'مُخَلِّصٌ هُوَ الْمَسِيحُ الرَّبُّ', translit: 'mukhalliṣun huwa l-masīḥu r-rabbu', gloss: T('Un salvador, que es el Mesías, el Señor.') },
  ],
  tables: [
    { caption: T('Los tres nombres del verbo'), head: [T('Verbo'), T('Quien actúa'), T('Lo hecho'), T('Acción')], rows: [['كَتَبَ (kataba)', 'كَاتِب (kātib)', 'مَكْتُوب (maktūb)', 'كِتَابَة (kitāba)'], ['خَلَقَ (khalaqa)', 'خَالِق (khāliq)', 'مَخْلُوق (makhlūq)', 'خَلْق (khalq)'], ['عَلَّمَ (ʿallama)', 'مُعَلِّم (muʿallim)', 'مُعَلَّم (muʿallam)', 'تَعْلِيم (taʿlīm)'], ['بَارَكَ (bāraka)', 'مُبَارِك (mubārik)', 'مُبَارَك (mubārak)', 'مُبَارَكَة (mubāraka)'], ['أَرْسَلَ (arsala)', 'مُرْسِل (mursil)', 'مُرْسَل (mursal)', 'إِرْسَال (irsāl)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{خَلَقَ} es «creó». ¿Cómo se dice «creador»?'), options: [T('خَالِق'), T('مَخْلُوق'), T('خَلْق')], answer: 0, explanation: T('El molde de quien actúa tiene ā después de la primera letra. {مَخْلُوق} es «creado» y {خَلْق}, «creación».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «escrito», a partir de {كَتَبَ}: ___'), answer: 'مكتوب', hint: T('Una m delante y ū antes de la última letra.'), explanation: T('Es el molde de lo hecho: {مَكْتُوب}, la palabra de Mateo 4:4.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {مُرْسِل}, con i?'), options: [T('quien envía'), T('enviado'), T('envío')], answer: 0, explanation: T('En los derivados, i marca a quien actúa. «Enviado» es {مُرْسَل}, con a.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'مُعَلِّم', b: T('quien enseña') }, { a: 'تَعْلِيم', b: T('enseñanza') }, { a: 'كَاتِب', b: T('quien escribe') }, { a: 'كِتَابَة', b: T('escritura') }], answer: [0, 1, 2, 3], explanation: T('En cada par, una palabra nombra a la persona y la otra, la acción.') },
  ],
};
