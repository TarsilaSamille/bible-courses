import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbos con letra débil'),
  subtitle: T('وَجَدَ، سَارَ، دَعَا'),
  section: T('El verbo'),
  bibleRef: ['MAT.7.8', 'PSA.23.3-4', 'JHN.20.18'],
  body: C(`{و} y {ي} son letras débiles: dentro de la raíz se vuelven vocal o desaparecen. Son pocos tipos, y cada uno tiene su manera.

## Débil al comienzo

{وَجَدَ} (wajada) «halló» pierde la {و} en presente: {يَجِدُ} (yajidu).

## Débil en medio

En pasado hay una ā; en presente vuelve ū, ī o ā: {قَالَ} (qāla), {يَقُولُ} (yaqūlu); {سَارَ} (sāra) «anduvo», {يَسِيرُ} (yasīru); {خَافَ} (khāfa) «temió», {يَخَافُ} (yakhāfu). Ante un final con consonante, la vocal se acorta: {سِرْتُ} (sirtu) «anduve». Lo mismo en la forma cortada: {لَمْ يَقُلْ} (lam yaqul).

## Débil al final

{دَعَا} (daʿā) «llamó», {يَدْعُو} (yadʿū); {مَشَى} (mashā) «caminó», {يَمْشِي} (yamshī); {بَقِيَ} (baqiya) «quedó», {يَبْقَى} (yabqā). En primera persona la letra reaparece: {دَعَوْتُ} (daʿawtu). En la forma cortada la vocal final queda breve: {لَمْ يَدْعُ} (lam yadʿu).

Ante {-at} «ella», la ā final cae: de {رَأَى} (raʾā) «vio» viene {رَأَتْ} (raʾat) «ella vio». Este verbo pierde también la hamza en presente: {يَرَى} (yarā).

## Dos letras iguales

No es debilidad, pero también cambia: {رَدَّ} (radda) «devolvió», {يَرُدُّ} (yaruddu). Ante un final con consonante las dos se separan: {رَدَدْتُ} (radadtu).`),
  vocab: [
    V('وَجَدَ', 'وجد', '(wajada) halló'),
    V('سَارَ', 'سار', '(sāra) anduvo, siguió camino'),
    V('خَافَ', 'خاف', '(khāfa) temió'),
    V('بَاعَ', 'باع', '(bāʿa) vendió'),
    V('دَعَا', 'دعا', '(daʿā) llamó'),
    V('مَشَى', 'مشى', '(mashā) caminó'),
    V('بَقِيَ', 'بقي', '(baqiya) quedó'),
    V('رَأَى', 'رأى', '(raʾā) vio'),
    V('رَدَّ', 'رد', '(radda) devolvió'),
    V('وَادٍ', 'واد', '(wādin) valle'),
  ],
  rules: [
    { n: '1', text: T('{و} al comienzo: suele desaparecer en presente.') },
    { n: '2', text: T('Débil en medio: la vocal larga se acorta ante un final con consonante o en la forma cortada.') },
    { n: '3', text: T('Débil al final: la vocal final queda breve en la forma cortada.') },
  ],
  notes: [
    { label: T('Hallar la raíz de una ā'), text: T('La forma {قَالَ} sola no dice si su ā viene de {و} o de {ي}. El presente suele mostrarlo: {يَقُولُ} señala a {و}, y {يَسِيرُ} a {ي}.') },
  ],
  examples: [
    { text: 'وَمَنْ يَطْلُبُ يَجِدُ', translit: 'wa-man yaṭlubu yajidu', gloss: T('Y el que busca halla.') },
    { text: 'يَرُدُّ نَفْسِي', translit: 'yaruddu nafsī', gloss: T('Él restaura mi alma.') },
    { text: 'إِذَا سِرْتُ فِي وَادِي ظِلِّ الْمَوْتِ', translit: 'idhā sirtu fī wādī ẓilli l-mawti', gloss: T('Cuando ande en el valle de sombra de muerte.') },
    { text: 'أَنَّهَا رَأَتِ الرَّبَّ', translit: 'annahā raʾati r-rabba', gloss: T('Que ella había visto al Señor.') },
  ],
  tables: [
    { caption: T('Los verbos débiles'), head: [T('Él, pasado'), T('Yo, pasado'), T('Él, presente'), T('Después de {لَمْ}')], rows: [['وَجَدَ (wajada)', 'وَجَدْتُ (wajadtu)', 'يَجِدُ (yajidu)', 'يَجِدْ (yajid)'], ['قَالَ (qāla)', 'قُلْتُ (qultu)', 'يَقُولُ (yaqūlu)', 'يَقُلْ (yaqul)'], ['سَارَ (sāra)', 'سِرْتُ (sirtu)', 'يَسِيرُ (yasīru)', 'يَسِرْ (yasir)'], ['خَافَ (khāfa)', 'خِفْتُ (khiftu)', 'يَخَافُ (yakhāfu)', 'يَخَفْ (yakhaf)'], ['دَعَا (daʿā)', 'دَعَوْتُ (daʿawtu)', 'يَدْعُو (yadʿū)', 'يَدْعُ (yadʿu)'], ['مَشَى (mashā)', 'مَشَيْتُ (mashaytu)', 'يَمْشِي (yamshī)', 'يَمْشِ (yamshi)'], ['بَقِيَ (baqiya)', 'بَقِيتُ (baqītu)', 'يَبْقَى (yabqā)', 'يَبْقَ (yabqa)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el presente de {وَجَدَ}?'), options: [T('يَوْجِدُ'), T('يَجُودُ'), T('يَجِدُ')], answer: 2, explanation: T('La {و} del comienzo desaparece en presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «yo anduve» (verbo {سَارَ}): ___'), answer: 'سرت', hint: T('La vocal larga se acorta ante el final de «yo».'), explanation: T('La ā pasa a i breve: {سِرْتُ}, como en el Salmo 23:4.') },
    { kind: 'choose', prompt: T('¿Cómo queda {يَقُولُ} después de {لَمْ}?'), options: [T('لَمْ يَقُولُ'), T('لَمْ قَالَ'), T('لَمْ يَقُلْ')], answer: 2, explanation: T('La forma cortada pierde la vocal final, y la ū se acorta.') },
    { kind: 'match', prompt: T('Une el pasado con el presente.'), pairs: [{ a: 'دَعَا', b: 'يَدْعُو' }, { a: 'مَشَى', b: 'يَمْشِي' }, { a: 'رَأَى', b: 'يَرَى' }, { a: 'خَافَ', b: 'يَخَافُ' }], answer: [0, 1, 2, 3], explanation: T('El presente deja ver la letra débil que el pasado escondía, o guarda la ā.') },
  ],
};
