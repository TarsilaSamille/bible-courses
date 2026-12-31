import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Los tres casos del nombre'),
  subtitle: T('النُّورُ، النُّورَ، النُّورِ'),
  section: T('El nombre y la frase'),
  bibleRef: ['GEN.1.4-5', 'JHN.1.5'],
  body: C(`La última vocal del nombre muestra su papel en la frase. Esto se llama caso, y son tres.

## Final u: quien actúa

El nominativo termina en u. Es el caso del sujeto y, en la frase sin verbo, también de lo que se dice de él: {النُّورُ} (an-nūru) «la luz», cuando actúa.

## Final a: lo que recibe la acción

El acusativo termina en a. Es el caso del objeto: en {رَأَى اللهُ النُّورَ} (raʾā llāhu n-nūra) «Dios vio la luz», la luz es lo que se ve. También es el caso de lo que se dice del sujeto después de {كَانَ}, y de muchas expresiones de tiempo.

## Final i: después de preposición

El genitivo termina en i. Va después de preposición, como {فِي} (fī) «en» o {بَيْنَ} (bayna) «entre»: {بَيْنَ النُّورِ} (bayna n-nūri) «entre la luz». Va también después de otro nombre, con el sentido de «de», tema de la próxima lección.

## Con artículo y sin él

Con artículo la vocal es simple. Sin artículo lleva n: {كِتَابٌ} (kitābun), {كِتَابًا} (kitāban), {كِتَابٍ} (kitābin). En el acusativo con n se escribe un alif de apoyo, salvo después de {ة} y de {اء}: {كَلِمَةً} (kalimatan), {مَسَاءً} (masāʾan).

## En pausa

Al final de la frase, en el habla, la vocal breve y la n de un e in suelen caer. El texto impreso las muestra de todos modos.`),
  vocab: [
    V('نَهَار', 'نهار', '(nahār) día (la parte clara)'),
    V('فَصَلَ', 'فصل', '(faṣala) separó'),
    V('بَيْنَ', 'بين', '(bayna) entre'),
    V('حَسَن', 'حسن', '(ḥasan) bueno, hermoso'),
    V('قَرَأَ', 'قرأ', '(qaraʾa) leyó'),
    V('دَعَا', 'دعا', '(daʿā) llamó'),
    V('وَجْه', 'وجه', '(wajh) rostro, faz'),
    V('مَسَاء', 'مساء', '(masāʾ) tarde, anochecer'),
    V('صَبَاح', 'صباح', '(ṣabāḥ) mañana'),
    V('مَدِينَة', 'مدينة', '(madīna) ciudad'),
  ],
  rules: [
    { n: '1', text: T('u: sujeto. a: objeto. i: después de preposición o de otro nombre.') },
    { n: '2', text: T('Con artículo: u, a, i. Sin artículo: un, an, in.') },
    { n: '3', text: T('El acusativo con n lleva un alif escrito: {كِتَابًا}.') },
  ],
  notes: [
    { label: T('Nombres fuera del cuadro'), text: T('Nombres de persona como {مَرْيَمُ} (maryamu) no llevan n y tienen solo dos formas: {مَرْيَمُ} y {مَرْيَمَ} (maryama). Y el plural femenino en {-āt} usa i también en el acusativo: {السَّمَاوَاتِ} (as-samāwāti) «los cielos», objeto en Génesis 1:1.') },
  ],
  examples: [
    { text: 'وَرَأَى اللهُ النُّورَ أَنَّهُ حَسَنٌ', translit: 'wa-raʾā llāhu n-nūra annahu ḥasanun', gloss: T('Y vio Dios que la luz era buena.') },
    { text: 'وَفَصَلَ اللهُ بَيْنَ النُّورِ وَالظُّلْمَةِ', translit: 'wa-faṣala llāhu bayna n-nūri wa-ẓ-ẓulmati', gloss: T('Y separó Dios la luz de las tinieblas.') },
    { text: 'وَدَعَا اللهُ النُّورَ نَهَارًا', translit: 'wa-daʿā llāhu n-nūra nahāran', gloss: T('Y llamó Dios a la luz día.') },
  ],
  tables: [
    { caption: T('Los casos de {كِتَاب}'), head: [T('Caso'), T('Con artículo'), T('Sin artículo'), T('Papel')], rows: [[T('nominativo'), 'الْكِتَابُ (al-kitābu)', 'كِتَابٌ (kitābun)', T('sujeto')], [T('acusativo'), 'الْكِتَابَ (al-kitāba)', 'كِتَابًا (kitāban)', T('objeto')], [T('genitivo'), 'الْكِتَابِ (al-kitābi)', 'كِتَابٍ (kitābin)', T('después de preposición o nombre')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {رَأَى اللهُ النُّورَ}, ¿qué papel tiene {النُّورَ}?'), options: [T('objeto'), T('sujeto'), T('después de preposición')], answer: 0, explanation: T('El final a marca el objeto. El sujeto es {اللهُ}, con final u.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: {قَرَأْتُ ___} («leí un libro»)'), answer: 'كتابا', hint: T('Objeto sin artículo: no olvides la letra de apoyo al final.'), explanation: T('El objeto indefinido termina en {-an}, escrito con alif: {كِتَابًا}.') },
    { kind: 'choose', prompt: T('¿Cuál es correcto para «en la casa»?'), options: [T('فِي الْبَيْتِ'), T('فِي الْبَيْتُ'), T('فِي الْبَيْتَ')], answer: 0, explanation: T('Después de preposición el nombre va en genitivo, con final i.') },
    { kind: 'match', prompt: T('Une la forma con el papel.'), pairs: [{ a: 'الْمَلِكُ', b: T('el rey, sujeto') }, { a: 'الْمَلِكَ', b: T('el rey, objeto') }, { a: 'مَلِكًا', b: T('un rey, objeto') }, { a: 'مِنَ الْمَلِكِ', b: T('del rey, origen') }], answer: [0, 1, 2, 3], explanation: T('El artículo dice si es «el» o «un»; la vocal final dice el papel.') },
  ],
};
