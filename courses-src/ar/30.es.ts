import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Cuándo, dónde y cómo'),
  subtitle: T('الْيَوْمَ، هُنَا، أَيْضًا'),
  section: T('Las palabras pequeñas'),
  bibleRef: ['PSA.1.2', 'MAT.2.10', 'JHN.8.36', 'JHN.9.25'],
  body: C(`El árabe no tiene un final como nuestro «-mente». Usa tres caminos.

## Nombre en acusativo

Es el más común. El final a o {-an} convierte el nombre en «cuándo» o «cómo»: {يَوْم} (yawm) «día», {الْيَوْمَ} (al-yawma) «hoy»; {نَهَارًا وَلَيْلًا} (nahāran wa-laylan) «de día y de noche»; {غَدًا} (ghadan) «mañana». Así también {أَيْضًا} (ayḍan) «también», {مَعًا} (maʿan) «juntos», {أَوَّلًا} (awwalan) «primero», {كَثِيرًا} (kathīran) «mucho», {جِدًّا} (jiddan) «muy, mucho».

{أَبَدًا} (abadan) es «para siempre»; con {لَا} (lā), «nunca».

## Palabras fijas

Algunas no cambian: {الْآنَ} (al-āna) «ahora», {هُنَا} (hunā) «aquí», {هُنَاكَ} (hunāka) «allí», {ثُمَّ} (thumma) «después, luego».

## {بِ} y un nombre

{بِ} (bi) «con» más un nombre da el modo: {بِالْحَقِيقَةِ} (bi-l-ḥaqīqati) «de verdad», {بِقُوَّةٍ} (bi-quwwatin) «con fuerza».

## El verbo y su nombre

Para reforzar un verbo, se repite el nombre de la misma acción, en acusativo, y se le une un adjetivo. Mateo 2:10 dice de los magos {فَرِحُوا فَرَحًا عَظِيمًا} (fariḥū faraḥan ʿaẓīman) «se alegraron con gran alegría», palabra por palabra «se alegraron una alegría grande».

El adverbio suele ir después del verbo, o al comienzo cuando se quiere destacar.`),
  vocab: [
    V('الْيَوْمَ', 'اليوم', '(al-yawma) hoy'),
    V('الْآنَ', 'الآن', '(al-āna) ahora'),
    V('غَدًا', 'غد', '(ghadan) mañana'),
    V('أَبَدًا', 'أبدا', '(abadan) para siempre; nunca (con «no»)'),
    V('أَيْضًا', 'أيضا', '(ayḍan) también'),
    V('جِدًّا', 'جدا', '(jiddan) muy, mucho'),
    V('مَعًا', 'معا', '(maʿan) juntos'),
    V('هُنَا', 'هنا', '(hunā) aquí'),
    V('هُنَاكَ', 'هناك', '(hunāka) allí'),
    V('ثُمَّ', 'ثم', '(thumma) después, luego'),
  ],
  rules: [
    { n: '1', text: T('El nombre en a o {-an} sirve de adverbio: {الْيَوْمَ}, {غَدًا}.') },
    { n: '2', text: T('{بِ} + nombre dice el modo: {بِالْحَقِيقَةِ}.') },
    { n: '3', text: T('{أَبَدًا} con negación es «nunca».') },
  ],
  notes: [
    { label: T('Un artículo que cambia el sentido'), text: T('{الْيَوْمَ} es «hoy», pero también puede ser «el día» como objeto, en acusativo. El verbo ayuda: en Mateo 6:11, «danos hoy», el objeto es el pan, y la palabra solo puede decir cuándo.') },
  ],
  examples: [
    { text: 'وَفِي نَامُوسِهِ يَلْهَجُ نَهَارًا وَلَيْلًا', translit: 'wa-fī nāmūsihi yalhaju nahāran wa-laylan', gloss: T('Y en su ley medita de día y de noche.') },
    { text: 'فَرِحُوا فَرَحًا عَظِيمًا جِدًّا', translit: 'fariḥū faraḥan ʿaẓīman jiddan', gloss: T('Se alegraron con muy grande alegría.') },
    { text: 'فَبِالْحَقِيقَةِ تَكُونُونَ أَحْرَارًا', translit: 'fa-bi-l-ḥaqīqati takūnūna aḥrāran', gloss: T('Entonces seréis libres de verdad.') },
    { text: 'كُنْتُ أَعْمَى وَالْآنَ أُبْصِرُ', translit: 'kuntu aʿmā wa-l-āna ubṣiru', gloss: T('Yo era ciego y ahora veo.') },
  ],
  tables: [
    { caption: T('Del nombre al adverbio'), head: [T('Nombre'), T('Adverbio'), T('Sentido')], rows: [['يَوْم (yawm)', 'الْيَوْمَ (al-yawma)', T('hoy')], ['لَيْل (layl)', 'لَيْلًا (laylan)', T('de noche')], ['نَهَار (nahār)', 'نَهَارًا (nahāran)', T('de día')], ['أَبَد (abad)', 'أَبَدًا (abadan)', T('para siempre')], ['كَثِير (kathīr)', 'كَثِيرًا (kathīran)', T('mucho')], ['أَوَّل (awwal)', 'أَوَّلًا (awwalan)', T('primero')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué convierte {لَيْل} «noche» en «de noche»?'), options: [T('El final {-an}'), T('El artículo {ال}'), T('El final {-in}')], answer: 0, explanation: T('El acusativo dice cuándo: {لَيْلًا}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «hoy»: «أَعْطِنَا ___» («danos hoy»)'), answer: 'اليوم', hint: T('Es la palabra «día» con el artículo.'), explanation: T('«El día», en acusativo, quiere decir «hoy»: {الْيَوْمَ}.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {لَا أَخَافُ أَبَدًا}?'), options: [T('Nunca temo'), T('No temo ahora'), T('No temo mucho')], answer: 0, explanation: T('Con negación, {أَبَدًا} es «nunca».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'الْآنَ', b: T('ahora') }, { a: 'غَدًا', b: T('mañana (el día siguiente)') }, { a: 'هُنَا', b: T('aquí') }, { a: 'هُنَاكَ', b: T('allí') }], answer: [0, 1, 2, 3], explanation: T('Dos dicen cuándo, dos dicen dónde.') },
  ],
};
