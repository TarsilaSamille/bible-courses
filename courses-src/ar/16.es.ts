import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Dos, y muchos con final propio'),
  subtitle: T('كِتَابَانِ، مُؤْمِنُونَ، كَلِمَاتٌ'),
  section: T('El nombre y la frase'),
  bibleRef: ['MAT.4.18', 'MAT.6.24', 'MAT.5.9', 'GEN.1.16'],
  body: C(`El árabe cuenta uno, dos y muchos. «Dos» tiene forma propia, el dual.

## El dual

Se añade {-āni} cuando el nombre es sujeto, y {-ayni} en acusativo y genitivo: {كِتَابَانِ} (kitābāni), {كِتَابَيْنِ} (kitābayni) «dos libros». La letra {ة} pasa a {ت}: {كَلِمَتَانِ} (kalimatāni) «dos palabras». El número «dos» no tiene que aparecer.

## El plural masculino con final

Muchos nombres de personas hacen el plural en {-ūna} en nominativo e {-īna} en los otros dos casos: {مُؤْمِن} (muʾmin), {مُؤْمِنُونَ} (muʾminūna), {مُؤْمِنِينَ} (muʾminīna) «creyentes».

## El plural femenino con final

{ة} deja su lugar a {-āt}: {كَلِمَة} (kalima), {كَلِمَاتٌ} (kalimātun) «palabras». En acusativo y genitivo termina en i: {كَلِمَاتٍ} (kalimātin).

## La n que cae

En el dual y en el plural masculino, la n final desaparece cuando otro nombre sigue de inmediato con el sentido de «de»: {يَدَا الْمَلِكِ} (yadā l-maliki) «las dos manos del rey», {صَانِعِي السَّلَامِ} (ṣāniʿī s-salāmi) «los que hacen la paz».

Muchos otros nombres cambian por dentro para hacer el plural. Son el tema de la próxima lección.`),
  vocab: [
    V('سَيِّد', 'سيد', '(sayyid) señor, amo'),
    V('أَخ', 'أخ', '(akh) hermano'),
    V('سَمَكَة', 'سمكة', '(samaka) pez'),
    V('خَدَمَ', 'خدم', '(khadama) sirvió'),
    V('أَبْصَرَ', 'أبصر', '(abṣara) vio'),
    V('مُؤْمِن', 'مؤمن', '(muʾmin) creyente'),
    V('سَاعَة', 'ساعة', '(sāʿa) hora'),
    V('خَاطِئ', 'خاطئ', '(khāṭiʾ) pecador'),
    V('أَحَد', 'أحد', '(aḥad) alguien'),
    V('طُوبَى', 'طوبى', '(ṭūbā) feliz, bienaventurado'),
  ],
  rules: [
    { n: '1', text: T('Dual: {-āni} en nominativo, {-ayni} en los otros casos.') },
    { n: '2', text: T('Plural masculino: {-ūna}, {-īna}. Plural femenino: {-ātun}, {-ātin}.') },
    { n: '3', text: T('La n del dual y del plural masculino cae ante «de».') },
  ],
  notes: [
    { label: T('Cómo distinguir {-ayni} de {-īna}'), text: T('Sin los signos, los dos finales se escriben {ين}. La vocal decide: en {كِتَابَيْنِ} el sonido es ay y la n lleva i; en {مُؤْمِنِينَ} el sonido es ī y la n lleva a.') },
  ],
  examples: [
    { text: 'أَبْصَرَ أَخَوَيْنِ', translit: 'abṣara akhawayni', gloss: T('Vio a dos hermanos.') },
    { text: 'لَا يَقْدِرُ أَحَدٌ أَنْ يَخْدِمَ سَيِّدَيْنِ', translit: 'lā yaqdiru aḥadun an yakhdima sayyidayni', gloss: T('Nadie puede servir a dos señores.') },
    { text: 'طُوبَى لِصَانِعِي السَّلَامِ', translit: 'ṭūbā li-ṣāniʿī s-salāmi', gloss: T('Felices los que hacen la paz.') },
    { text: 'فَعَمِلَ اللهُ النُّورَيْنِ الْعَظِيمَيْنِ', translit: 'fa-ʿamila llāhu n-nūrayni l-ʿaẓīmayni', gloss: T('E hizo Dios las dos grandes luces.') },
  ],
  tables: [
    { caption: T('Los finales de número'), head: [T('Número'), T('Nominativo'), T('Acusativo y genitivo')], rows: [[T('dos libros'), 'كِتَابَانِ (kitābāni)', 'كِتَابَيْنِ (kitābayni)'], [T('dos palabras'), 'كَلِمَتَانِ (kalimatāni)', 'كَلِمَتَيْنِ (kalimatayni)'], [T('creyentes (hombres)'), 'مُؤْمِنُونَ (muʾminūna)', 'مُؤْمِنِينَ (muʾminīna)'], [T('creyentes (mujeres)'), 'مُؤْمِنَاتٌ (muʾminātun)', 'مُؤْمِنَاتٍ (muʾminātin)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dos libros», como sujeto de la frase, es:'), options: [T('كِتَابَيْنِ'), T('كِتَابَانِ'), T('كُتُبٌ')], answer: 1, explanation: T('El sujeto pide {-āni}. {كُتُبٌ} es «libros», más de dos.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el plural de {مُؤْمِن} (hombres), como sujeto: ___'), answer: 'مؤمنون', hint: T('El final del nominativo plural tiene ū y n.'), explanation: T('En nominativo el plural masculino termina en {-ūna}: {مُؤْمِنُونَ}.') },
    { kind: 'choose', prompt: T('¿Por qué {صَانِعِي السَّلَامِ} no termina en {-īna}?'), options: [T('Porque es singular'), T('Porque otro nombre sigue de inmediato'), T('Porque es femenino')], answer: 1, explanation: T('{صَانِعِينَ} pierde la n ante {السَّلَامِ}: «hacedores de la paz».') },
    { kind: 'match', prompt: T('Une el singular con su dual o plural.'), pairs: [{ a: 'كَلِمَة', b: 'كَلِمَات' }, { a: 'مُؤْمِن', b: 'مُؤْمِنُونَ' }, { a: 'كِتَاب', b: 'كِتَابَانِ' }, { a: 'سَمَكَة', b: 'سَمَكَتَانِ' }], answer: [0, 1, 2, 3], explanation: T('{-āt} y {-ūna} son plurales; {-āni} es dual.') },
  ],
};
