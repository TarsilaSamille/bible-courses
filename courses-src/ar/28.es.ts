import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('«Si»: tres tipos de condición'),
  subtitle: T('إِنْ، إِذَا، لَوْ'),
  section: T('Las palabras pequeñas'),
  bibleRef: ['JHN.14.15', 'JHN.11.21', 'ROM.8.31', 'JHN.14.28'],
  body: C(`El árabe elige la palabra «si» según la posibilidad de que la cosa ocurra.

## {إِنْ}: puede ser o no

{إِنْ} (in) deja la cuestión abierta. El verbo va en la forma cortada en las dos partes, {إِنْ تَكْتُبْ أَقْرَأْ} (in taktub aqraʾ) «si escribes, yo leo», o en pasado, {إِنْ كَتَبْتَ قَرَأْتُ} (in katabta qaraʾtu), con el mismo sentido. Después de {إِنْ} el pasado no habla de ayer; solo pone la condición.

## {إِذَا}: cuando, si

{إِذَا} (idhā) espera que la cosa ocurra: {إِذَا جَاءَ الْمَلِكُ} (idhā jāʾa l-maliku) «cuando venga el rey». El verbo suele estar en pasado, con sentido de futuro.

## {لَوْ}: no fue así

{لَوْ} (law) imagina lo que no es o no fue: {لَوْ كُنْتَ} (law kunta) «si fueras, si hubieras sido». La respuesta muchas veces empieza con {لَ} (la): {لَوْ جَاءَ لَرَأَيْتُهُ} (law jāʾa la-raʾaytuhu) «si él hubiera venido, lo habría visto».

## El {فَ} de la respuesta

Si la respuesta es una orden, una pregunta o una frase sin verbo, suele empezar con {فَ} (fa): en Juan 14:15, {فَاحْفَظُوا} (fa-ḥfaẓū) «entonces guardad».

## {مَنْ}: quienquiera que

{مَنْ} (man) también abre condición: «el que haga esto».`),
  vocab: [
    V('إِنْ', 'إن', '(in) si (abierto)'),
    V('إِذَا', 'إذا', '(idhā) cuando, si'),
    V('لَوْ', 'لو', '(law) si (irreal)'),
    V('حَفِظَ', 'حفظ', '(ḥafiẓa) guardó'),
    V('وَصِيَّة', 'وصية', '(waṣiyya) mandamiento'),
    V('مَاتَ', 'مات', '(māta) murió'),
    V('عَطِشَ', 'عطش', '(ʿaṭisha) tuvo sed'),
    V('فَرِحَ', 'فرح', '(fariḥa) se alegró'),
    V('قَرَأَ', 'قرأ', '(qaraʾa) leyó'),
    V('سَيِّد', 'سيد', '(sayyid) señor'),
  ],
  rules: [
    { n: '1', text: T('{إِنْ}: posible. {إِذَا}: esperado. {لَوْ}: irreal.') },
    { n: '2', text: T('Después de {إِنْ} y {إِذَا}, el pasado suele tener sentido de presente o futuro.') },
    { n: '3', text: T('Orden, pregunta o frase sin verbo en la respuesta: {فَ}.') },
  ],
  notes: [
    { label: T('La frase de Marta'), text: T('En Juan 11:21 la respuesta es {لَمْ يَمُتْ أَخِي} (lam yamut akhī) «mi hermano no habría muerto». El {لَوْ} del comienzo avisa que eso no ocurrió: Lázaro murió.') },
  ],
  examples: [
    { text: 'إِنْ كُنْتُمْ تُحِبُّونَنِي فَاحْفَظُوا وَصَايَايَ', translit: 'in kuntum tuḥibbūnanī fa-ḥfaẓū waṣāyāya', gloss: T('Si me amáis, guardad mis mandamientos.') },
    { text: 'لَوْ كُنْتَ ههُنَا لَمْ يَمُتْ أَخِي', translit: 'law kunta hāhunā lam yamut akhī', gloss: T('Si hubieras estado aquí, mi hermano no habría muerto.') },
    { text: 'إِنْ كَانَ اللهُ مَعَنَا، فَمَنْ عَلَيْنَا؟', translit: 'in kāna llāhu maʿanā, fa-man ʿalaynā?', gloss: T('Si Dios está con nosotros, ¿quién está contra nosotros?') },
    { text: 'لَوْ كُنْتُمْ تُحِبُّونَنِي لَكُنْتُمْ تَفْرَحُونَ', translit: 'law kuntum tuḥibbūnanī la-kuntum tafraḥūna', gloss: T('Si me amarais, os alegraríais.') },
  ],
  tables: [
    { caption: T('Las tres palabras'), head: [T('Palabra'), T('Idea'), T('Verbo después de ella')], rows: [['إِنْ (in)', T('posible'), T('forma cortada o pasado')], ['إِذَا (idhā)', T('esperado'), T('en general pasado')], ['لَوْ (law)', T('irreal'), T('en general pasado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En «si hubieras estado aquí», ¿qué palabra abre la frase árabe de Juan 11:21?'), options: [T('إِنْ'), T('لَوْ'), T('إِذَا')], answer: 1, explanation: T('La condición no se cumplió: Jesús no estaba allí. Es el caso de {لَوْ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el «si» que deja abierta la cuestión: «___ كَانَ اللهُ مَعَنَا» («si Dios está con nosotros»)'), answer: ['إن', 'ان'], hint: T('Dos letras; no es la condición irreal.'), explanation: T('Es el comienzo de la pregunta de Romanos 8:31, con {إِنْ}.') },
    { kind: 'choose', prompt: T('¿Por qué Juan 14:15 pone {فَ} antes de «guardad»?'), options: [T('Porque la frase es irreal'), T('Porque la respuesta es una orden'), T('Porque el verbo está en pasado')], answer: 1, explanation: T('Orden, pregunta y frase sin verbo piden {فَ} en la respuesta.') },
    { kind: 'match', prompt: T('Une la palabra con la idea.'), pairs: [{ a: 'إِنْ', b: T('puede ser o no') }, { a: 'إِذَا', b: T('se espera que ocurra') }, { a: 'لَوْ', b: T('no fue así') }, { a: 'مَنْ', b: T('quienquiera que') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro abren una condición, cada una con un grado de certeza o con una persona.') },
  ],
};
