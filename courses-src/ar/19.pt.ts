import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Ordens, pedidos e proibições'),
  subtitle: T('اُكْتُبْ! لَا تَخَفْ!'),
  section: T('O verbo'),
  bibleRef: ['JHN.5.8', 'LUK.1.30', 'MAT.7.7', 'MAT.9.9'],
  body: C(`A ordem nasce da forma cortada do presente, a mesma que vem depois de {لَمْ} (lam).

## Como se forma

No verbo simples, parte-se de {تَكْتُبْ} (taktub) e tira-se o {تَ}. O que sobra começa com duas consoantes, e por isso ganha um alif com vogal: {اُكْتُبْ} (uktub) «escreve!». A vogal do alif é u quando o meio do verbo tem u, e i nos outros casos: {اِسْمَعْ} (ismaʿ) «ouve!», {اِذْهَبْ} (idhhab) «vai!».

A uma mulher acrescenta-se {-ī}: {اُكْتُبِي} (uktubī). A vários homens, {-ū}: {اُكْتُبُوا} (uktubū).

Depois de outra palavra ligada, o alif se escreve e não se diz: {اِمْشِ} (imshi) «anda!», mas {وَامْشِ} (wa-mshi) «e anda!».

## Ordens curtas

Se o que sobra já começa com consoante e vogal, não é preciso alif: {قُلْ} (qul) «dize!», {قُمْ} (qum) «levanta-te!», {كُنْ} (kun) «sê!». Com {-ī} e {-ū} a vogal longa volta: {قُولِي} (qūlī), {قُولُوا} (qūlū).

## Proibir

{لَا} (lā) + forma cortada: {لَا تَخَفْ} (lā takhaf) «não temas!», a um homem; {لَا تَخَافِي} (lā takhāfī), a uma mulher; {لَا تَخَافُوا} (lā takhāfū), a vários.

## «Haja», «venha»

Para a terceira pessoa usa-se {لِ} (li) + forma cortada: {لِيَكُنْ نُورٌ} (li-yakun nūrun) «haja luz».

Para chamar alguém, põe-se {يَا} (yā) antes do nome: {يَا رَبُّ} (yā rabbu) «ó Senhor».`),
  vocab: [
    V('قَامَ', 'قام', '(qāma) levantou-se'),
    V('حَمَلَ', 'حمل', '(ḥamala) carregou'),
    V('مَشَى', 'مشى', '(mashā) andou'),
    V('طَلَبَ', 'طلب', '(ṭalaba) pediu, buscou'),
    V('وَجَدَ', 'وجد', '(wajada) achou'),
    V('خَافَ', 'خاف', '(khāfa) temeu'),
    V('سَرِير', 'سرير', '(sarīr) leito'),
    V('مَرْيَم', 'مريم', '(maryam) Maria'),
    V('نِعْمَة', 'نعمة', '(niʿma) graça'),
    V('يَا', 'يا', '(yā) ó (para chamar)'),
  ],
  rules: [
    { n: '1', text: T('Ordem: forma cortada de «tu», sem {تَ}, com alif se começar por duas consoantes.') },
    { n: '2', text: T('Proibição: {لَا} + forma cortada, com o {تَ}.') },
    { n: '3', text: T('Mulher: {-ī}. Vários: {-ū}.') },
  ],
  notes: [
    { label: T('Dois {لَا} diferentes'), text: T('{لَا تَخَافُ} (lā takhāfu), com u no fim, é informação: «tu não temes». {لَا تَخَفْ}, com a forma cortada, é proibição: «não temas!».') },
  ],
  examples: [
    { text: 'احْمِلْ سَرِيرَكَ وَامْشِ', translit: 'iḥmil sarīraka wa-mshi', gloss: T('Carrega o teu leito e anda.') },
    { text: 'لَا تَخَافِي يَا مَرْيَمُ', translit: 'lā takhāfī yā maryamu', gloss: T('Não temas, Maria.') },
    { text: 'اُطْلُبُوا تَجِدُوا', translit: 'uṭlubū tajidū', gloss: T('Buscai e achareis.') },
    { text: 'فَقَالَ لَهُ: «اتْبَعْنِي»', translit: 'fa-qāla lahu: itbaʿnī', gloss: T('E disse-lhe: «Segue-me».') },
  ],
  tables: [
    { caption: T('A ordem em cinco verbos'), head: [T('Verbo'), T('A um homem'), T('A uma mulher'), T('A vários')], rows: [['كَتَبَ (kataba)', 'اُكْتُبْ (uktub)', 'اُكْتُبِي (uktubī)', 'اُكْتُبُوا (uktubū)'], ['سَمِعَ (samiʿa)', 'اِسْمَعْ (ismaʿ)', 'اِسْمَعِي (ismaʿī)', 'اِسْمَعُوا (ismaʿū)'], ['ذَهَبَ (dhahaba)', 'اِذْهَبْ (idhhab)', 'اِذْهَبِي (idhhabī)', 'اِذْهَبُوا (idhhabū)'], ['قَالَ (qāla)', 'قُلْ (qul)', 'قُولِي (qūlī)', 'قُولُوا (qūlū)'], ['كَانَ (kāna)', 'كُنْ (kun)', 'كُونِي (kūnī)', 'كُونُوا (kūnū)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual forma é a ordem «ouve!», dita a um homem?'), options: [T('يَسْمَعُ'), T('اِسْمَعْ'), T('سَمِعَ')], answer: 1, explanation: T('A ordem tem o alif no lugar do {تَ}. As outras são «ele ouve» e «ele ouviu».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva a ordem «dizei!», a vários homens (verbo {قَالَ}): ___'), answer: 'قولوا', hint: T('A vogal longa é ū, e o final também.'), explanation: T('No plural a vogal longa volta: {قُولُوا}.') },
    { kind: 'choose', prompt: T('Como se diz «não temas!» a uma mulher?'), options: [T('لَا تَخَفْ'), T('لَا تَخَافِي'), T('لَا تَخَافُوا')], answer: 1, explanation: T('O final {-ī} marca a mulher. É o que o anjo diz a Maria em Lucas 1:30.') },
    { kind: 'match', prompt: T('Ligue a ordem ao sentido.'), pairs: [{ a: 'اِذْهَبِي', b: T('vai! (mulher)') }, { a: 'اِذْهَبُوا', b: T('ide!') }, { a: 'لَا تَذْهَبْ', b: T('não vás!') }, { a: 'قُمْ', b: T('levanta-te!') }], answer: [0, 1, 2, 3], explanation: T('O final diz a quem se fala, e {لَا} transforma a ordem em proibição.') },
  ],
};
