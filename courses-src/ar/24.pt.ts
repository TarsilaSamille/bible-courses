import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Quem faz, o que foi feito e a ação'),
  subtitle: T('كَاتِب، مَكْتُوب، كِتَابَة'),
  section: T('O verbo'),
  bibleRef: ['MAT.4.4', 'JHN.1.6', 'MAT.9.9', 'LUK.2.11'],
  body: C(`De um verbo o árabe tira três nomes muito úteis: quem age, o que sofreu a ação e a própria ação.

## Quem age

No verbo simples o molde é ā depois da primeira letra e i depois da segunda: {كَاتِب} (kātib) «quem escreve, escritor», {خَالِق} (khāliq) «criador», {جَالِس} (jālis) «sentado».

## O que foi feito

O molde é {مَـ} e ū: {مَكْتُوب} (maktūb) «escrito».

## Nos verbos derivados

Os dois começam com {مُـ}. A vogal antes da última letra decide: i é quem age, a é quem recebe. {مُرْسِل} (mursil) «quem envia», {مُرْسَل} (mursal) «enviado». Assim também {مُعَلِّم} (muʿallim) «mestre», {مُخَلِّص} (mukhalliṣ) «salvador» e {مُؤْمِن} (muʾmin) «crente».

São nomes e adjetivos: têm gênero, número, caso e artigo.

## A ação

O nome da ação do verbo simples se aprende um a um: {كِتَابَة} (kitāba) «escrita», {دُخُول} (dukhūl) «entrada», {مَعْرِفَة} (maʿrifa) «conhecimento». Nos derivados o molde é regular: II {تَعْلِيم} (taʿlīm) «ensino», IV {إِرْسَال} (irsāl) «envio», VIII {اِجْتِمَاع} (ijtimāʿ) «reunião», X {اِسْتِغْفَار} (istighfār) «pedido de perdão».`),
  vocab: [
    V('كَاتِب', 'كاتب', '(kātib) escritor, escriba'),
    V('مَكْتُوب', 'مكتوب', '(maktūb) escrito'),
    V('خَالِق', 'خالق', '(khāliq) criador'),
    V('مُعَلِّم', 'معلم', '(muʿallim) mestre'),
    V('مُخَلِّص', 'مخلص', '(mukhalliṣ) salvador'),
    V('مُرْسَل', 'مرسل', '(mursal) enviado'),
    V('جَالِس', 'جالس', '(jālis) sentado'),
    V('مَعْرِفَة', 'معرفة', '(maʿrifa) conhecimento'),
    V('تَعْلِيم', 'تعليم', '(taʿlīm) ensino'),
    V('مَسِيح', 'مسيح', '(masīḥ) Messias, Cristo'),
  ],
  rules: [
    { n: '1', text: T('Verbo simples: {كَاتِب} quem age, {مَكْتُوب} o que foi feito.') },
    { n: '2', text: T('Verbos derivados: {مُـ} com i, quem age; {مُـ} com a, quem recebe.') },
    { n: '3', text: T('O nome da ação é regular só nos verbos derivados.') },
  ],
  notes: [
    { label: T('Uma vogal separa dois papéis'), text: T('Em João 1:6, João Batista é {مُرْسَلٌ مِنَ اللهِ} (mursalun mina llāhi) «enviado por Deus», com a. Com i, {مُرْسِل} seria «aquele que envia».') },
  ],
  examples: [
    { text: 'مَكْتُوبٌ: لَيْسَ بِالْخُبْزِ وَحْدَهُ يَحْيَا الْإِنْسَانُ', translit: 'maktūbun: laysa bi-l-khubzi waḥdahu yaḥyā l-insānu', gloss: T('Está escrito: não só de pão vive o homem.') },
    { text: 'كَانَ إِنْسَانٌ مُرْسَلٌ مِنَ اللهِ', translit: 'kāna insānun mursalun mina llāhi', gloss: T('Houve um homem enviado por Deus.') },
    { text: 'رَأَى إِنْسَانًا جَالِسًا', translit: 'raʾā insānan jālisan', gloss: T('Ele viu um homem sentado.') },
    { text: 'مُخَلِّصٌ هُوَ الْمَسِيحُ الرَّبُّ', translit: 'mukhalliṣun huwa l-masīḥu r-rabbu', gloss: T('Um salvador, que é o Messias, o Senhor.') },
  ],
  tables: [
    { caption: T('Os três nomes do verbo'), head: [T('Verbo'), T('Quem age'), T('O que foi feito'), T('Ação')], rows: [['كَتَبَ (kataba)', 'كَاتِب (kātib)', 'مَكْتُوب (maktūb)', 'كِتَابَة (kitāba)'], ['خَلَقَ (khalaqa)', 'خَالِق (khāliq)', 'مَخْلُوق (makhlūq)', 'خَلْق (khalq)'], ['عَلَّمَ (ʿallama)', 'مُعَلِّم (muʿallim)', 'مُعَلَّم (muʿallam)', 'تَعْلِيم (taʿlīm)'], ['بَارَكَ (bāraka)', 'مُبَارِك (mubārik)', 'مُبَارَك (mubārak)', 'مُبَارَكَة (mubāraka)'], ['أَرْسَلَ (arsala)', 'مُرْسِل (mursil)', 'مُرْسَل (mursal)', 'إِرْسَال (irsāl)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{خَلَقَ} é «criou». Como se diz «criador»?'), options: [T('خَالِق'), T('مَخْلُوق'), T('خَلْق')], answer: 0, explanation: T('O molde de quem age tem ā depois da primeira letra. {مَخْلُوق} é «criado» e {خَلْق}, «criação».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «escrito», a partir de {كَتَبَ}: ___'), answer: 'مكتوب', hint: T('Um m na frente e ū antes da última letra.'), explanation: T('É o molde do que foi feito: {مَكْتُوب}, a palavra de Mateus 4:4.') },
    { kind: 'choose', prompt: T('O que quer dizer {مُرْسِل}, com i?'), options: [T('quem envia'), T('enviado'), T('envio')], answer: 0, explanation: T('Nos derivados, i marca quem age. «Enviado» é {مُرْسَل}, com a.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'مُعَلِّم', b: T('quem ensina') }, { a: 'تَعْلِيم', b: T('ensino') }, { a: 'كَاتِب', b: T('quem escreve') }, { a: 'كِتَابَة', b: T('escrita') }], answer: [0, 1, 2, 3], explanation: T('Em cada par, uma palavra nomeia a pessoa e a outra, a ação.') },
  ],
};
