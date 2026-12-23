import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Los pronombres y la frase sin «ser»'),
  subtitle: T('اللهُ مَحَبَّةٌ'),
  section: T('El nombre y la frase'),
  bibleRef: ['1JN.4.8', 'JHN.15.5', 'MAT.5.14', 'JHN.10.30'],
  body: C(`En presente, el árabe no usa el verbo «ser» ni «estar». Se pone el sujeto, se pone lo que se dice de él, y la frase está lista: {اللهُ مَحَبَّةٌ} (Allāhu maḥabbatun) «Dios es amor», palabra por palabra «Dios amor».

## Cómo reconocer la frase

El sujeto suele ser definido (nombre con artículo, nombre propio o pronombre), y la otra parte suele ser indefinida, con n final: {الْمَلِكُ مُؤْمِنٌ} (al-maliku muʾminun) «el rey es creyente». Si las dos partes tienen artículo, ya no es frase: {الْمَلِكُ الْمُؤْمِنُ} (al-maliku l-muʾminu) «el rey creyente».

## Los pronombres

{أَنَا} (anā) es «yo» y {نَحْنُ} (naḥnu) es «nosotros». El «tú» separa hombre y mujer: {أَنْتَ} (anta) y {أَنْتِ} (anti). {أَنْتُمْ} (antum) es «vosotros», y {هُمْ} (hum) es «ellos».

## Cuando los dos lados son definidos

Suele entrar {هُوَ} (huwa) o {هِيَ} (hiya) en medio, como puente: {أَنَا هُوَ خُبْزُ الْحَيَاةِ} (anā huwa khubzu l-ḥayāti) «yo soy el pan de vida». Aquí {هُوَ} no quiere decir «él»; solo une las dos partes.

## Decir que no es

La negación es {لَيْسَ} (laysa) «no es». Con «yo», es {لَسْتُ} (lastu) «no soy».`),
  vocab: [
    V('مَحَبَّة', 'محبة', '(maḥabba) amor'),
    V('كَرْمَة', 'كرمة', '(karma) vid'),
    V('غُصْن', 'غصن', '(ghuṣn) rama'),
    V('وَاحِد', 'واحد', '(wāḥid) uno'),
    V('خُبْز', 'خبز', '(khubz) pan'),
    V('أَنَا', 'أنا', '(anā) yo'),
    V('أَنْتَ', 'أنت', '(anta) tú (hombre)'),
    V('نَحْنُ', 'نحن', '(naḥnu) nosotros'),
    V('هُمْ', 'هم', '(hum) ellos'),
    V('لَيْسَ', 'ليس', '(laysa) no es'),
  ],
  rules: [
    { n: '1', text: T('Sujeto definido + parte indefinida es frase: «X es Y».') },
    { n: '2', text: T('Con los dos lados definidos, {هُوَ} o {هِيَ} suele servir de puente.') },
    { n: '3', text: T('«No es» se dice {لَيْسَ}; «no soy», {لَسْتُ}.') },
  ],
  notes: [
    { label: T('Definido o no'), text: T('La diferencia entre {الْمَلِكُ مُؤْمِنٌ} y {الْمَلِكُ الْمُؤْمِنُ} está solo en el artículo de la segunda palabra. Un {ال} de más convierte la frase entera en «el rey creyente».') },
  ],
  examples: [
    { text: 'أَنَا وَالْآبُ وَاحِدٌ', translit: 'anā wa-l-ābu wāḥidun', gloss: T('Yo y el Padre somos uno.') },
    { text: 'أَنْتُمْ نُورُ الْعَالَمِ', translit: 'antum nūru l-ʿālami', gloss: T('Vosotros sois la luz del mundo.') },
    { text: 'أَنَا الْكَرْمَةُ وَأَنْتُمُ الْأَغْصَانُ', translit: 'anā l-karmatu wa-antumu l-aghṣānu', gloss: T('Yo soy la vid y vosotros, las ramas.') },
  ],
  tables: [
    { caption: T('Los pronombres'), head: [T('Persona'), 'Singular', 'Plural'], rows: [[T('yo, nosotros'), 'أَنَا (anā)', 'نَحْنُ (naḥnu)'], [T('tú, vosotros'), 'أَنْتَ (anta)', 'أَنْتُمْ (antum)'], [T('tú, vosotras'), 'أَنْتِ (anti)', 'أَنْتُنَّ (antunna)'], [T('él, ellos'), 'هُوَ (huwa)', 'هُمْ (hum)'], [T('ella, ellas'), 'هِيَ (hiya)', 'هُنَّ (hunna)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «Dios es amor»?'), options: [T('اللهُ مَحَبَّةٌ'), T('مَحَبَّةُ اللهِ'), T('اللهُ وَالْمَحَبَّةُ')], answer: 0, explanation: T('Sujeto y predicado bastan, sin verbo. {مَحَبَّةُ اللهِ} es «el amor de Dios», y la tercera opción es «Dios y el amor».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el pronombre: «___ نُورُ الْعَالَمِ» («vosotros sois la luz del mundo»)'), answer: ['أنتم', 'انتم'], hint: T('Es el plural de {أَنْتَ}.'), explanation: T('{أَنْتُمْ} es «vosotros»; el verbo «ser» no aparece.') },
    { kind: 'choose', prompt: T('¿Qué papel tiene {هُوَ} en {أَنَا هُوَ خُبْزُ الْحَيَاةِ}?'), options: [T('Une las dos partes'), T('Es el sujeto «él»'), T('Niega la frase')], answer: 0, explanation: T('El sujeto es {أَنَا}. Como «el pan de vida» es definido, {هُوَ} entra como puente.') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido.'), pairs: [{ a: 'نَحْنُ', b: T('nosotros') }, { a: 'هُمْ', b: T('ellos') }, { a: 'هِيَ', b: T('ella') }, { a: 'أَنْتِ', b: T('tú (mujer)') }], answer: [0, 1, 2, 3], explanation: T('{أَنْتِ}, con i, habla a una mujer; {أَنْتَ}, con a, a un hombre.') },
  ],
};
