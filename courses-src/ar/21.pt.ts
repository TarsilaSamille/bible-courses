import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Verbos derivados: formas II, III e IV'),
  subtitle: T('عَلَّمَ، بَارَكَ، أَرْسَلَ'),
  section: T('O verbo'),
  bibleRef: ['GEN.1.28', 'JHN.17.17', 'MAT.10.1', 'JHN.8.12'],
  body: C(`De uma mesma raiz o árabe tira vários verbos, encaixando as três consoantes em moldes fixos. Os estudiosos numeram os moldes de I a X. O verbo simples, como {كَتَبَ} (kataba), é a forma I.

## Forma II: a letra do meio dobra

Muitas vezes quer dizer «fazer com que»: {عَلِمَ} (ʿalima) «soube», {عَلَّمَ} (ʿallama) «ensinou», isto é, fez saber. Também {كَلَّمَ} (kallama) «falou com» e {قَدَّسَ} (qaddasa) «santificou». Presente: {يُعَلِّمُ} (yuʿallimu).

## Forma III: ā depois da primeira letra

Costuma dirigir a ação a alguém: {بَارَكَ} (bāraka) «abençoou». Presente: {يُبَارِكُ} (yubāriku).

## Forma IV: um {أَ} na frente

Também é «fazer com que»: {دَخَلَ} (dakhala) «entrou», {أَدْخَلَ} (adkhala) «fez entrar»; {خَرَجَ} (kharaja) «saiu», {أَخْرَجَ} (akhraja) «fez sair». {أَرْسَلَ} (arsala) é «enviou». No presente o {أَ} some: {يُرْسِلُ} (yursilu). Na ordem ele volta: {أَرْسِلْ} (arsil) «envia!».

## O sinal comum

No presente, as três começam com u e têm i antes da última letra: {يُعَلِّمُ}, {يُبَارِكُ}, {يُرْسِلُ}. Compare com o verbo simples, que começa com a: {يَكْتُبُ} (yaktubu).

{آمَنَ} (āmana) «creu», {يُؤْمِنُ} (yuʾminu) «crê», é forma IV: duas hamzas se fundiram em {آ}.`),
  vocab: [
    V('عَلَّمَ', 'علم', '(ʿallama) ensinou'),
    V('كَلَّمَ', 'كلم', '(kallama) falou com'),
    V('قَدَّسَ', 'قدس', '(qaddasa) santificou'),
    V('بَارَكَ', 'بارك', '(bāraka) abençoou'),
    V('أَرْسَلَ', 'أرسل', '(arsala) enviou'),
    V('دَخَلَ', 'دخل', '(dakhala) entrou'),
    V('خَرَجَ', 'خرج', '(kharaja) saiu'),
    V('آمَنَ', 'آمن', '(āmana) creu'),
    V('أَعْطَى', 'أعطى', '(aʿṭā) deu'),
    V('سُلْطَان', 'سلطان', '(sulṭān) autoridade'),
  ],
  rules: [
    { n: '1', text: T('Forma II: meio dobrado. Forma III: ā depois da primeira. Forma IV: {أَ} na frente.') },
    { n: '2', text: T('No presente, as formas II, III e IV começam com u: {يُـ}.') },
    { n: '3', text: T('II e IV muitas vezes querem dizer «fazer com que».') },
  ],
  notes: [
    { label: T('Procurar no dicionário'), text: T('Dicionários impressos de árabe costumam reunir os derivados sob a raiz: {أَرْسَلَ} fica em {ر س ل}. Para achar a raiz, tire o que o molde acrescentou.') },
  ],
  examples: [
    { text: 'وَبَارَكَهُمُ اللهُ', translit: 'wa-bārakahumu llāhu', gloss: T('E Deus os abençoou.') },
    { text: 'قَدِّسْهُمْ فِي حَقِّكَ', translit: 'qaddis-hum fī ḥaqqika', gloss: T('Santifica-os na tua verdade.') },
    { text: 'وَأَعْطَاهُمْ سُلْطَانًا', translit: 'wa-aʿṭāhum sulṭānan', gloss: T('E deu-lhes autoridade.') },
    { text: 'ثُمَّ كَلَّمَهُمْ يَسُوعُ', translit: 'thumma kallamahum yasūʿu', gloss: T('Depois Jesus lhes falou.') },
  ],
  tables: [
    { caption: T('As formas I a IV'), head: [T('Forma'), T('Passado'), T('Presente'), T('Sentido')], rows: [['I', 'عَلِمَ (ʿalima)', 'يَعْلَمُ (yaʿlamu)', T('saber')], ['II', 'عَلَّمَ (ʿallama)', 'يُعَلِّمُ (yuʿallimu)', T('ensinar')], ['III', 'بَارَكَ (bāraka)', 'يُبَارِكُ (yubāriku)', T('abençoar')], ['IV', 'أَرْسَلَ (arsala)', 'يُرْسِلُ (yursilu)', T('enviar')], ['IV', 'أَدْخَلَ (adkhala)', 'يُدْخِلُ (yudkhilu)', T('fazer entrar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{خَرَجَ} é «saiu». O que quer dizer {أَخْرَجَ}?'), options: [T('fez sair'), T('sai sempre'), T('não saiu')], answer: 0, explanation: T('O {أَ} da forma IV indica «fazer com que».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «ele envia», o presente de {أَرْسَلَ}: ___'), answer: 'يرسل', hint: T('O {أَ} do começo some no presente.'), explanation: T('Forma IV: começa com {يُ} e tem i no meio: {يُرْسِلُ}.') },
    { kind: 'choose', prompt: T('Qual destes verbos é de forma III?'), options: [T('بَارَكَ'), T('قَدَّسَ'), T('أَدْخَلَ')], answer: 0, explanation: T('O ā vem logo depois da primeira letra. {قَدَّسَ} é forma II e {أَدْخَلَ}, forma IV.') },
    { kind: 'match', prompt: T('Ligue o passado ao presente.'), pairs: [{ a: 'عَلَّمَ', b: 'يُعَلِّمُ' }, { a: 'بَارَكَ', b: 'يُبَارِكُ' }, { a: 'أَرْسَلَ', b: 'يُرْسِلُ' }, { a: 'آمَنَ', b: 'يُؤْمِنُ' }], answer: [0, 1, 2, 3], explanation: T('Nas quatro o presente começa com {يُ}, com u.') },
  ],
};
