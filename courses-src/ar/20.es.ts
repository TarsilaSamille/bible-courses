import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Lectura: el Padrenuestro'),
  subtitle: T('أَبَانَا الَّذِي فِي السَّمَاوَاتِ'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`Lee el texto en Mateo 6:9-13. Ya has visto casi toda su gramática.

## La llamada

{أَبَانَا} (abānā) «Padre nuestro»: al llamar a alguien con poseedor pegado, el nombre va en acusativo, y {أَب} alarga la vocal: {أَبَا}. {الَّذِي فِي السَّمَاوَاتِ} (alladhī fī s-samāwāti) es «que estás en los cielos», sin verbo «estar».

## Tres deseos

Los tres empiezan con {لِ} (li) y la forma cortada. {لِيَتَقَدَّسِ اسْمُكَ} (li-yataqaddasi smuka) «santificado sea tu nombre»: la i final solo une con el alif siguiente. {لِيَأْتِ مَلَكُوتُكَ} (li-yaʾti malakūtuka) «venga tu reino»: el verbo es {أَتَى} (atā) «venir», y la letra débil del final cayó. {لِتَكُنْ مَشِيئَتُكَ} (li-takun mashīʾatuka) «hágase tu voluntad»: la {تَ} es la de «ella», porque «voluntad» es femenino.

## El pan

{خُبْزَنَا} (khubzanā) «nuestro pan» va delante para destacar, pero es objeto: por eso la a. {كَفَافَنَا} (kafāfanā), «lo que nos basta», explica el pan. El verbo es {أَعْطِنَا} (aʿṭinā) «danos».

## Los últimos pedidos

{اغْفِرْ لَنَا} (ighfir lanā) «perdónanos» es orden; {نَغْفِرُ} (naghfiru) «perdonamos» es presente, con {نَ}. {لَا تُدْخِلْنَا} (lā tudkhilnā) «no nos hagas entrar» es prohibición. {نَجِّنَا} (najjinā) «líbranos» es orden, y {الشِّرِّيرِ} (ash-shirrīri) es «el maligno».`),
  vocab: [
    V('أَتَى', 'أتى', '(atā) vino'),
    V('مَلَكُوت', 'ملكوت', '(malakūt) reino'),
    V('مَشِيئَة', 'مشيئة', '(mashīʾa) voluntad'),
    V('أَعْطَى', 'أعطى', '(aʿṭā) dio'),
    V('غَفَرَ', 'غفر', '(ghafara) perdonó'),
    V('ذَنْب', 'ذنب', '(dhanb) culpa, pecado'),
    V('تَجْرِبَة', 'تجربة', '(tajriba) tentación, prueba'),
    V('شِرِّير', 'شرير', '(shirrīr) maligno, malo'),
    V('قُوَّة', 'قوة', '(quwwa) poder, fuerza'),
    V('مَجْد', 'مجد', '(majd) gloria'),
  ],
  rules: [
    { n: '1', text: T('Deseo en tercera persona: {لِ} + forma cortada.') },
    { n: '2', text: T('El objeto puede ir antes del verbo; el final a lo delata.') },
    { n: '3', text: T('Final {-nā}: «nuestro» en el nombre, «nos» en el verbo.') },
  ],
  notes: [
    { label: T('La frase de cierre'), text: T('En «porque tuyo es el reino» leemos {لَكَ الْمُلْكَ} (laka l-mulka): {لَكَ} va primero, y {الْمُلْكَ} termina en a por causa de {أَنَّ} (anna) «que, porque», que pone en acusativo el nombre de su frase.') },
  ],
  examples: [
    { text: 'أَبَانَا الَّذِي فِي السَّمَاوَاتِ، لِيَتَقَدَّسِ اسْمُكَ', translit: 'abānā lladhī fī s-samāwāti, li-yataqaddasi smuka', gloss: T('Padre nuestro que estás en los cielos, santificado sea tu nombre.') },
    { text: 'لِيَأْتِ مَلَكُوتُكَ. لِتَكُنْ مَشِيئَتُكَ', translit: 'li-yaʾti malakūtuka. li-takun mashīʾatuka', gloss: T('Venga tu reino. Hágase tu voluntad.') },
    { text: 'خُبْزَنَا كَفَافَنَا أَعْطِنَا الْيَوْمَ', translit: 'khubzanā kafāfanā aʿṭinā l-yawma', gloss: T('Nuestro pan, el que nos basta, dánoslo hoy.') },
    { text: 'وَاغْفِرْ لَنَا ذُنُوبَنَا كَمَا نَغْفِرُ نَحْنُ أَيْضًا لِلْمُذْنِبِينَ إِلَيْنَا', translit: 'wa-ghfir lanā dhunūbanā kamā naghfiru naḥnu ayḍan li-l-mudhnibīna ilaynā', gloss: T('Y perdónanos nuestras culpas, como también nosotros perdonamos a los que nos ofenden.') },
  ],
  tables: [
    { caption: T('Los verbos de la oración'), head: [T('En el texto'), T('Diccionario'), T('Forma')], rows: [['لِيَتَقَدَّسْ (li-yataqaddas)', 'تَقَدَّسَ (taqaddasa)', T('deseo')], ['لِيَأْتِ (li-yaʾti)', 'أَتَى (atā)', T('deseo')], ['أَعْطِنَا (aʿṭinā)', 'أَعْطَى (aʿṭā)', T('orden')], ['اغْفِرْ (ighfir)', 'غَفَرَ (ghafara)', T('orden')], ['لَا تُدْخِلْنَا (lā tudkhilnā)', 'أَدْخَلَ (adkhala)', T('prohibición')], ['نَجِّنَا (najjinā)', 'نَجَّى (najjā)', T('orden')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {خُبْزَنَا} tiene a antes de {-nā}?'), options: [T('Es el sujeto de la frase'), T('Va después de preposición'), T('Es el objeto de «danos»')], answer: 2, explanation: T('El pan es lo que se pide. Aun delante del verbo, el objeto queda en acusativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «لِيَأْتِ ___» («venga tu reino»)'), answer: 'ملكوتك', hint: T('«Reino» es {مَلَكُوت}; pega «tu» al final.'), explanation: T('{-ka} es «tu», dicho a un hombre o a Dios: {مَلَكُوتُكَ}.') },
    { kind: 'choose', prompt: T('¿Cuál de estas formas es una prohibición?'), options: [T('اغْفِرْ لَنَا'), T('نَجِّنَا'), T('لَا تُدْخِلْنَا')], answer: 2, explanation: T('{لَا} + forma cortada prohíbe. Las otras dos son órdenes.') },
    { kind: 'match', prompt: T('Une el árabe con su sentido.'), pairs: [{ a: 'لِتَكُنْ مَشِيئَتُكَ', b: T('hágase tu voluntad') }, { a: 'اغْفِرْ لَنَا', b: T('perdónanos') }, { a: 'نَجِّنَا', b: T('líbranos') }, { a: 'أَبَانَا', b: T('Padre nuestro') }], answer: [0, 1, 2, 3], explanation: T('El final {-nā} aparece en tres de ellas: «nos» o «nuestro».') },
  ],
};
