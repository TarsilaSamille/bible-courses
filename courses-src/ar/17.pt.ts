import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('O plural que muda por dentro'),
  subtitle: T('كِتَاب، كُتُب؛ رَجُل، رِجَال'),
  section: T('O nome e a frase'),
  bibleRef: ['JHN.14.2', 'PSA.23.6', 'MAT.10.1', 'JHN.10.27'],
  body: C(`Em inglês, «foot» faz «feet»: a palavra muda por dentro. Em árabe, muitos nomes fazem isso: {كِتَاب} (kitāb), {كُتُب} (kutub) «livros»; {رَجُل} (rajul), {رِجَال} (rijāl) «homens». As consoantes da raiz ficam; as vogais trocam. É o plural quebrado.

## Os moldes

Não há regra que diga de antemão qual plural cada nome tem. Mas os moldes se repetem, e com o tempo o ouvido os reconhece: {قَلْب} (qalb), {قُلُوب} (qulūb) «corações»; {وَلَد} (walad), {أَوْلَاد} (awlād) «filhos»; {مَنْزِل} (manzil), {مَنَازِل} (manāzil) «moradas»; {تِلْمِيذ} (tilmīdh), {تَلَامِيذ} (talāmīdh) «discípulos». Aprenda cada nome com o seu plural.

## Coisas no plural contam como «ela»

Plural de coisas e de animais costuma pedir concordância no feminino singular: {كُتُبٌ جَدِيدَةٌ} (kutubun jadīdatun) «livros novos», {هذِهِ الْكُتُبُ} (hādhihi l-kutubu) «estes livros». Em João 10:27 as ovelhas também: {خِرَافِي تَسْمَعُ} (khirāfī tasmaʿu) «minhas ovelhas ouvem», com o verbo de «ela».

Plural de pessoas pede plural: {رِجَالٌ صَالِحُونَ} (rijālun ṣāliḥūna) «homens bons».

## Os casos

Muitos desses plurais têm as três vogais comuns. Os de molde longo, como {مَنَازِلُ} (manāzilu), não recebem n.`),
  vocab: [
    V('رِجَال', 'رجل', '(rijāl) homens'),
    V('قُلُوب', 'قلب', '(qulūb) corações'),
    V('أَوْلَاد', 'ولد', '(awlād) filhos'),
    V('تَلَامِيذ', 'تلميذ', '(talāmīdh) discípulos'),
    V('مَنَازِل', 'منزل', '(manāzil) moradas'),
    V('أَيَّام', 'يوم', '(ayyām) dias'),
    V('مِيَاه', 'ماء', '(miyāh) águas'),
    V('خِرَاف', 'خروف', '(khirāf) ovelhas'),
    V('كَثِير', 'كثير', '(kathīr) muito, numeroso'),
    V('جَدِيد', 'جديد', '(jadīd) novo'),
  ],
  rules: [
    { n: '1', text: T('No plural quebrado as consoantes ficam e as vogais mudam.') },
    { n: '2', text: T('Plural de coisas ou animais: concordância comum no feminino singular.') },
    { n: '3', text: T('Plural de pessoas: adjetivo no plural.') },
  ],
  notes: [
    { label: T('O alif que se intromete'), text: T('Muitos plurais têm um ā antes da última parte da palavra: {رِجَال}, {مَنَازِل}, {أَوْلَاد}. Quando vir uma palavra desconhecida assim, tire o ā e procure a raiz: ela costuma levar ao singular.') },
  ],
  examples: [
    { text: 'فِي بَيْتِ أَبِي مَنَازِلُ كَثِيرَةٌ', translit: 'fī bayti abī manāzilu kathīratun', gloss: T('Na casa de meu Pai há muitas moradas.') },
    { text: 'كُلَّ أَيَّامِ حَيَاتِي', translit: 'kulla ayyāmi ḥayātī', gloss: T('Todos os dias da minha vida.') },
    { text: 'ثُمَّ دَعَا تَلَامِيذَهُ', translit: 'thumma daʿā talāmīdhahu', gloss: T('Depois ele chamou os seus discípulos.') },
  ],
  tables: [
    { caption: T('Alguns moldes'), head: ['Singular', 'Plural', T('Sentido')], rows: [['كِتَاب (kitāb)', 'كُتُب (kutub)', T('livros')], ['سَبِيل (sabīl)', 'سُبُل (subul)', T('caminhos')], ['بَيْت (bayt)', 'بُيُوت (buyūt)', T('casas')], ['قَلْب (qalb)', 'قُلُوب (qulūb)', T('corações')], ['رَجُل (rajul)', 'رِجَال (rijāl)', T('homens')], ['وَلَد (walad)', 'أَوْلَاد (awlād)', T('filhos')], ['غُصْن (ghuṣn)', 'أَغْصَان (aghṣān)', T('ramos')], ['مَنْزِل (manzil)', 'مَنَازِل (manāzil)', T('moradas')], ['رَغِيف (raghīf)', 'أَرْغِفَة (arghifa)', T('pães')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {كِتَاب}?'), options: [T('كِتَابَانِ'), T('كِتَابُونَ'), T('كُتُب')], answer: 2, explanation: T('As vogais mudam para u, u. {كِتَابَانِ} é «dois livros».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o plural de {رَجُل} («homens»): ___'), answer: 'رجال', hint: T('As três consoantes ficam, e entra um ā antes da última.'), explanation: T('Singular {رَجُل}, plural {رِجَال}.') },
    { kind: 'choose', prompt: T('Como se diz «livros novos»?'), options: [T('كُتُبٌ جَدِيدٌ'), T('كُتُبٌ جَدِيدُونَ'), T('كُتُبٌ جَدِيدَةٌ')], answer: 2, explanation: T('Livros são coisas: o adjetivo vai para o feminino singular.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'قَلْب', b: 'قُلُوب' }, { a: 'وَلَد', b: 'أَوْلَاد' }, { a: 'مَنْزِل', b: 'مَنَازِل' }, { a: 'يَوْم', b: 'أَيَّام' }], answer: [0, 1, 2, 3], explanation: T('As consoantes da raiz ajudam a reconhecer o par.') },
  ],
};
