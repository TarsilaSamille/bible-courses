import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Cuatro palabras parecidas: أَنْ، أَنَّ، إِنَّ، إِنْ'),
  subtitle: T('أَنْ، أَنَّ، إِنَّ، إِنْ'),
  section: T('Las palabras pequeñas'),
  bibleRef: ['PSA.46.10', 'JHN.20.17', 'JHN.20.31', 'MAT.24.35'],
  body: C(`Estas cuatro palabras tienen las mismas letras, {ان}. La hamza, las vocales y la shadda las separan, y cada una pide algo distinto.

## {أَنْ}: que, antes de verbo

{أَنْ} (an) va antes de un verbo en subjuntivo: {أُرِيدُ أَنْ أَكْتُبَ} (urīdu an aktuba) «quiero escribir», palabra por palabra «quiero que yo escriba».

## {أَنَّ}: que, antes de nombre

{أَنَّ} (anna) va antes de un nombre o pronombre, después de «saber, ver, oír»: {عَلِمْتُ أَنَّ الرَّبَّ مَعَكَ} (ʿalimtu anna r-rabba maʿaka) «supe que el Señor está contigo». De ella sale {لِأَنَّ} (li-anna) «porque»; {لكِنَّ} (lākinna) «pero» se comporta del mismo modo.

## {إِنَّ}: al comienzo y después de «decir»

{إِنَّ} (inna) abre la frase y le da firmeza: {إِنَّ اللهَ مَحَبَّةٌ} (inna llāha maḥabbatun). Muchas veces ni se traduce. Después de {قَالَ} (qāla) también se usa: {قَالَ إِنَّهُ مَلِكٌ} (qāla innahu malikun) «dijo que era rey».

## Lo que hacen al nombre

{أَنَّ}, {إِنَّ}, {لِأَنَّ} y {لكِنَّ} ponen el sujeto en acusativo. Lo que se dice de él sigue en nominativo: {اللهُ مَحَبَّةٌ} (Allāhu maḥabbatun) pasa a {إِنَّ اللهَ مَحَبَّةٌ}. El sujeto puede ser un pronombre pegado: {أَنَّهُ} (annahu), {إِنِّي} (innī), {لِأَنَّكَ} (li-annaka).

## {إِنْ}: si

{إِنْ} (in) abre una condición, tema de la lección siguiente a la próxima.`),
  vocab: [
    V('أَنْ', 'أن', '(an) que (antes de verbo)'),
    V('أَنَّ', 'أن', '(anna) que (antes de nombre)'),
    V('إِنَّ', 'إن', '(inna) en verdad; que'),
    V('إِنْ', 'إن', '(in) si'),
    V('لِأَنَّ', 'لأن', '(li-anna) porque'),
    V('لكِنْ', 'لكن', '(lākin) pero'),
    V('أَرَادَ', 'أراد', '(arāda) quiso'),
    V('صَعِدَ', 'صعد', '(ṣaʿida) subió'),
    V('زَالَ', 'زال', '(zāla) pasó, acabó'),
    V('عَلِمَ', 'علم', '(ʿalima) supo'),
  ],
  rules: [
    { n: '1', text: T('{أَنْ} + verbo en a. {أَنَّ} + nombre en a.') },
    { n: '2', text: T('Después de {قَالَ}, «que» es {إِنَّ}.') },
    { n: '3', text: T('Con {إِنَّ}, {أَنَّ}, {لِأَنَّ}, {لكِنَّ}: sujeto en acusativo, el resto en nominativo.') },
  ],
  notes: [
    { label: T('«Pero» ligero y «pero» pesado'), text: T('{لكِنْ} (lākin), sin shadda, no cambia el caso y puede ir antes de un verbo. {لكِنَّ}, con shadda, pide un nombre o pronombre en acusativo, como en Mateo 24:35.') },
  ],
  examples: [
    { text: 'وَاعْلَمُوا أَنِّي أَنَا اللهُ', translit: 'wa-ʿlamū annī anā llāhu', gloss: T('Y sabed que yo soy Dios.') },
    { text: 'إِنِّي أَصْعَدُ إِلَى أَبِي', translit: 'innī aṣʿadu ilā abī', gloss: T('Yo subo a mi Padre.') },
    { text: 'لِتُؤْمِنُوا أَنَّ يَسُوعَ هُوَ الْمَسِيحُ', translit: 'li-tuʾminū anna yasūʿa huwa l-masīḥu', gloss: T('Para que creáis que Jesús es el Mesías.') },
    { text: 'وَلكِنَّ كَلَامِي لَا يَزُولُ', translit: 'wa-lākinna kalāmī lā yazūlu', gloss: T('Pero mi palabra no pasa.') },
  ],
  tables: [
    { caption: T('Las cuatro lado a lado'), head: [T('Palabra'), T('Sentido'), T('Lo que sigue')], rows: [['أَنْ (an)', T('que'), T('verbo en a')], ['أَنَّ (anna)', T('que'), T('nombre en acusativo')], ['إِنَّ (inna)', T('en verdad; que, después de «decir»'), T('nombre en acusativo')], ['إِنْ (in)', T('si'), T('verbo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué palabra completa «عَلِمْتُ ___ الرَّبَّ مَعَكَ» («supe que el Señor está contigo»)?'), options: [T('أَنْ'), T('إِنْ'), T('أَنَّ')], answer: 2, explanation: T('Después va un nombre en acusativo, {الرَّبَّ}. {أَنْ} pide verbo, y {إِنْ} es «si».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «porque», en una sola palabra: «___ اللهَ مَعَنَا» («porque Dios está con nosotros»)'), answer: ['لأن', 'لان'], hint: T('{لِ} pegado a una de las cuatro palabras.'), explanation: T('{لِ} + {أَنَّ} da {لِأَنَّ}, y {اللهَ} queda en acusativo.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('إِنَّ اللهُ مَحَبَّةٌ'), T('إِنَّ اللهَ مَحَبَّةً'), T('إِنَّ اللهَ مَحَبَّةٌ')], answer: 2, explanation: T('El sujeto va en acusativo, y lo que se dice de él queda en nominativo.') },
    { kind: 'match', prompt: T('Une la palabra con su uso.'), pairs: [{ a: 'أَنْ', b: T('que + verbo') }, { a: 'أَنَّ', b: T('que + nombre') }, { a: 'إِنْ', b: T('si') }, { a: 'لكِنَّ', b: T('pero') }], answer: [0, 1, 2, 3], explanation: T('La shadda anuncia un nombre; sin ella suele venir un verbo.') },
  ],
};
