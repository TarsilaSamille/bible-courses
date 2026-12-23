import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O passado: كَتَبَ'),
  subtitle: T('كَتَبَ، كَتَبَتْ، كَتَبْتُ'),
  section: T('O verbo'),
  bibleRef: ['GEN.1.1', 'JHN.19.22', 'MAT.14.20'],
  body: C(`Quase toda palavra árabe nasce de uma raiz de três consoantes. De {ك ت ب} vêm {كَتَبَ} (kataba) «escreveu», {كِتَاب} (kitāb) «livro», {كَاتِب} (kātib) «escritor» e {مَكْتُوب} (maktūb) «escrito». O dicionário dá o verbo na forma «ele, no passado», porque é a mais curta.

## A pessoa vai no fim

No passado, o final diz quem agiu: {كَتَبْتُ} (katabtu) «escrevi», {كَتَبْتَ} (katabta) «escreveste» (homem), {كَتَبْتِ} (katabti) (mulher), {كَتَبَتْ} (katabat) «ela escreveu», {كَتَبْنَا} (katabnā) «escrevemos», {كَتَبُوا} (katabū) «eles escreveram». O pronome não é necessário.

O alif no fim de {كَتَبُوا} se escreve e não se lê.

## A vogal do meio

Ela pode ser a, i ou, mais raramente, u: {كَتَبَ}, mas {سَمِعَ} (samiʿa) «ouviu». Aprende-se com o verbo.

## Verbo antes do sujeito

A ordem mais comum na Bíblia é verbo, sujeito, objeto. Com o verbo na frente, ele fica no singular mesmo que o sujeito seja plural: {سَمِعَ التَّلَامِيذُ} (samiʿa t-talāmīdhu) «os discípulos ouviram». Se o sujeito vem antes, o verbo concorda em número: {التَّلَامِيذُ سَمِعُوا} (at-talāmīdhu samiʿū).

## قَدْ

{قَدْ} (qad) antes do passado confirma que o fato já se cumpriu: «já», ou nada na tradução.`),
  vocab: [
    V('خَلَقَ', 'خلق', '(khalaqa) criou'),
    V('أَكَلَ', 'أكل', '(akala) comeu'),
    V('شَبِعَ', 'شبع', '(shabiʿa) fartou-se'),
    V('سَمِعَ', 'سمع', '(samiʿa) ouviu'),
    V('أَخَذَ', 'أخذ', '(akhadha) tomou'),
    V('فَتَحَ', 'فتح', '(fataḥa) abriu'),
    V('عَرَفَ', 'عرف', '(ʿarafa) conheceu'),
    V('تِلْمِيذ', 'تلميذ', '(tilmīdh) discípulo'),
    V('جَمِيع', 'جميع', '(jamīʿ) todos'),
    V('قَدْ', 'قد', '(qad) já (antes do verbo)'),
  ],
  rules: [
    { n: '1', text: T('«Eu» {-tu}, «tu» {-ta} ou {-ti}, «ela» {-at}, «nós» {-nā}, «eles» {-ū}.') },
    { n: '2', text: T('Verbo antes do sujeito: singular. Sujeito antes do verbo: concordam em número.') },
    { n: '3', text: T('A forma do dicionário é «ele», no passado: {كَتَبَ}.') },
  ],
  notes: [
    { label: T('Um só verso, duas concordâncias'), text: T('Mateus 14:20 diz {فَأَكَلَ الْجَمِيعُ وَشَبِعُوا} (fa-akala l-jamīʿu wa-shabiʿū). O primeiro verbo vem antes do sujeito e fica no singular; o segundo vem depois e vai para o plural.') },
  ],
  examples: [
    { text: 'فِي الْبَدْءِ خَلَقَ اللهُ السَّمَاوَاتِ وَالْأَرْضَ', translit: 'fī l-badʾi khalaqa llāhu s-samāwāti wa-l-arḍa', gloss: T('No princípio criou Deus os céus e a terra.') },
    { text: 'مَا كَتَبْتُ قَدْ كَتَبْتُ', translit: 'mā katabtu qad katabtu', gloss: T('O que escrevi, escrevi.') },
    { text: 'فَأَكَلَ الْجَمِيعُ وَشَبِعُوا', translit: 'fa-akala l-jamīʿu wa-shabiʿū', gloss: T('Todos comeram e se fartaram.') },
  ],
  tables: [
    { caption: T('كَتَبَ «escrever» no passado'), head: [T('Pessoa'), 'Singular', T('Dual'), 'Plural'], rows: [[T('ele, eles'), 'كَتَبَ (kataba)', 'كَتَبَا (katabā)', 'كَتَبُوا (katabū)'], [T('ela, elas'), 'كَتَبَتْ (katabat)', 'كَتَبَتَا (katabatā)', 'كَتَبْنَ (katabna)'], [T('tu, vós (homens)'), 'كَتَبْتَ (katabta)', 'كَتَبْتُمَا (katabtumā)', 'كَتَبْتُمْ (katabtum)'], [T('tu, vós (mulheres)'), 'كَتَبْتِ (katabti)', 'كَتَبْتُمَا (katabtumā)', 'كَتَبْتُنَّ (katabtunna)'], [T('eu, nós'), 'كَتَبْتُ (katabtu)', '–', 'كَتَبْنَا (katabnā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual forma quer dizer «ela escreveu»?'), options: [T('كَتَبْتُ'), T('كَتَبَتْ'), T('كَتَبْتَ')], answer: 1, explanation: T('O final de «ela» é {-at}: a vogal vem antes do t. Em {-tu} e {-ta} ela vem depois.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «nós escrevemos» no passado (verbo {كَتَبَ}): ___'), answer: 'كتبنا', hint: T('O final de «nós» é -nā.'), explanation: T('Tira-se o a final e põe-se o final de «nós»: {كَتَبْنَا}.') },
    { kind: 'choose', prompt: T('Verbo na frente: como se diz «os discípulos ouviram»?'), options: [T('سَمِعُوا التَّلَامِيذُ'), T('سَمِعَ التَّلَامِيذُ'), T('سَمِعْنَا التَّلَامِيذُ')], answer: 1, explanation: T('Antes do sujeito o verbo fica no singular. O plural só aparece quando o sujeito vem primeiro.') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'كَتَبُوا', b: T('eles') }, { a: 'كَتَبْنَا', b: T('nós') }, { a: 'كَتَبْتِ', b: T('tu (mulher)') }, { a: 'كَتَبَ', b: T('ele') }], answer: [0, 1, 2, 3], explanation: T('O final do verbo já diz quem agiu.') },
  ],
};
