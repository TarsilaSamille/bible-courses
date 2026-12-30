import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Órdenes, pedidos y prohibiciones'),
  subtitle: T('اُكْتُبْ! لَا تَخَفْ!'),
  section: T('El verbo'),
  bibleRef: ['JHN.5.8', 'LUK.1.30', 'MAT.7.7', 'MAT.9.9'],
  body: C(`La orden nace de la forma cortada del presente, la misma que va después de {لَمْ} (lam).

## Cómo se forma

En el verbo simple, se parte de {تَكْتُبْ} (taktub) y se quita {تَ}. Lo que queda empieza con dos consonantes, y por eso gana un alif con vocal: {اُكْتُبْ} (uktub) «¡escribe!». La vocal del alif es u cuando el medio del verbo tiene u, e i en los otros casos: {اِسْمَعْ} (ismaʿ) «¡oye!», {اِذْهَبْ} (idhhab) «¡ve!».

A una mujer se añade {-ī}: {اُكْتُبِي} (uktubī). A varios hombres, {-ū}: {اُكْتُبُوا} (uktubū).

Después de otra palabra unida, el alif se escribe y no se dice: {اِمْشِ} (imshi) «¡anda!», pero {وَامْشِ} (wa-mshi) «¡y anda!».

## Órdenes cortas

Si lo que queda ya empieza con consonante y vocal, no hace falta alif: {قُلْ} (qul) «¡di!», {قُمْ} (qum) «¡levántate!», {كُنْ} (kun) «¡sé!». Con {-ī} y {-ū} la vocal larga vuelve: {قُولِي} (qūlī), {قُولُوا} (qūlū).

## Prohibir

{لَا} (lā) + forma cortada: {لَا تَخَفْ} (lā takhaf) «¡no temas!», a un hombre; {لَا تَخَافِي} (lā takhāfī), a una mujer; {لَا تَخَافُوا} (lā takhāfū), a varios.

## «Haya», «venga»

Para la tercera persona se usa {لِ} (li) + forma cortada: {لِيَكُنْ نُورٌ} (li-yakun nūrun) «haya luz».

Para llamar a alguien, se pone {يَا} (yā) antes del nombre: {يَا رَبُّ} (yā rabbu) «oh Señor».`),
  vocab: [
    V('قَامَ', 'قام', '(qāma) se levantó'),
    V('حَمَلَ', 'حمل', '(ḥamala) cargó'),
    V('مَشَى', 'مشى', '(mashā) anduvo'),
    V('طَلَبَ', 'طلب', '(ṭalaba) pidió, buscó'),
    V('وَجَدَ', 'وجد', '(wajada) halló'),
    V('خَافَ', 'خاف', '(khāfa) temió'),
    V('سَرِير', 'سرير', '(sarīr) lecho'),
    V('مَرْيَم', 'مريم', '(maryam) María'),
    V('نِعْمَة', 'نعمة', '(niʿma) gracia'),
    V('يَا', 'يا', '(yā) oh (para llamar)'),
  ],
  rules: [
    { n: '1', text: T('Orden: forma cortada de «tú», sin {تَ}, con alif si empieza por dos consonantes.') },
    { n: '2', text: T('Prohibición: {لَا} + forma cortada, con {تَ}.') },
    { n: '3', text: T('Mujer: {-ī}. Varios: {-ū}.') },
  ],
  notes: [
    { label: T('Dos {لَا} diferentes'), text: T('{لَا تَخَافُ} (lā takhāfu), con u al final, es información: «tú no temes». {لَا تَخَفْ}, con la forma cortada, es prohibición: «¡no temas!».') },
  ],
  examples: [
    { text: 'احْمِلْ سَرِيرَكَ وَامْشِ', translit: 'iḥmil sarīraka wa-mshi', gloss: T('Carga tu lecho y anda.') },
    { text: 'لَا تَخَافِي يَا مَرْيَمُ', translit: 'lā takhāfī yā maryamu', gloss: T('No temas, María.') },
    { text: 'اُطْلُبُوا تَجِدُوا', translit: 'uṭlubū tajidū', gloss: T('Buscad y hallaréis.') },
    { text: 'فَقَالَ لَهُ: «اتْبَعْنِي»', translit: 'fa-qāla lahu: itbaʿnī', gloss: T('Y le dijo: «Sígueme».') },
  ],
  tables: [
    { caption: T('La orden en cinco verbos'), head: [T('Verbo'), T('A un hombre'), T('A una mujer'), T('A varios')], rows: [['كَتَبَ (kataba)', 'اُكْتُبْ (uktub)', 'اُكْتُبِي (uktubī)', 'اُكْتُبُوا (uktubū)'], ['سَمِعَ (samiʿa)', 'اِسْمَعْ (ismaʿ)', 'اِسْمَعِي (ismaʿī)', 'اِسْمَعُوا (ismaʿū)'], ['ذَهَبَ (dhahaba)', 'اِذْهَبْ (idhhab)', 'اِذْهَبِي (idhhabī)', 'اِذْهَبُوا (idhhabū)'], ['قَالَ (qāla)', 'قُلْ (qul)', 'قُولِي (qūlī)', 'قُولُوا (qūlū)'], ['كَانَ (kāna)', 'كُنْ (kun)', 'كُونِي (kūnī)', 'كُونُوا (kūnū)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma es la orden «¡oye!», dicha a un hombre?'), options: [T('يَسْمَعُ'), T('اِسْمَعْ'), T('سَمِعَ')], answer: 1, explanation: T('La orden tiene el alif en lugar de {تَ}. Las otras son «él oye» y «él oyó».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe la orden «¡decid!», a varios hombres (verbo {قَالَ}): ___'), answer: 'قولوا', hint: T('La vocal larga es ū, y el final también.'), explanation: T('En plural la vocal larga vuelve: {قُولُوا}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «¡no temas!» a una mujer?'), options: [T('لَا تَخَفْ'), T('لَا تَخَافِي'), T('لَا تَخَافُوا')], answer: 1, explanation: T('El final {-ī} marca a la mujer. Es lo que el ángel dice a María en Lucas 1:30.') },
    { kind: 'match', prompt: T('Une la orden con su sentido.'), pairs: [{ a: 'اِذْهَبِي', b: T('¡ve! (mujer)') }, { a: 'اِذْهَبُوا', b: T('¡id!') }, { a: 'لَا تَذْهَبْ', b: T('¡no vayas!') }, { a: 'قُمْ', b: T('¡levántate!') }], answer: [0, 1, 2, 3], explanation: T('El final dice a quién se habla, y {لَا} convierte la orden en prohibición.') },
  ],
};
