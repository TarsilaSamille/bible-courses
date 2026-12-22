import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Mudar a ordem para dar destaque'),
  subtitle: T('Akulah jalan; menangislah Yesus; -nya, pun'),
  section: T('A frase'),
  bibleRef: ['JHN.8.12', 'JHN.11.35', 'GEN.1.3'],
  body: C(`Sujeito, verbo, objeto é a ordem neutra. Mas o indonésio põe na frente aquilo que quer destacar.

## O predicado na frente

Na narrativa, o verbo pode vir antes do sujeito, com {-lah}: {menangislah Yesus} «Jesus chorou», {berfirmanlah Allah} «disse Deus». É estilo de contar história.

## -lah no pronome

{Akulah} é «sou eu que»: {Akulah terang dunia} não é só «sou a luz», e sim «eu é que sou a luz do mundo». As imagens de João, como «eu sou o pão, a luz, a porta, o caminho», usam essa forma.

## O assunto na frente

Pode-se anunciar o assunto e depois falar dele com {-nya}: {orang itu, namanya Yohanes} «aquele homem, o nome dele é João».

## Também

{juga} «também» vem depois da palavra: {saya juga} «eu também». {pun} faz parecido, em estilo escrito: {Ia pun bangun} «então ele se levantou».`),
  vocab: [
    V('menangislah', 'tangis', 'chorou (com destaque)'),
    V('berfirmanlah', 'firman', 'disse (Deus)'),
    V('Akulah', 'aku', 'sou eu que'),
    V('dunia', 'dunia', 'mundo'),
    V('juga', 'juga', 'também'),
    V('pun', 'pun', 'também; então'),
    V('bangun', 'bangun', 'levantar-se, acordar'),
    V('orang itu', 'orang', 'aquela pessoa'),
  ],
  rules: [
    { n: '1', text: T('Ordem neutra: sujeito, verbo, objeto.') },
    { n: '2', text: T('O que vem primeiro com {-lah} é o que se destaca.') },
    { n: '3', text: T('{juga} e {pun} seguem a palavra a que se referem.') },
  ],
  notes: [
    { label: T('Ingin'), text: T('Nem todo final é sufixo. {ingin} «desejar» é uma palavra inteira, e {dan}, {makan}, {jalan} não têm {-an}.') },
  ],
  examples: [
    { text: 'Akulah terang dunia', gloss: T('Eu sou a luz do mundo.') },
    { text: 'Maka menangislah Yesus.', gloss: T('E Jesus chorou.') },
    { text: 'Berfirmanlah Allah: “Jadilah terang.”', gloss: T('Disse Deus: «Haja luz».') },
  ],
  tables: [
    { caption: T('Neutro e com destaque'), head: [T('Neutro'), T('Com destaque')], rows: [['Yesus menangis', 'menangislah Yesus'], ['Allah berfirman', 'berfirmanlah Allah'], ['Aku adalah terang', 'Akulah terang']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Akulah terang dunia}, o destaque está em:'), options: [T('«luz»'), T('«eu»'), T('«mundo»')], answer: 1, explanation: T('{-lah} se cola à palavra destacada, aqui {Aku}.') },
  exercises: [
    { kind: 'fill', prompt: T('Destaque o verbo: «Maka ___ Yesus» («e Jesus chorou», raiz com meN-: menangis).'), answer: 'menangislah', hint: T('Junte -lah ao verbo.'), explanation: T('O verbo vai para a frente e recebe {-lah}. É João 11:35.') },
    { kind: 'choose', prompt: T('«Eu também» é:'), options: [T('juga saya itu'), T('saya juga'), T('saya dan')], answer: 1, explanation: T('{juga} vem depois da palavra que acompanha.') },
    { kind: 'match', prompt: T('Ligue a frase neutra à destacada.'), pairs: [{ a: 'Yesus menangis', b: 'menangislah Yesus' }, { a: 'Allah berfirman', b: 'berfirmanlah Allah' }, { a: 'hari datang', b: 'datanglah hari' }], answer: [0, 1, 2], explanation: T('Nas três, o verbo passou para a frente com {-lah}.') },
  ],
};
