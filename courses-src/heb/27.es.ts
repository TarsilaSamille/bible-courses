import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('La negación'),
  subtitle: T('לֹא, אַל, אֵין'),
  section: T('Adverbio y negación'),
  bibleRef: ['GEN.2.18', 'PSA.14.1', 'GEN.5.24', 'GEN.28.16'],
  body: C(`El hebreo elige la palabra «no» según lo que se niega.

## Hechos: לֹא

{לֹא} (lo) niega el verbo en qatal y en yiqtol: {לֹא יָדַע} (lo yadaʿ) «no supo». También puede negar un adjetivo: {לֹא־טוֹב} (lo tov) «no es bueno».

## Pedidos: אַל

{אַל} (al) acompaña la forma corta del yiqtol: {אַל־תִּירָא} (al tira) «no temas».

## Existencia: אֵין

{יֵשׁ} (yesh) quiere decir «hay, existe». Lo contrario es {אֵין} (en) «no hay»: {אֵין אֱלֹהִים} (en elohim) «no hay Dios», dice el necio en el Salmo 14. Con {לְ}, {אֵין לִי} (en li) es «no tengo».

## Participios

{אֵין} niega también el participio. El sujeto se vuelve muchas veces un sufijo: {אֵינֶנּוּ} (enennu) «él no está», {אֵינֶנִּי} (enenni) «yo no».

## Infinitivos y temor

El infinitivo constructo se niega con {לְבִלְתִּי} (levilti) «para no». Y {פֶּן} (pen) quiere decir «no sea que», cuando se teme algo: {פֶּן־תְּמֻתוּן} (pen temutun) «no sea que muráis».`),
  vocab: [
    V('לֹא', 'לֹא', 'no'),
    V('אַל', 'אַל', 'no (en pedidos)'),
    V('אַיִן', 'אַיִן', 'nada, no existencia'),
    V('אֵין', 'אַיִן', 'no hay'),
    V('יֵשׁ', 'יֵשׁ', 'hay, existe'),
    V('בִּלְתִּי', 'בִּלְתִּי', 'no, excepto'),
    V('פֶּן', 'פֶּן', 'no sea que'),
    V('לְבַד', 'לְבַד', 'solo, aparte'),
    V('נָבָל', 'נָבָל', 'necio, insensato'),
  ],
  rules: [
    { n: '1', text: T('Verbo en qatal o en yiqtol: {לֹא}.') },
    { n: '2', text: T('«No hay» y participio: {אֵין}.') },
    { n: '3', text: T('Pedido negativo: {אַל}. Infinitivo constructo: {לְבִלְתִּי}.') },
  ],
  notes: [
    { label: T('Una sola palabra para decir que ya no estaba'), text: T('En Génesis 5:24 se dice de Enoc {וְאֵינֶנּוּ} (veenennu) «y ya no estaba». Es {אֵין} con el sufijo «él»: una sola palabra forma la oración.') },
  ],
  examples: [
    { text: 'לֹא־טוֹב הֱיוֹת הָאָדָם לְבַדּוֹ', translit: 'lo tov heyot haadam levaddo', gloss: T('No es bueno que el hombre esté solo.') },
    { text: 'אָמַר נָבָל בְּלִבּוֹ אֵין אֱלֹהִים', translit: 'amar naval belibbo en elohim', gloss: T('Dijo el necio en su corazón: No hay Dios.') },
    { text: 'אָכֵן יֵשׁ יְהוָה בַּמָּקוֹם הַזֶּה', translit: 'akhen yesh Adonai bammaqom hazze', gloss: T('Ciertamente el Señor está en este lugar.') },
  ],
  tables: [
    { caption: T('Qué «no» usar'), head: [T('Qué se niega'), T('Palabra'), T('Ejemplo')], rows: [[T('un hecho'), 'לֹא', 'לֹא יָדַע'], [T('un pedido'), 'אַל', 'אַל־תִּירָא'], [T('la existencia'), 'אֵין', 'אֵין אֱלֹהִים'], [T('un infinitivo'), 'לְבִלְתִּי', 'לְבִלְתִּי סוּר']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el contrario de {יֵשׁ}?'), options: [T('אֵין'), T('אַל'), T('פֶּן')], answer: 0, explanation: T('{יֵשׁ} es «hay», y {אֵין} es «no hay».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el «no» de los pedidos: ___ {תִּירָא} «no temas».'), answer: 'אַל', hint: T('Dos letras, y la primera es alef.'), explanation: T('Un pedido del momento se niega con {אַל}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «él no supo»?'), options: [T('לֹא יָדַע'), T('אַל יָדַע'), T('אֵין יָדַע')], answer: 0, explanation: T('El verbo está en qatal y cuenta un hecho: {לֹא}.') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'אֵין לִי', b: T('no tengo') }, { a: 'לֹא־טוֹב', b: T('no es bueno') }, { a: 'אֵינֶנּוּ', b: T('él no está') }, { a: 'יֵשׁ לִי', b: T('tengo') }], answer: [0, 1, 2, 3], explanation: T('{יֵשׁ} y {אֵין} con {לְ} expresan posesión o falta.') },
  ],
};
