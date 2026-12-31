import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbos com letra fraca'),
  subtitle: T('وَجَدَ، سَارَ، دَعَا'),
  section: T('O verbo'),
  bibleRef: ['MAT.7.8', 'PSA.23.3-4', 'JHN.20.18'],
  body: C(`{و} e {ي} são letras fracas: dentro da raiz elas viram vogal ou somem. São poucos tipos, e cada um tem seu jeito.

## Fraca no começo

{وَجَدَ} (wajada) «achou» perde o {و} no presente: {يَجِدُ} (yajidu).

## Fraca no meio

No passado há um ā; no presente volta ū, ī ou ā: {قَالَ} (qāla), {يَقُولُ} (yaqūlu); {سَارَ} (sāra) «andou», {يَسِيرُ} (yasīru); {خَافَ} (khāfa) «temeu», {يَخَافُ} (yakhāfu). Diante de final com consoante, a vogal encurta: {سِرْتُ} (sirtu) «andei». O mesmo na forma cortada: {لَمْ يَقُلْ} (lam yaqul).

## Fraca no fim

{دَعَا} (daʿā) «chamou», {يَدْعُو} (yadʿū); {مَشَى} (mashā) «andou», {يَمْشِي} (yamshī); {بَقِيَ} (baqiya) «ficou», {يَبْقَى} (yabqā). Na primeira pessoa a letra reaparece: {دَعَوْتُ} (daʿawtu). Na forma cortada a vogal final fica breve: {لَمْ يَدْعُ} (lam yadʿu).

Diante de {-at} «ela», o ā do fim cai: de {رَأَى} (raʾā) «viu» vem {رَأَتْ} (raʾat) «ela viu». Esse verbo perde também a hamza no presente: {يَرَى} (yarā).

## Duas letras iguais

Não é fraqueza, mas também muda: {رَدَّ} (radda) «devolveu», {يَرُدُّ} (yaruddu). Diante de final com consoante as duas se separam: {رَدَدْتُ} (radadtu).`),
  vocab: [
    V('وَجَدَ', 'وجد', '(wajada) achou'),
    V('سَارَ', 'سار', '(sāra) andou, seguiu caminho'),
    V('خَافَ', 'خاف', '(khāfa) temeu'),
    V('بَاعَ', 'باع', '(bāʿa) vendeu'),
    V('دَعَا', 'دعا', '(daʿā) chamou'),
    V('مَشَى', 'مشى', '(mashā) andou'),
    V('بَقِيَ', 'بقي', '(baqiya) ficou'),
    V('رَأَى', 'رأى', '(raʾā) viu'),
    V('رَدَّ', 'رد', '(radda) devolveu'),
    V('وَادٍ', 'واد', '(wādin) vale'),
  ],
  rules: [
    { n: '1', text: T('{و} no começo: costuma sumir no presente.') },
    { n: '2', text: T('Fraca no meio: a vogal longa encurta antes de final com consoante ou na forma cortada.') },
    { n: '3', text: T('Fraca no fim: a vogal final fica breve na forma cortada.') },
  ],
  notes: [
    { label: T('Achar a raiz de um ā'), text: T('A forma {قَالَ} sozinha não diz se o seu ā vem de {و} ou de {ي}. O presente costuma mostrar: {يَقُولُ} aponta para {و}, e {يَسِيرُ} para {ي}.') },
  ],
  examples: [
    { text: 'وَمَنْ يَطْلُبُ يَجِدُ', translit: 'wa-man yaṭlubu yajidu', gloss: T('E quem busca acha.') },
    { text: 'يَرُدُّ نَفْسِي', translit: 'yaruddu nafsī', gloss: T('Ele restaura a minha alma.') },
    { text: 'إِذَا سِرْتُ فِي وَادِي ظِلِّ الْمَوْتِ', translit: 'idhā sirtu fī wādī ẓilli l-mawti', gloss: T('Quando eu andar no vale da sombra da morte.') },
    { text: 'أَنَّهَا رَأَتِ الرَّبَّ', translit: 'annahā raʾati r-rabba', gloss: T('Que ela tinha visto o Senhor.') },
  ],
  tables: [
    { caption: T('Os verbos fracos'), head: [T('Ele, passado'), T('Eu, passado'), T('Ele, presente'), T('Depois de {لَمْ}')], rows: [['وَجَدَ (wajada)', 'وَجَدْتُ (wajadtu)', 'يَجِدُ (yajidu)', 'يَجِدْ (yajid)'], ['قَالَ (qāla)', 'قُلْتُ (qultu)', 'يَقُولُ (yaqūlu)', 'يَقُلْ (yaqul)'], ['سَارَ (sāra)', 'سِرْتُ (sirtu)', 'يَسِيرُ (yasīru)', 'يَسِرْ (yasir)'], ['خَافَ (khāfa)', 'خِفْتُ (khiftu)', 'يَخَافُ (yakhāfu)', 'يَخَفْ (yakhaf)'], ['دَعَا (daʿā)', 'دَعَوْتُ (daʿawtu)', 'يَدْعُو (yadʿū)', 'يَدْعُ (yadʿu)'], ['مَشَى (mashā)', 'مَشَيْتُ (mashaytu)', 'يَمْشِي (yamshī)', 'يَمْشِ (yamshi)'], ['بَقِيَ (baqiya)', 'بَقِيتُ (baqītu)', 'يَبْقَى (yabqā)', 'يَبْقَ (yabqa)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o presente de {وَجَدَ}?'), options: [T('يَوْجِدُ'), T('يَجُودُ'), T('يَجِدُ')], answer: 2, explanation: T('O {و} do começo some no presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «eu andei» (verbo {سَارَ}): ___'), answer: 'سرت', hint: T('A vogal longa encurta antes do final de «eu».'), explanation: T('O ā vira i breve: {سِرْتُ}, como no Salmo 23:4.') },
    { kind: 'choose', prompt: T('Como fica {يَقُولُ} depois de {لَمْ}?'), options: [T('لَمْ يَقُولُ'), T('لَمْ قَالَ'), T('لَمْ يَقُلْ')], answer: 2, explanation: T('A forma cortada perde a vogal final, e o ū encurta.') },
    { kind: 'match', prompt: T('Ligue o passado ao presente.'), pairs: [{ a: 'دَعَا', b: 'يَدْعُو' }, { a: 'مَشَى', b: 'يَمْشِي' }, { a: 'رَأَى', b: 'يَرَى' }, { a: 'خَافَ', b: 'يَخَافُ' }], answer: [0, 1, 2, 3], explanation: T('O presente deixa ver a letra fraca que o passado escondia, ou guarda o ā.') },
  ],
};
