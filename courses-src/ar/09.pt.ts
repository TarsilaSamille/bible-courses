import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Os três casos do nome'),
  subtitle: T('النُّورُ، النُّورَ، النُّورِ'),
  section: T('O nome e a frase'),
  bibleRef: ['GEN 1:4-5', 'GEN 1:1'],
  body: C(`A vogal final do nome mostra o papel dele na frase. Chama-se isso de caso, e são três.

## Final u: quem age

O nominativo termina em u. É o caso do sujeito e, na frase sem verbo, também do que se diz dele: {النُّورُ} (an-nūru) «a luz», quando ela age.

## Final a: quem recebe a ação

O acusativo termina em a. É o caso do objeto: em {رَأَى اللهُ النُّورَ} (raʾā llāhu n-nūra) «Deus viu a luz», a luz é o que se vê. Também é o caso do que se diz do sujeito depois de {كَانَ}, e de muitas expressões de tempo.

## Final i: depois de preposição

O genitivo termina em i. Vem depois de preposição, como {فِي} (fī) «em» ou {بَيْنَ} (bayna) «entre»: {بَيْنَ النُّورِ} (bayna n-nūri) «entre a luz». Vem também depois de outro nome, no sentido de «de», tema da próxima lição.

## Com e sem artigo

Com artigo a vogal é simples. Sem artigo ela vem com n: {كِتَابٌ} (kitābun), {كِتَابًا} (kitāban), {كِتَابٍ} (kitābin). No acusativo com n escreve-se um alif de apoio, salvo depois de {ة} e de {اء}: {كَلِمَةً} (kalimatan), {مَسَاءً} (masāʾan).

## Em pausa

No fim da frase, na fala, a vogal breve e o n de un e in costumam cair. O texto impresso os mostra mesmo assim.`),
  vocab: [
    V('نَهَار', 'نهار', '(nahār) dia (a parte clara)'),
    V('فَصَلَ', 'فصل', '(faṣala) separou'),
    V('بَيْنَ', 'بين', '(bayna) entre'),
    V('حَسَن', 'حسن', '(ḥasan) bom, belo'),
    V('قَرَأَ', 'قرأ', '(qaraʾa) leu'),
    V('دَعَا', 'دعا', '(daʿā) chamou'),
    V('وَجْه', 'وجه', '(wajh) rosto, face'),
    V('مَسَاء', 'مساء', '(masāʾ) tarde, anoitecer'),
    V('صَبَاح', 'صباح', '(ṣabāḥ) manhã'),
    V('مَدِينَة', 'مدينة', '(madīna) cidade'),
  ],
  rules: [
    { n: '1', text: T('u: sujeito. a: objeto. i: depois de preposição ou de outro nome.') },
    { n: '2', text: T('Com artigo: u, a, i. Sem artigo: un, an, in.') },
    { n: '3', text: T('O acusativo com n leva um alif escrito: {كِتَابًا}.') },
  ],
  notes: [
    { label: T('Nomes que fogem do quadro'), text: T('Nomes de pessoa como {مَرْيَمُ} (maryamu) não recebem n, e têm só duas formas: {مَرْيَمُ} e {مَرْيَمَ} (maryama). E o plural feminino em {-āt} usa i também no acusativo: {السَّمَاوَاتِ} (as-samāwāti) «os céus», objeto em Gênesis 1:1.') },
  ],
  examples: [
    { text: 'وَرَأَى اللهُ النُّورَ أَنَّهُ حَسَنٌ', translit: 'wa-raʾā llāhu n-nūra annahu ḥasanun', gloss: T('E viu Deus que a luz era boa.') },
    { text: 'وَفَصَلَ اللهُ بَيْنَ النُّورِ وَالظُّلْمَةِ', translit: 'wa-faṣala llāhu bayna n-nūri wa-ẓ-ẓulmati', gloss: T('E Deus separou a luz das trevas.') },
    { text: 'وَدَعَا اللهُ النُّورَ نَهَارًا', translit: 'wa-daʿā llāhu n-nūra nahāran', gloss: T('E Deus chamou à luz dia.') },
  ],
  tables: [
    { caption: T('Os casos de {كِتَاب}'), head: [T('Caso'), T('Com artigo'), T('Sem artigo'), T('Papel')], rows: [[T('nominativo'), 'الْكِتَابُ (al-kitābu)', 'كِتَابٌ (kitābun)', T('sujeito')], [T('acusativo'), 'الْكِتَابَ (al-kitāba)', 'كِتَابًا (kitāban)', T('objeto')], [T('genitivo'), 'الْكِتَابِ (al-kitābi)', 'كِتَابٍ (kitābin)', T('depois de preposição ou nome')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {رَأَى اللهُ النُّورَ}, qual é o papel de {النُّورَ}?'), options: [T('objeto'), T('sujeito'), T('depois de preposição')], answer: 0, explanation: T('O final a marca o objeto. O sujeito é {اللهُ}, com final u.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: {قَرَأْتُ ___} («li um livro»)'), answer: 'كتابا', hint: T('Objeto sem artigo: não esqueça a letra de apoio no fim.'), explanation: T('O objeto indefinido termina em {-an}, escrito com alif: {كِتَابًا}.') },
    { kind: 'choose', prompt: T('Qual está certo para «na casa»?'), options: [T('فِي الْبَيْتِ'), T('فِي الْبَيْتُ'), T('فِي الْبَيْتَ')], answer: 0, explanation: T('Depois de preposição o nome vai para o genitivo, com final i.') },
    { kind: 'match', prompt: T('Ligue a forma ao papel.'), pairs: [{ a: 'الْمَلِكُ', b: T('o rei, sujeito') }, { a: 'الْمَلِكَ', b: T('o rei, objeto') }, { a: 'مَلِكًا', b: T('um rei, objeto') }, { a: 'مِنَ الْمَلِكِ', b: T('do rei, origem') }], answer: [0, 1, 2, 3], explanation: T('O artigo diz se é «o» ou «um»; a vogal final diz o papel.') },
  ],
};
