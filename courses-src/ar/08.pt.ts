import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Verbos essenciais do relato'),
  subtitle: T('كَانَ، قَالَ، جَاءَ، ذَهَبَ'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.10', 'GEN.12.4', 'JHN.20.18'],
  body: C(`Seis verbos carregam boa parte das histórias da Bíblia: {كَانَ} (kāna) «era, estava», {قَالَ} (qāla) «disse», {جَاءَ} (jāʾa) «veio», {ذَهَبَ} (dhahaba) «foi», {رَأَى} (raʾā) «viu», {صَارَ} (ṣāra) «tornou-se».

## Verbos com ā no meio

Em {كَانَ}, {قَالَ}, {جَاءَ} e {صَارَ} a letra do meio da raiz é fraca e virou ā. Diante de final que começa por consoante, a vogal longa encurta e muda: {كُنْتُ} (kuntu) «eu era», {قُلْتُ} (qultu) «eu disse», {جِئْتُ} (jiʾtu) «eu vim». Nas outras formas o ā fica: {كَانَتْ} (kānat) «ela era», {قَالُوا} (qālū) «eles disseram».

{ذَهَبَ} é regular: {ذَهَبْتُ} (dhahabtu) «fui».

## O passado de «ser»

No presente a frase não tem verbo: {هُوَ مَلِكٌ} (huwa malikun) «ele é rei». No passado entra {كَانَ}, e o que se diz do sujeito termina em {-an}: {كَانَ مَلِكًا} (kāna malikan) «ele era rei».

## Vir e ir

O destino leva {إِلَى} (ilā) «para»: {جَاءَ إِلَى الْبَيْتِ} (jāʾa ilā l-bayti) «veio à casa». {جَاءَ} aproxima; {ذَهَبَ} afasta.

## E então

{فَ} (fa) colado ao verbo encadeia o relato: «e então, pois».`),
  vocab: [
    V('كَانَ', 'كان', '(kāna) era, estava'),
    V('قَالَ', 'قال', '(qāla) disse'),
    V('جَاءَ', 'جاء', '(jāʾa) veio'),
    V('ذَهَبَ', 'ذهب', '(dhahaba) foi (ir)'),
    V('رَأَى', 'رأى', '(raʾā) viu'),
    V('صَارَ', 'صار', '(ṣāra) tornou-se'),
    V('أَخْبَرَ', 'أخبر', '(akhbara) informou, contou'),
    V('فَ', 'ف', '(fa) e então'),
    V('كَمَا', 'كما', '(kamā) como'),
    V('رَجُل', 'رجل', '(rajul) homem'),
  ],
  rules: [
    { n: '1', text: T('Antes de {-tu}, {-ta}, {-ti}, {-nā}, o ā encurta: {كُنْتُ}, {قُلْتُ}, {جِئْتُ}.') },
    { n: '2', text: T('«Ser» no presente: sem verbo. No passado: {كَانَ}.') },
    { n: '3', text: T('«Vir para» e «ir para» levam {إِلَى}.') },
  ],
  notes: [
    { label: T('A cor da vogal curta'), text: T('Em {كَانَ} e {قَالَ} a raiz tem {و}, e a vogal curta é u: {قُلْتُ}. Em {جَاءَ} e {صَارَ} a raiz tem {ي}, e a vogal curta é i: {جِئْتُ}.') },
  ],
  examples: [
    { text: 'كَانَ فِي الْعَالَمِ', translit: 'kāna fī l-ʿālami', gloss: T('Ele estava no mundo.') },
    { text: 'فَذَهَبَ أَبْرَامُ كَمَا قَالَ لَهُ الرَّبُّ', translit: 'fa-dhahaba abrāmu kamā qāla lahu r-rabbu', gloss: T('E Abrão foi, como o Senhor lhe tinha dito.') },
    { text: 'فَجَاءَتْ مَرْيَمُ الْمَجْدَلِيَّةُ وَأَخْبَرَتِ التَّلَامِيذَ', translit: 'fa-jāʾat maryamu l-majdaliyyatu wa-akhbarati t-talāmīdha', gloss: T('E Maria Madalena veio e contou aos discípulos.') },
  ],
  tables: [
    { caption: T('O passado dos quatro verbos'), head: [T('Pessoa'), 'كَانَ', 'قَالَ', 'جَاءَ', 'ذَهَبَ'], rows: [[T('ele'), 'كَانَ (kāna)', 'قَالَ (qāla)', 'جَاءَ (jāʾa)', 'ذَهَبَ (dhahaba)'], [T('ela'), 'كَانَتْ (kānat)', 'قَالَتْ (qālat)', 'جَاءَتْ (jāʾat)', 'ذَهَبَتْ (dhahabat)'], [T('tu (homem)'), 'كُنْتَ (kunta)', 'قُلْتَ (qulta)', 'جِئْتَ (jiʾta)', 'ذَهَبْتَ (dhahabta)'], [T('eu'), 'كُنْتُ (kuntu)', 'قُلْتُ (qultu)', 'جِئْتُ (jiʾtu)', 'ذَهَبْتُ (dhahabtu)'], [T('eles'), 'كَانُوا (kānū)', 'قَالُوا (qālū)', 'جَاءُوا (jāʾū)', 'ذَهَبُوا (dhahabū)'], [T('nós'), 'كُنَّا (kunnā)', 'قُلْنَا (qulnā)', 'جِئْنَا (jiʾnā)', 'ذَهَبْنَا (dhahabnā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «eu disse»?'), options: [T('قَالْتُ'), T('قَالَتْ'), T('قُلْتُ')], answer: 2, explanation: T('Antes de {-tu} o ā encurta e vira u. {قَالَتْ} é «ela disse».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «ela veio» com o verbo {جَاءَ}: ___'), answer: 'جاءت', hint: T('O final de «ela» começa por vogal: o ā não muda.'), explanation: T('Com o final {-at} o ā longo fica: {جَاءَتْ}.') },
    { kind: 'choose', prompt: T('Qual frase diz «ele estava no mundo»?'), options: [T('هُوَ فِي الْعَالَمِ'), T('كُنْتُ فِي الْعَالَمِ'), T('كَانَ فِي الْعَالَمِ')], answer: 2, explanation: T('{هُوَ فِي الْعَالَمِ} é presente, «ele está»; {كُنْتُ} é «eu estava».') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'ذَهَبْتُ', b: T('fui') }, { a: 'جَاءُوا', b: T('vieram') }, { a: 'كُنَّا', b: T('éramos') }, { a: 'قَالَتْ', b: T('ela disse') }], answer: [0, 1, 2, 3], explanation: T('Em {كُنَّا} o n da raiz e o n do final se juntam numa shadda.') },
  ],
};
