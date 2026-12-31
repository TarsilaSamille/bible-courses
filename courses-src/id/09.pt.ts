import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Registro e tratamento'),
  subtitle: T('engkau, Anda, Bapak, Ibu, beliau'),
  section: T('Sons e pronomes'),
  bibleRef: ['JHN.21.15', 'MAT.6.13'],
  body: C(`Escolher o «você» certo é parte da gramática, porque mostra respeito.

## Na rua

Com adultos, o mais seguro é não usar pronome, e sim {Bapak} «senhor, pai» ou {Ibu} «senhora, mãe»: {Ibu mau minum?} «a senhora quer beber?». Para chamar a pessoa, usa-se a forma curta: {Pak}, {Bu}. {Anda} é formal e um pouco frio: aparece em anúncios e formulários. {kamu} é para amigos e crianças.

## Na Bíblia

A Terjemahan Baru usa {engkau} para «tu», inclusive ao falar com Deus, e {kamu} para «vós». {Engkau} e {Aku} com maiúscula indicam Deus ou Jesus.

## Falar de alguém com respeito

{beliau} é o «ele, ela» de respeito, para um pastor, um professor ou uma autoridade. Para Deus a Bíblia usa {Ia} e {Dia}, não {beliau}.

## Irmãos

{saudara} é «irmão, irmã» e serve de tratamento na igreja: {saudara-saudara} «irmãos».`),
  vocab: [
    V('engkau', 'engkau', 'tu (bíblico, íntimo)'),
    V('Bapak', 'bapak', 'senhor, pai'),
    V('Ibu', 'ibu', 'senhora, mãe'),
    V('beliau', 'beliau', 'ele, ela (respeito)'),
    V('saudara', 'saudara', 'irmão, irmã'),
    V('guru', 'guru', 'professor, mestre'),
    V('apakah', 'apakah', 'será que? (abre pergunta)'),
    V('mengasihi', 'kasih', 'amar'),
  ],
  rules: [
    { n: '1', text: T('Com adultos, prefira {Bapak} ou {Ibu} ao pronome.') },
    { n: '2', text: T('Na TB, {engkau} é singular e {kamu} é plural.') },
    { n: '3', text: T('{beliau} é para pessoas respeitadas; para Deus, {Ia} ou {Dia}.') },
  ],
  notes: [
    { label: T('Perguntar com apakah'), text: T('{apakah} no começo faz uma pergunta de sim ou não; a ordem da frase não muda.') },
  ],
  examples: [
    { text: 'apakah engkau mengasihi Aku', gloss: T('Tu me amas?') },
    { text: 'Engkau tahu, bahwa aku mengasihi Engkau', gloss: T('Tu sabes que eu te amo.') },
    { text: 'Selamat pagi, Pak.', gloss: T('Bom dia, senhor.') },
  ],
  tables: [
    { caption: T('Qual «você» usar'), head: [T('Forma'), T('Com quem')], rows: [['kamu', T('amigos, crianças; «vós» na Bíblia')], ['Anda', T('texto formal, anúncios')], ['Bapak, Ibu', T('adultos, autoridades')], ['engkau', T('Deus, poesia, Bíblia')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Você fala com uma senhora desconhecida. O melhor é:'), options: [T('Ibu'), T('kamu'), T('engkau')], answer: 0, explanation: T('{Ibu} mostra respeito. {kamu} soaria íntimo demais.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete a pergunta de Jesus: «Apakah ___ mengasihi Aku?»'), answer: 'engkau', hint: T('O «tu» da Bíblia.'), explanation: T('Jesus fala só com Pedro, e o singular da TB é {engkau}.') },
    { kind: 'choose', prompt: T('Para falar de um pastor com respeito, usa-se:'), options: [T('beliau'), T('kamu'), T('mereka')], answer: 0, explanation: T('{beliau} é a terceira pessoa de respeito, no singular.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'guru', b: T('mestre') }, { a: 'saudara', b: T('irmão') }, { a: 'Bapak', b: T('senhor') }, { a: 'Ibu', b: T('senhora') }], answer: [0, 1, 2, 3], explanation: T('As quatro também servem para chamar a pessoa.') },
  ],
};
