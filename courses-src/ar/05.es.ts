import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Masculino y femenino'),
  subtitle: T('مَلِك، مَلِكَة'),
  section: T('El nombre y la frase'),
  bibleRef: ['MRK.5.34', 'PSA.118.24', 'MAT.22.38'],
  body: C(`Todo nombre árabe es masculino o femenino. No hay neutro. El género decide la forma del pronombre, del adjetivo y del verbo que lo acompañan.

## La marca del femenino

La mayoría de los femeninos termina en {ة} (tāʾ marbūṭa): {مَلِك} (malik) «rey», {مَلِكَة} (malika) «reina», {كَلِمَة} (kalima) «palabra». Antes de ella la vocal es a.

En pausa, al final de la frase, suena solo a. Cuando la palabra se une a la siguiente, suena t: {كَلِمَةُ اللهِ} (kalimatu llāhi) «la palabra de Dios».

## Femeninos sin marca

Algunos nombres son femeninos sin {ة}. Mujeres: {أُمّ} (umm) «madre», {بِنْت} (bint) «hija, muchacha». Muchas partes del cuerpo que vienen en par: {يَد} (yad) «mano», {عَيْن} (ʿayn) «ojo». Y algunos que se aprenden uno a uno: {شَمْس} (shams) «sol», {أَرْض} (arḍ) «tierra», {نَفْس} (nafs) «alma».

## Él, ella, este, esta

{هُوَ} (huwa) es «él» y {هِيَ} (hiya) es «ella». {هذَا} (hādhā) es «este» y {هذِهِ} (hādhihi) es «esta». Ante un nombre con artículo: {هذَا الْبَاب} (hādhā l-bāb) «esta puerta», masculino en árabe, y {هذِهِ الْكَلِمَة} (hādhihi l-kalima) «esta palabra».

El género no tiene por qué coincidir con el del español: «sol» es femenino en árabe, y «puerta» es masculino.`),
  vocab: [
    V('مَلِك', 'ملك', '(malik) rey'),
    V('مَلِكَة', 'ملكة', '(malika) reina'),
    V('كَلِمَة', 'كلمة', '(kalima) palabra'),
    V('أُمّ', 'أم', '(umm) madre'),
    V('أَب', 'أب', '(ab) padre'),
    V('ابْن', 'ابن', '(ibn) hijo'),
    V('ابْنَة', 'ابنة', '(ibna) hija'),
    V('نَفْس', 'نفس', '(nafs) alma'),
    V('يَد', 'يد', '(yad) mano'),
    V('هذَا', 'هذا', '(hādhā) este'),
    V('هذِهِ', 'هذه', '(hādhihi) esta'),
  ],
  rules: [
    { n: '1', text: T('{ة} al final de la palabra es casi siempre femenino.') },
    { n: '2', text: T('Sin pausa, {ة} se lee t; en pausa, solo la vocal a.') },
    { n: '3', text: T('Masculino: {هُوَ}, {هذَا}. Femenino: {هِيَ}, {هذِهِ}.') },
  ],
  notes: [
    { label: T('Una a que no se escribe'), text: T('En {هذَا} y {هذِهِ} la primera a es larga, pero no tiene alif. Es una grafía antigua, guardada en pocas palabras muy usadas, como {ذلِكَ} (dhālika) «aquel».') },
  ],
  examples: [
    { text: 'يَا ابْنَةُ، إِيمَانُكِ قَدْ شَفَاكِ', translit: 'yā bnatu, īmānuki qad shafāki', gloss: T('Hija, tu fe te ha sanado.') },
    { text: 'هذَا هُوَ الْيَوْمُ', translit: 'hādhā huwa l-yawmu', gloss: T('Este es el día.') },
    { text: 'هذِهِ هِيَ الْوَصِيَّةُ الْأُولَى', translit: 'hādhihi hiya l-waṣiyyatu l-ūlā', gloss: T('Este es el primer mandamiento.') },
  ],
  tables: [
    { caption: T('Pares de masculino y femenino'), head: [T('Masculino'), T('Femenino'), T('Sentido')], rows: [['مَلِك (malik)', 'مَلِكَة (malika)', T('rey, reina')], ['ابْن (ibn)', 'ابْنَة (ibna)', T('hijo, hija')], ['تِلْمِيذ (tilmīdh)', 'تِلْمِيذَة (tilmīdha)', T('discípulo, discípula')], ['مُؤْمِن (muʾmin)', 'مُؤْمِنَة (muʾmina)', T('creyente')], ['هُوَ (huwa)', 'هِيَ (hiya)', T('él, ella')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estos nombres es femenino, aun sin {ة}?'), options: [T('بَيْت'), T('كِتَاب'), T('أَرْض')], answer: 2, explanation: T('{أَرْض} «tierra» es uno de los femeninos sin marca.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el femenino de {مَلِك}: ___ («reina»)'), answer: 'ملكة', hint: T('Añade la letra del femenino.'), explanation: T('Con {ة} al final, «rey» pasa a «reina»: {مَلِكَة}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «esta palabra»?'), options: [T('هذَا الْكَلِمَة'), T('هُوَ الْكَلِمَة'), T('هذِهِ الْكَلِمَة')], answer: 2, explanation: T('{كَلِمَة} es femenino y pide {هذِهِ}.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'ابْن', b: 'ابْنَة' }, { a: 'هُوَ', b: 'هِيَ' }, { a: 'هذَا', b: 'هذِهِ' }, { a: 'مُؤْمِن', b: 'مُؤْمِنَة' }], answer: [0, 1, 2, 3], explanation: T('Los nombres ganan {ة} en femenino; el pronombre y el demostrativo tienen forma propia.') },
  ],
};
