import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('«A casa do Senhor»: dois nomes juntos'),
  subtitle: T('بَيْتُ الرَّبِّ، كِتَابِي'),
  section: T('O nome e a frase'),
  bibleRef: ['GEN.1.2', 'JHN.6.35', 'PSA.119.105', 'JHN.17.17'],
  body: C(`Para dizer «de», o árabe põe dois nomes lado a lado: {بَيْتُ الرَّبِّ} (baytu r-rabbi) «a casa do Senhor». Os gramáticos chamam isso de iḍāfa, «junção».

## Três regras

O primeiro nome não leva artigo nem n final. O segundo vai para o genitivo, com final i. E é o segundo que decide se o conjunto é definido: {كِتَابُ مَلِكٍ} (kitābu malikin) «um livro de um rei», mas {مَلِكُ الْأَرْضِ} (maliku l-arḍi) «o rei da terra».

O primeiro nome muda de caso conforme a frase: u, a ou i. Nada pode entrar entre os dois, nem adjetivo.

A corrente pode crescer: {بَابُ بَيْتِ الْمَلِكِ} (bābu bayti l-maliki) «a porta da casa do rei».

## Meu, teu, dele

O possuidor pode ser um pronome colado ao nome: {كِتَابِي} (kitābī) «meu livro», {كِتَابُكَ} (kitābuka) «teu livro», {كِتَابُهُ} (kitābuhu) «o livro dele». O final {-ī} «meu» engole a vogal do caso. Depois de i, {-hu} soa {-hi}: {فِي بَيْتِهِ} (fī baytihi) «na casa dele».

A letra {ة} vira {ت} antes do pronome: {كَلِمَة} (kalima), {كَلِمَتُهُ} (kalimatuhu) «a palavra dele».

## Pai e irmão

{أَب} (ab) «pai» e {أَخ} (akh) «irmão» alongam a vogal do caso nessa junção: {أَبُو} (abū), {أَبَا} (abā), {أَبِي} (abī). Por isso o Pai-Nosso começa com {أَبَانَا} (abānā).`),
  vocab: [
    V('رَبّ', 'رب', '(rabb) senhor'),
    V('أَخ', 'أخ', '(akh) irmão'),
    V('سِرَاج', 'سراج', '(sirāj) lâmpada'),
    V('رِجْل', 'رجل', '(rijl) pé'),
    V('كَلَام', 'كلام', '(kalām) palavras, fala'),
    V('سَبِيل', 'سبيل', '(sabīl) caminho'),
    V('اسْم', 'اسم', '(ism) nome'),
    V('مَلَكُوت', 'ملكوت', '(malakūt) reino'),
    V('مَجْد', 'مجد', '(majd) glória'),
    V('حَقّ', 'حق', '(ḥaqq) verdade'),
  ],
  rules: [
    { n: '1', text: T('Primeiro nome: sem artigo e sem n. Segundo nome: genitivo.') },
    { n: '2', text: T('O segundo nome decide se o conjunto é definido.') },
    { n: '3', text: T('Com pronome, {ة} vira {ت}: {كَلِمَة}, {كَلِمَتُهُ}.') },
  ],
  notes: [
    { label: T('Possessivo e artigo não combinam'), text: T('{كِتَابِي} já é definido, e por isso não recebe {ال}. Em português se diz «o meu livro»; em árabe, só {كِتَابِي}.') },
  ],
  examples: [
    { text: 'وَرُوحُ اللهِ يَرِفُّ عَلَى وَجْهِ الْمِيَاهِ', translit: 'wa-rūḥu llāhi yariffu ʿalā wajhi l-miyāhi', gloss: T('E o Espírito de Deus pairava sobre a face das águas.') },
    { text: 'سِرَاجٌ لِرِجْلِي كَلَامُكَ وَنُورٌ لِسَبِيلِي', translit: 'sirājun li-rijlī kalāmuka wa-nūrun li-sabīlī', gloss: T('Lâmpada para o meu pé é a tua palavra, e luz para o meu caminho.') },
    { text: 'أَنَا هُوَ خُبْزُ الْحَيَاةِ', translit: 'anā huwa khubzu l-ḥayāti', gloss: T('Eu sou o pão da vida.') },
  ],
  tables: [
    { caption: T('Os pronomes colados'), head: [T('Dono'), T('Final'), T('Exemplo')], rows: [[T('eu'), '{-ī}', 'كِتَابِي (kitābī)'], [T('tu (homem)'), '{-ka}', 'كِتَابُكَ (kitābuka)'], [T('tu (mulher)'), '{-ki}', 'كِتَابُكِ (kitābuki)'], [T('ele'), '{-hu}', 'كِتَابُهُ (kitābuhu)'], [T('ela'), '{-hā}', 'كِتَابُهَا (kitābuhā)'], [T('nós'), '{-nā}', 'كِتَابُنَا (kitābunā)'], [T('vós'), '{-kum}', 'كِتَابُكُمْ (kitābukum)'], [T('eles'), '{-hum}', 'كِتَابُهُمْ (kitābuhum)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «o espírito de Deus»?'), options: [T('الرُّوحُ اللهِ'), T('رُوحُ اللهِ'), T('رُوحٌ اللهُ')], answer: 1, explanation: T('O primeiro nome não leva artigo nem n, e o segundo termina em i.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «minha palavra», a partir de {كَلِمَة}: ___'), answer: 'كلمتي', hint: T('A letra final do feminino muda antes do pronome.'), explanation: T('{ة} vira {ت} e recebe {-ī}: {كَلِمَتِي}.') },
    { kind: 'choose', prompt: T('Por que {بَيْتُ الرَّبِّ} quer dizer «a casa», e não «uma casa»?'), options: [T('O primeiro nome termina em u'), T('O segundo nome é definido'), T('O segundo nome termina em i')], answer: 1, explanation: T('Quem decide é o segundo nome: {الرَّبِّ} tem artigo, e o conjunto todo fica definido.') },
    { kind: 'match', prompt: T('Ligue o possessivo ao dono.'), pairs: [{ a: 'كِتَابُنَا', b: T('nós') }, { a: 'كِتَابُهُ', b: T('ele') }, { a: 'كِتَابُهَا', b: T('ela') }, { a: 'كِتَابُكُمْ', b: T('vós') }], answer: [0, 1, 2, 3], explanation: T('O pronome colado diz de quem é o livro.') },
  ],
};
