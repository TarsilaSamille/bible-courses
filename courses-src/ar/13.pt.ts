import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('O presente e o futuro'),
  subtitle: T('يَكْتُبُ، سَيَكْتُبُ'),
  section: T('O verbo'),
  bibleRef: ['JHN.10.27', 'PSA.23.6', 'JHN.14.26'],
  body: C(`O passado marca a pessoa no fim. O presente a marca no começo, e às vezes também no fim: {كَتَبَ} (kataba) «escreveu», {يَكْتُبُ} (yaktubu) «ele escreve, está escrevendo».

## As quatro letras do começo

{أَ} «eu», {تَ} «tu, ela», {يَ} «ele, eles», {نَ} «nós»: {أَكْتُبُ} (aktubu), {تَكْتُبُ} (taktubu), {يَكْتُبُ}, {نَكْتُبُ} (naktubu). {تَكْتُبُ} serve para «tu», homem, e para «ela»; o contexto decide.

Algumas pessoas levam também um final: {تَكْتُبِينَ} (taktubīna) «tu escreves» (mulher), {يَكْتُبُونَ} (yaktubūna) «eles escrevem».

## A vogal do meio

Ela muda de verbo para verbo e se aprende junto com ele: {كَتَبَ}, {يَكْتُبُ}, com u; {سَمِعَ} (samiʿa), {يَسْمَعُ} (yasmaʿu), com a; {عَرَفَ} (ʿarafa), {يَعْرِفُ} (yaʿrifu), com i.

## O futuro

Basta pôr {سَ} (sa) colado na frente: {سَيَكْتُبُ} (sa-yaktubu) «ele escreverá». A palavra {سَوْفَ} (sawfa) faz o mesmo: {سَوْفَ يَكْتُبُ} (sawfa yaktubu).

## Outros usos

Com {كَانَ} na frente, o presente descreve um hábito ou uma cena do passado: {كَانَ يَكْتُبُ} (kāna yaktubu) «ele escrevia».

O objeto pode ser um pronome colado; «me» é {-nī}: {يَعْرِفُنِي} (yaʿrifunī) «ele me conhece».`),
  vocab: [
    V('سَمِعَ', 'سمع', '(samiʿa) ouviu'),
    V('عَرَفَ', 'عرف', '(ʿarafa) conheceu'),
    V('تَبِعَ', 'تبع', '(tabiʿa) seguiu'),
    V('سَكَنَ', 'سكن', '(sakana) habitou'),
    V('أَرْسَلَ', 'أرسل', '(arsala) enviou'),
    V('فَعَلَ', 'فعل', '(faʿala) fez'),
    V('عَمِلَ', 'عمل', '(ʿamila) fez, trabalhou'),
    V('صَوْت', 'صوت', '(ṣawt) voz'),
    V('سَوْفَ', 'سوف', '(sawfa) (marca o futuro)'),
    V('كُلّ', 'كل', '(kull) todo, cada'),
  ],
  rules: [
    { n: '1', text: T('Começo do presente: {أَ} eu, {تَ} tu ou ela, {يَ} ele, {نَ} nós.') },
    { n: '2', text: T('Futuro: {سَ} colado, ou {سَوْفَ} separado, antes do presente.') },
    { n: '3', text: T('{كَانَ} + presente: ação que durava ou se repetia no passado.') },
  ],
  notes: [
    { label: T('O verbo com ā volta à raiz'), text: T('{قَالَ} (qāla) «disse» faz {يَقُولُ} (yaqūlu) «diz»: o {و} da raiz reaparece no presente. O mesmo acontece com {كَانَ} (kāna), que faz {يَكُونُ} (yakūnu).') },
  ],
  examples: [
    { text: 'خِرَافِي تَسْمَعُ صَوْتِي، وَأَنَا أَعْرِفُهَا', translit: 'khirāfī tasmaʿu ṣawtī, wa-anā aʿrifuhā', gloss: T('As minhas ovelhas ouvem a minha voz, e eu as conheço.') },
    { text: 'وَأَسْكُنُ فِي بَيْتِ الرَّبِّ', translit: 'wa-askunu fī bayti r-rabbi', gloss: T('E habito na casa do Senhor.') },
    { text: 'سَيُرْسِلُهُ الْآبُ بِاسْمِي', translit: 'sa-yursiluhu l-ābu bi-smī', gloss: T('O Pai o enviará em meu nome.') },
  ],
  tables: [
    { caption: T('O presente de {كَتَبَ}'), head: [T('Pessoa'), 'Singular', 'Dual', 'Plural'], rows: [[T('ele, eles'), 'يَكْتُبُ (yaktubu)', 'يَكْتُبَانِ (yaktubāni)', 'يَكْتُبُونَ (yaktubūna)'], [T('ela, elas'), 'تَكْتُبُ (taktubu)', 'تَكْتُبَانِ (taktubāni)', 'يَكْتُبْنَ (yaktubna)'], [T('tu, vós (homens)'), 'تَكْتُبُ (taktubu)', 'تَكْتُبَانِ (taktubāni)', 'تَكْتُبُونَ (taktubūna)'], [T('tu, vós (mulheres)'), 'تَكْتُبِينَ (taktubīna)', 'تَكْتُبَانِ (taktubāni)', 'تَكْتُبْنَ (taktubna)'], [T('eu, nós'), 'أَكْتُبُ (aktubu)', '–', 'نَكْتُبُ (naktubu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «eles escrevem»?'), options: [T('كَتَبُوا'), T('يَكْتُبُونَ'), T('تَكْتُبِينَ')], answer: 1, explanation: T('O presente de «eles» tem {يَ} no começo e {-ūna} no fim. {كَتَبُوا} é passado.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «nós ouvimos» no presente (verbo {سَمِعَ}): ___'), answer: 'نسمع', hint: T('A letra de «nós» vai no começo.'), explanation: T('{نَ} marca «nós» e a vogal do meio é a: {نَسْمَعُ}.') },
    { kind: 'choose', prompt: T('Qual forma é futuro?'), options: [T('يَكْتُبُ'), T('سَيَكْتُبُ'), T('كَانَ يَكْتُبُ')], answer: 1, explanation: T('{سَ} colado ao presente dá o futuro. Com {كَانَ} temos «ele escrevia».') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'أَكْتُبُ', b: T('eu') }, { a: 'نَكْتُبُ', b: T('nós') }, { a: 'يَكْتُبُ', b: T('ele') }, { a: 'تَكْتُبِينَ', b: T('tu (mulher)') }], answer: [0, 1, 2, 3], explanation: T('A primeira letra diz a pessoa; o final {-īna} marca «tu» dito a uma mulher.') },
  ],
};
