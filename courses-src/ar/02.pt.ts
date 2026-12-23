import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('As vogais e os outros sinais'),
  subtitle: T('بَ، بُ، بِ، بْ، بّ'),
  section: T('As letras e os sons'),
  bibleRef: ['GEN.1.3', 'PSA.23.1'],
  body: C(`As letras do árabe são sobretudo consoantes. As vogais breves são pequenos sinais em cima ou embaixo da letra. A Bíblia impressa costuma trazer todos; jornais e romances quase não os usam.

## As três vogais

Um traço em cima é a (fatḥa): {بَ} (ba). Um traço embaixo é i (kasra): {بِ} (bi). Um pequeno caracol em cima é u (ḍamma): {بُ} (bu). A vogal se lê depois da letra que a carrega.

O sinal muda a palavra. Com as mesmas letras temos {كَتَبَ} (kataba) «escreveu», {كُتِبَ} (kutiba) «foi escrito» e {كُتُب} (kutub) «livros».

## Vogais longas

Sinal mais letra dá vogal longa: {بَا} (bā), {بِي} (bī), {بُو} (bū). A longa dura cerca do dobro. No fim da palavra, ā às vezes se escreve {ى}: {إِلَى} (ilā) «para, até».

## Sem vogal e com letra dobrada

Um pequeno círculo (sukūn) diz que a letra não tem vogal: {بْ}. Assim nascem os ditongos: {بَيْت} (bayt) «casa», {يَوْم} (yawm) «dia». O sinal {ّ} (shadda) dobra a letra: {رَبّ} (rabb) «senhor».

## Final com n

Dois sinais iguais no fim da palavra se leem com n: {ـٌ} (un), {ـً} (an), {ـٍ} (in). {كِتَابٌ} (kitābun) é «um livro».`),
  vocab: [
    V('كَتَبَ', 'كتب', '(kataba) escreveu'),
    V('كُتُب', 'كتاب', '(kutub) livros'),
    V('إِلَى', 'إلى', '(ilā) para, até'),
    V('فِي', 'في', '(fī) em'),
    V('مَنْ', 'من', '(man) quem'),
    V('مِنْ', 'من', '(min) de'),
    V('قَالَ', 'قال', '(qāla) disse'),
    V('كَانَ', 'كان', '(kāna) era, estava'),
    V('شَيْء', 'شيء', '(shayʾ) coisa'),
    V('لَيْل', 'ليل', '(layl) noite'),
  ],
  rules: [
    { n: '1', text: T('Traço em cima: a. Traço embaixo: i. Caracol em cima: u.') },
    { n: '2', text: T('A vogal longa junta o sinal e uma letra: {ا}, {و} ou {ي}.') },
    { n: '3', text: T('Sinal duplo no fim da palavra acrescenta n: un, an, in.') },
  ],
  notes: [
    { label: T('Ler sem sinais'), text: T('Sem os sinais, {من} pode ser {مَنْ} (man) «quem» ou {مِنْ} (min) «de». O leitor decide pelo contexto. É por isso que vale aprender cada palavra já com suas vogais.') },
  ],
  examples: [
    { text: 'وَقَالَ اللهُ: «لِيَكُنْ نُورٌ»', translit: 'wa-qāla llāhu: li-yakun nūrun', gloss: T('E disse Deus: «Haja luz».') },
    { text: 'الرَّبُّ رَاعِيَّ', translit: 'ar-rabbu rāʿiyya', gloss: T('O Senhor é meu pastor.') },
    { text: 'كَانَ فِي الْعَالَمِ', translit: 'kāna fī l-ʿālami', gloss: T('Ele estava no mundo.') },
  ],
  tables: [
    { caption: T('Os sinais sobre o {ب}'), head: [T('Sinal'), T('Nome'), T('Leitura')], rows: [['بَ', 'fatḥa', 'ba'], ['بِ', 'kasra', 'bi'], ['بُ', 'ḍamma', 'bu'], ['بَا', 'fatḥa + alif', 'bā'], ['بِي', 'kasra + yāʾ', 'bī'], ['بُو', 'ḍamma + wāw', 'bū'], ['بْ', 'sukūn', 'b'], ['بَّ', 'shadda + fatḥa', 'bba'], ['بٌ، بًا، بٍ', 'tanwīn', 'bun, ban, bin']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se lê {كُتُب}?'), options: [T('kataba'), T('kitāb'), T('kutub')], answer: 2, explanation: T('As duas primeiras letras trazem o caracol do u.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva yawm («dia») em árabe: ___'), answer: 'يوم', hint: T('Os sinais não são exigidos; escreva só as letras.'), explanation: T('O ditongo aw se escreve com a letra wāw sem vogal: {يَوْم}.') },
    { kind: 'choose', prompt: T('Qual sinal mostra que a letra não tem vogal?'), options: [T('بُ'), T('بِ'), T('بْ')], answer: 2, explanation: T('O pequeno círculo se chama sukūn, «repouso».') },
    { kind: 'match', prompt: T('Ligue o árabe à leitura.'), pairs: [{ a: 'بَ', b: 'ba' }, { a: 'بُو', b: 'bū' }, { a: 'بِ', b: 'bi' }, { a: 'بٌ', b: 'bun' }], answer: [0, 1, 2, 3], explanation: T('O sinal dá a vogal, a letra depois dele a alonga, e o sinal duplo acrescenta n.') },
  ],
};
