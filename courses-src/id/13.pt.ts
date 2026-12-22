import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('A voz passiva: di-'),
  subtitle: T('dibaca, ditulis oleh, kubaca'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.3', 'MAT.7.7', 'MAT.5.4'],
  body: C(`O indonésio usa muito mais a passiva do que o português. Troca-se {meN-} por {di-} e a raiz aparece inteira: {membaca} «ler», {dibaca} «ser lido»; {menulis} «escrever», {ditulis} «ser escrito».

## Quem fez

O autor vem depois, com {oleh} «por», que pode faltar: {surat itu ditulis oleh Paulus} «a carta foi escrita por Paulo».

## Quando quem fez é «eu» ou «você»

Aí {di-} não se usa. O pronome vai colado ou logo antes da raiz: {kubaca} «lido por mim», {kaubaca} «lido por ti», {buku itu saya baca} «esse livro, eu li». Em português traduz-se quase sempre pela ativa.

## Por que ela é tão comum

A passiva põe na frente aquilo de que se fala. Na Bíblia, também evita dizer quem age quando é Deus: {mereka akan dihibur} «serão consolados».

Não confunda com {di} «em», que se escreve separado: {di rumah} «em casa».`),
  vocab: [
    V('dibaca', 'baca', 'ser lido'),
    V('ditulis', 'tulis', 'ser escrito'),
    V('oleh', 'oleh', 'por (quem fez)'),
    V('kubaca', 'baca', 'lido por mim'),
    V('dihibur', 'hibur', 'ser consolado'),
    V('dijadikan', 'jadi', 'ser feito, ser criado'),
    V('diberikan', 'beri', 'ser dado'),
    V('di', 'di', 'em (lugar)'),
    V('surat', 'surat', 'carta'),
  ],
  rules: [
    { n: '1', text: T('Passiva: {di-} + raiz inteira.') },
    { n: '2', text: T('Com «eu» e «tu»: {ku-} e {kau-} no lugar de {di-}.') },
    { n: '3', text: T('{di-} junto é passiva; {di} separado é «em».') },
  ],
  notes: [
    { label: T('A raiz reaparece'), text: T('Na passiva a letra que caiu volta: {menulis}, mas {ditulis}. É um bom jeito de descobrir a raiz.') },
  ],
  examples: [
    { text: 'Segala sesuatu dijadikan oleh Dia', gloss: T('Todas as coisas foram feitas por ele.') },
    { text: 'maka akan diberikan kepadamu', gloss: T('E vos será dado.') },
    { text: 'karena mereka akan dihibur', gloss: T('Porque serão consolados.') },
    { text: 'Buku itu sudah kubaca.', gloss: T('Esse livro eu já li.') },
  ],
  tables: [
    { caption: T('Ativa e passiva'), head: [T('Raiz'), T('Ativa'), T('Passiva')], rows: [['tulis', 'menulis', 'ditulis'], ['kirim', 'mengirim', 'dikirim'], ['ambil', 'mengambil', 'diambil'], ['lihat', 'melihat', 'dilihat']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a passiva de {mengirim}?'), options: [T('dingirim'), T('dikirim'), T('dimengirim')], answer: 1, explanation: T('Tira-se {meN-} e o k da raiz volta: {kirim}, {dikirim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Surat itu ditulis ___ Paulus» («a carta foi escrita por Paulo»).'), answer: 'oleh', hint: T('É o nosso «por».'), explanation: T('{oleh} apresenta quem praticou a ação na passiva.') },
    { kind: 'choose', prompt: T('Em qual frase «di» quer dizer «em»?'), options: [T('Surat itu dibaca'), T('Dia di rumah'), T('Pintu itu dibuka')], answer: 1, explanation: T('Separado do que vem depois, {di} é lugar. Junto do verbo, é passiva.') },
    { kind: 'match', prompt: T('Ligue a ativa à passiva.'), pairs: [{ a: 'memukul', b: 'dipukul' }, { a: 'mencari', b: 'dicari' }, { a: 'menulis', b: 'ditulis' }, { a: 'mendengar', b: 'didengar' }], answer: [0, 1, 2, 3], explanation: T('Na passiva a raiz sempre aparece completa.') },
  ],
};
