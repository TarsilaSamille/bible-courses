import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Ter, estar junto e outras relações'),
  subtitle: T('لِ، بِ، عِنْدَ، بَيْنَ'),
  section: T('As palavras pequenas'),
  bibleRef: ['PSA.24.1', 'MAT.14.17', 'JHN.1.14', 'MAT.6.13'],
  body: C(`Algumas palavras de relação têm uma letra só e se colam ao nome seguinte. Outras são nomes antigos de lugar, com final a.

## {لِ}: para, de quem é

{لِ} (li) marca o dono ou o destinatário. Com o artigo, o alif cai: {لِلرَّبِّ} (li-r-rabbi) «do Senhor, ao Senhor». Com pronome a vogal vira a: {لَهُ} (lahu) «dele», {لَكَ} (laka) «teu»; mas {لِي} (lī) «meu».

## Dizer «ter»

O árabe não usa um verbo «ter» como o nosso. Diz «a ele há»: {لَهُ ابْنٌ} (lahu bnun) «ele tem um filho», {لِي كِتَابٌ} (lī kitābun) «tenho um livro». A coisa possuída é o sujeito, com final u. No passado entra {كَانَ}: {كَانَ لَهُ ابْنٌ} (kāna lahu bnun) «ele tinha um filho».

## {بِ}: com, por meio de

{بِ} (bi) indica o meio ou o contato: {بِاسْمِي} (bi-smī) «em meu nome», {بِالْحَقِّ} (bi-l-ḥaqqi) «com a verdade».

## Lugar e tempo

{عِنْدَ} (ʿinda) é «junto de» e também «ter consigo»: {عِنْدَنَا} (ʿindanā) «temos aqui». {بَيْنَ} (bayna) é «entre», {قَبْلَ} (qabla) «antes de», {بَعْدَ} (baʿda) «depois de», {تَحْتَ} (taḥta) «debaixo de», {فَوْقَ} (fawqa) «acima de», {أَمَامَ} (amāma) «diante de». O nome que vem depois delas vai para o genitivo.`),
  vocab: [
    V('لِ', 'ل', '(li) para, de'),
    V('بِ', 'ب', '(bi) com, por, em'),
    V('عِنْدَ', 'عند', '(ʿinda) junto de'),
    V('بَيْنَ', 'بين', '(bayna) entre'),
    V('قَبْلَ', 'قبل', '(qabla) antes de'),
    V('بَعْدَ', 'بعد', '(baʿda) depois de'),
    V('تَحْتَ', 'تحت', '(taḥta) debaixo de'),
    V('فَوْقَ', 'فوق', '(fawqa) acima de'),
    V('أَمَامَ', 'أمام', '(amāma) diante de'),
    V('جَسَد', 'جسد', '(jasad) corpo, carne'),
  ],
  rules: [
    { n: '1', text: T('{لِ} + {ال} se escreve {لِلْ}, sem alif.') },
    { n: '2', text: T('«Ter» é {لِ} ou {عِنْدَ} + dono, e a coisa possuída fica no nominativo.') },
    { n: '3', text: T('Antes de pronome, {لِ} vira {لَ}, menos em {لِي}.') },
  ],
  notes: [
    { label: T('«Entre» com pronome'), text: T('{بَيْنَ} se cola ao pronome: {بَيْنَنَا} (baynanā) «entre nós», como em João 1:14. Com dois pronomes a palavra se repete: {بَيْنِي وَبَيْنَكَ} (baynī wa-baynaka) «entre mim e ti».') },
  ],
  examples: [
    { text: 'لِلرَّبِّ الْأَرْضُ وَمِلْؤُهَا', translit: 'li-r-rabbi l-arḍu wa-milʾuhā', gloss: T('Do Senhor é a terra e o que a enche.') },
    { text: 'لَيْسَ عِنْدَنَا ههُنَا إِلَّا خَمْسَةُ أَرْغِفَةٍ وَسَمَكَتَانِ', translit: 'laysa ʿindanā hāhunā illā khamsatu arghifatin wa-samakatāni', gloss: T('Não temos aqui senão cinco pães e dois peixes.') },
    { text: 'وَالْكَلِمَةُ صَارَ جَسَدًا وَحَلَّ بَيْنَنَا', translit: 'wa-l-kalimatu ṣāra jasadan wa-ḥalla baynanā', gloss: T('E o Verbo se fez carne e habitou entre nós.') },
    { text: 'لِأَنَّ لَكَ الْمُلْكَ', translit: 'li-anna laka l-mulka', gloss: T('Porque teu é o reino.') },
  ],
  tables: [
    { caption: T('«Ter» com {لِ}'), head: [T('Dono'), T('Tem um livro')], rows: [[T('eu'), 'لِي كِتَابٌ (lī kitābun)'], [T('tu (homem)'), 'لَكَ كِتَابٌ (laka kitābun)'], [T('ele'), 'لَهُ كِتَابٌ (lahu kitābun)'], [T('ela'), 'لَهَا كِتَابٌ (lahā kitābun)'], [T('nós'), 'لَنَا كِتَابٌ (lanā kitābun)'], [T('eles'), 'لَهُمْ كِتَابٌ (lahum kitābun)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se escreve «ao Senhor»?'), options: [T('لِلرَّبِّ'), T('لِالرَّبِّ'), T('لِلرَّبُّ')], answer: 0, explanation: T('O alif do artigo some depois de {لِ}, e o nome termina em i.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {لِ} + «ele»: «___ ابْنٌ» («ele tem um filho»)'), answer: 'له', hint: T('Uma palavra só: a preposição com o pronome colado.'), explanation: T('Diante de pronome {لِ} tem a: {لَهُ}. «Um filho» é o sujeito.') },
    { kind: 'choose', prompt: T('Em {لِي كِتَابٌ}, por que a última palavra termina em un?'), options: [T('Porque «livro» é o sujeito'), T('Porque vem depois de preposição'), T('Porque «livro» é o objeto')], answer: 0, explanation: T('A frase diz «a mim há um livro»: o livro é o sujeito, no nominativo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'قَبْلَ', b: T('antes de') }, { a: 'بَعْدَ', b: T('depois de') }, { a: 'تَحْتَ', b: T('debaixo de') }, { a: 'فَوْقَ', b: T('acima de') }], answer: [0, 1, 2, 3], explanation: T('São dois pares de opostos: um de tempo, outro de lugar.') },
  ],
};
