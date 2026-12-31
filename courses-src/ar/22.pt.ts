import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Verbos derivados: formas V a X'),
  subtitle: T('تَعَلَّمَ، اِجْتَمَعَ، اِسْتَغْفَرَ'),
  section: T('O verbo'),
  bibleRef: ['MAT.11.29', '1CO.13.4', 'MAT.3.16', 'MAT.18.20', 'PHP.4.13'],
  body: C(`As formas seguintes acrescentam {ت} (t), {ن} (n) ou {ست} (st). Em geral a ação volta para quem age.

## V e VI: {تَ} na frente de II e III

A forma V é a II com {تَ}: {عَلَّمَ} (ʿallama) «ensinou», {تَعَلَّمَ} (taʿallama) «aprendeu», isto é, ensinou a si mesmo. A VI é a III com {تَ}, muitas vezes ação de uns com os outros ou atitude: {تَفَاخَرَ} (tafākhara) «gabou-se».

## VII e VIII: um alif e uma letra

A VII põe {انـ} na frente e lembra o nosso «-se»: {فَتَحَ} (fataḥa) «abriu», {اِنْفَتَحَ} (infataḥa) «abriu-se».

A VIII põe {ت} depois da primeira letra da raiz: {جَمَعَ} (jamaʿa) «juntou», {اِجْتَمَعَ} (ijtamaʿa) «reuniu-se»; {اِعْتَرَفَ} (iʿtarafa) «confessou».

## X: {است}

Muitas vezes é «pedir» ou «procurar ter»: {غَفَرَ} (ghafara) «perdoou», {اِسْتَغْفَرَ} (istaghfara) «pediu perdão». Mas também {اِسْتَطَاعَ} (istaṭāʿa) «pôde, foi capaz» e {اِسْتَيْقَظَ} (istayqaẓa) «despertou».

## O presente

V e VI têm a em todas as vogais do meio: {يَتَعَلَّمُ} (yataʿallamu). VII, VIII e X têm i antes da última letra: {يَجْتَمِعُ} (yajtamiʿu), {يَسْتَغْفِرُ} (yastaghfiru). O alif do começo só ajuda a pronunciar e, na fala, some depois de vogal.

A forma IX é rara e serve quase só para cores.`),
  vocab: [
    V('تَعَلَّمَ', 'تعلم', '(taʿallama) aprendeu'),
    V('تَفَاخَرَ', 'تفاخر', '(tafākhara) gabou-se'),
    V('اِنْفَتَحَ', 'انفتح', '(infataḥa) abriu-se'),
    V('جَمَعَ', 'جمع', '(jamaʿa) juntou'),
    V('اِجْتَمَعَ', 'اجتمع', '(ijtamaʿa) reuniu-se'),
    V('اِعْتَرَفَ', 'اعترف', '(iʿtarafa) confessou'),
    V('غَفَرَ', 'غفر', '(ghafara) perdoou'),
    V('اِسْتَغْفَرَ', 'استغفر', '(istaghfara) pediu perdão'),
    V('اِسْتَطَاعَ', 'استطاع', '(istaṭāʿa) pôde'),
    V('اِسْتَيْقَظَ', 'استيقظ', '(istayqaẓa) despertou'),
  ],
  rules: [
    { n: '1', text: T('V: {تَ} + meio dobrado. VI: {تَ} + ā.') },
    { n: '2', text: T('VII: {انـ} antes da raiz. VIII: {ت} depois da primeira letra. X: {است} antes da raiz.') },
    { n: '3', text: T('O alif inicial de VII, VIII e X cai na fala depois de vogal.') },
  ],
  notes: [
    { label: T('Onde está a raiz'), text: T('Em {اِجْتَمَعَ} o {ت} não é da raiz, que é {ج م ع}. Se um verbo começa com {ا} e tem {ت} na terceira posição, desconfie da forma VIII; mas, se começa com {است}, costuma ser a X.') },
  ],
  examples: [
    { text: 'وَتَعَلَّمُوا مِنِّي', translit: 'wa-taʿallamū minnī', gloss: T('E aprendei de mim.') },
    { text: 'الْمَحَبَّةُ لَا تَتَفَاخَرُ', translit: 'al-maḥabbatu lā tatafākharu', gloss: T('O amor não se gaba.') },
    { text: 'السَّمَاوَاتُ قَدِ انْفَتَحَتْ لَهُ', translit: 'as-samāwātu qadi nfataḥat lahu', gloss: T('Os céus se abriram para ele.') },
    { text: 'أَسْتَطِيعُ كُلَّ شَيْءٍ فِي الْمَسِيحِ', translit: 'astaṭīʿu kulla shayʾin fī l-masīḥi', gloss: T('Tudo posso em Cristo.') },
  ],
  tables: [
    { caption: T('As formas V a X'), head: [T('Forma'), T('Passado'), T('Presente'), T('Sentido')], rows: [['V', 'تَعَلَّمَ (taʿallama)', 'يَتَعَلَّمُ (yataʿallamu)', T('aprender')], ['VI', 'تَفَاخَرَ (tafākhara)', 'يَتَفَاخَرُ (yatafākharu)', T('gabar-se')], ['VII', 'اِنْفَتَحَ (infataḥa)', 'يَنْفَتِحُ (yanfatiḥu)', T('abrir-se')], ['VIII', 'اِجْتَمَعَ (ijtamaʿa)', 'يَجْتَمِعُ (yajtamiʿu)', T('reunir-se')], ['X', 'اِسْتَغْفَرَ (istaghfara)', 'يَسْتَغْفِرُ (yastaghfiru)', T('pedir perdão')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{عَلَّمَ} é «ensinou». O que quer dizer {تَعَلَّمَ}?'), options: [T('fez ensinar'), T('aprendeu'), T('perdoou')], answer: 1, explanation: T('O {تَ} da forma V faz a ação voltar para quem age.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva a forma X de {غَفَرَ} («pediu perdão»): ___'), answer: 'استغفر', hint: T('Três letras entram antes da raiz.'), explanation: T('Com {است} na frente, «perdoar» vira «pedir perdão»: {اِسْتَغْفَرَ}.') },
    { kind: 'choose', prompt: T('Qual é a raiz de {اِجْتَمَعَ}?'), options: [T('ج ت م'), T('ج م ع'), T('ا ج ت')], answer: 1, explanation: T('Na forma VIII o alif e o {ت} são acréscimos.') },
    { kind: 'match', prompt: T('Ligue o verbo simples ao derivado.'), pairs: [{ a: 'فَتَحَ', b: 'اِنْفَتَحَ' }, { a: 'جَمَعَ', b: 'اِجْتَمَعَ' }, { a: 'غَفَرَ', b: 'اِسْتَغْفَرَ' }, { a: 'عَلِمَ', b: 'تَعَلَّمَ' }], answer: [0, 1, 2, 3], explanation: T('As três consoantes da raiz são as mesmas em cada par.') },
  ],
};
