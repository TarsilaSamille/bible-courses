import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('As 28 letras e como se ligam'),
  subtitle: T('ا ب ت ث ج ح خ'),
  section: T('As letras e os sons'),
  bibleRef: ['JHN.11.35', 'JHN.4.24', 'JHN.8.12'],
  body: C(`O árabe se escreve da direita para a esquerda. São 28 letras, e não há maiúsculas. O nome entre parênteses, em letras latinas, mostra como cada palavra soa: {نُور} (nūr) «luz», {بَاب} (bāb) «porta».

## Cada letra tem formas

Dentro da palavra as letras se dão as mãos, como na nossa letra cursiva. Por isso a mesma letra muda um pouco no começo, no meio e no fim. O {ب} (b) sozinho tem uma cauda comprida; no começo da palavra sobra só o dente com o ponto: {بـ}.

## Os pontos

Muitas letras têm o mesmo corpo e se distinguem pelos pontos. {ب} (b) tem um ponto embaixo, {ت} (t) tem dois em cima, {ث} (th) tem três em cima. O mesmo vale para {ج} (j), {ح} (ḥ) e {خ} (kh).

## Seis que soltam a mão

{ا}, {د}, {ذ}, {ر}, {ز} e {و} se ligam à letra anterior, mas não à seguinte. Depois delas a próxima letra recomeça. Em {نُور}, o {ن} toca o {و}, e o {ر} fica separado.

## Três letras longas

{ا}, {و} e {ي} também servem para escrever as vogais longas ā, ū e ī. As vogais breves são sinais fora da linha, tema da próxima lição.`),
  vocab: [
    V('نُور', 'نور', '(nūr) luz'),
    V('بَاب', 'باب', '(bāb) porta'),
    V('بَيْت', 'بيت', '(bayt) casa'),
    V('كِتَاب', 'كتاب', '(kitāb) livro'),
    V('رَبّ', 'رب', '(rabb) senhor'),
    V('سَلَام', 'سلام', '(salām) paz'),
    V('يَوْم', 'يوم', '(yawm) dia'),
    V('رُوح', 'روح', '(rūḥ) espírito'),
    V('عَالَم', 'عالم', '(ʿālam) mundo'),
    V('يَسُوع', 'يسوع', '(yasūʿ) Jesus'),
  ],
  rules: [
    { n: '1', text: T('Lê-se da direita para a esquerda.') },
    { n: '2', text: T('{ا}, {د}, {ذ}, {ر}, {ز} e {و} não se ligam à letra seguinte.') },
    { n: '3', text: T('Os pontos fazem parte da letra: trocar o ponto troca a letra.') },
  ],
  notes: [
    { label: T('Duas letras numa só peça'), text: T('{ل} (l) seguido de {ا} (ā) se escreve numa peça especial: {لا} (lā), a palavra «não». Você a vê também dentro de {سَلَام} (salām) «paz».') },
  ],
  examples: [
    { text: 'بَكَى يَسُوعُ.', translit: 'bakā yasūʿu.', gloss: T('Jesus chorou.') },
    { text: 'اللهُ رُوحٌ', translit: 'Allāhu rūḥun', gloss: T('Deus é espírito.') },
    { text: 'أَنَا هُوَ نُورُ الْعَالَمِ', translit: 'anā huwa nūru l-ʿālami', gloss: T('Eu sou a luz do mundo.') },
  ],
  tables: [
    { caption: T('As letras na ordem do alfabeto'), head: [T('Letra'), T('Som'), T('Nome'), T('Começo'), T('Meio'), T('Fim')], rows: [['ا', 'ā', 'alif', 'ا', 'ـا', 'ـا'], ['ب', 'b', 'bāʾ', 'بـ', 'ـبـ', 'ـب'], ['ت', 't', 'tāʾ', 'تـ', 'ـتـ', 'ـت'], ['ث', 'th', 'thāʾ', 'ثـ', 'ـثـ', 'ـث'], ['ج', 'j', 'jīm', 'جـ', 'ـجـ', 'ـج'], ['ح', 'ḥ', 'ḥāʾ', 'حـ', 'ـحـ', 'ـح'], ['خ', 'kh', 'khāʾ', 'خـ', 'ـخـ', 'ـخ'], ['د', 'd', 'dāl', 'د', 'ـد', 'ـد'], ['ذ', 'dh', 'dhāl', 'ذ', 'ـذ', 'ـذ'], ['ر', 'r', 'rāʾ', 'ر', 'ـر', 'ـر'], ['ز', 'z', 'zāy', 'ز', 'ـز', 'ـز'], ['س', 's', 'sīn', 'سـ', 'ـسـ', 'ـس'], ['ش', 'sh', 'shīn', 'شـ', 'ـشـ', 'ـش'], ['ص', 'ṣ', 'ṣād', 'صـ', 'ـصـ', 'ـص'], ['ض', 'ḍ', 'ḍād', 'ضـ', 'ـضـ', 'ـض'], ['ط', 'ṭ', 'ṭāʾ', 'طـ', 'ـطـ', 'ـط'], ['ظ', 'ẓ', 'ẓāʾ', 'ظـ', 'ـظـ', 'ـظ'], ['ع', 'ʿ', 'ʿayn', 'عـ', 'ـعـ', 'ـع'], ['غ', 'gh', 'ghayn', 'غـ', 'ـغـ', 'ـغ'], ['ف', 'f', 'fāʾ', 'فـ', 'ـفـ', 'ـف'], ['ق', 'q', 'qāf', 'قـ', 'ـقـ', 'ـق'], ['ك', 'k', 'kāf', 'كـ', 'ـكـ', 'ـك'], ['ل', 'l', 'lām', 'لـ', 'ـلـ', 'ـل'], ['م', 'm', 'mīm', 'مـ', 'ـمـ', 'ـم'], ['ن', 'n', 'nūn', 'نـ', 'ـنـ', 'ـن'], ['ه', 'h', 'hāʾ', 'هـ', 'ـهـ', 'ـه'], ['و', 'w, ū', 'wāw', 'و', 'ـو', 'ـو'], ['ي', 'y, ī', 'yāʾ', 'يـ', 'ـيـ', 'ـي']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destas letras não se liga à seguinte?'), options: [T('ب'), T('د'), T('س')], answer: 1, explanation: T('{د} é uma das seis letras que soltam a mão: {ا}, {د}, {ذ}, {ر}, {ز}, {و}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «porta» (bāb) em árabe: ___'), answer: 'باب', hint: T('Três letras; a vogal longa também se escreve.'), explanation: T('O som ā se escreve com alif, e o alif não se liga à letra que vem depois.') },
    { kind: 'choose', prompt: T('Qual letra tem três pontos em cima?'), options: [T('ت'), T('ث'), T('ب')], answer: 1, explanation: T('{ث} (th) tem três pontos em cima; {ت} (t) tem dois; {ب} (b) tem um embaixo.') },
    { kind: 'match', prompt: T('Ligue a letra ao som.'), pairs: [{ a: 'ن', b: 'n' }, { a: 'ر', b: 'r' }, { a: 'م', b: 'm' }, { a: 'ك', b: 'k' }], answer: [0, 1, 2, 3], explanation: T('Cada uma destas quatro letras tem um som só, e a transcrição usa um só sinal para ele.') },
  ],
};
