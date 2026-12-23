import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('O presente em -ω'),
  subtitle: T('γράφω, διαβάζω, πιστεύω'),
  section: T('O verbo'),
  bibleRef: ['JHN.9.25', 'MRK.4.37'],
  body: C(`Quem sabe {έχω} já sabe o presente de centenas de verbos. Tira-se o {-ω} e põe-se o final da pessoa.

## Os finais

{γράφω} (ghráfo) «escrevo», {γράφεις} (ghráfis), {γράφει} (ghráfi), {γράφουμε} (ghráfume), {γράφετε} (ghráfete), {γράφουν} (ghráfun). O acento fica na mesma sílaba em todas as pessoas.

## Escrevo, estou escrevendo

O presente grego cobre as duas ideias: {διαβάζω} (dhyavázo) é «leio» e também «estou lendo». O contexto resolve.

## Verbos para guardar

{πιστεύω} (pistévo) «creio», {βλέπω} (vlépo) «vejo», {θέλω} (thélo) «quero», {ξέρω} (kséro) «sei, conheço», {μένω} (méno) «moro, fico», {κάνω} (káno) «faço».

## Eles escrevem

Para «eles», a conversa aceita {γράφουν} e {γράφουνε} (ghráfune).

## Na frase

{Ο μαθητής γράφει} «o discípulo escreve». {Οι μαθητές γράφουν} «os discípulos escrevem». Com neutro plural o verbo também vai para o plural: {τα παιδιά διαβάζουν} (ta pedhyá dhyavázun) «as crianças leem».`),
  vocab: [
    V('γράφω', 'γράφω', 'escrever (ghráfo)'),
    V('διαβάζω', 'διαβάζω', 'ler (dhyavázo)'),
    V('πιστεύω', 'πιστεύω', 'crer (pistévo)'),
    V('βλέπω', 'βλέπω', 'ver (vlépo)'),
    V('θέλω', 'θέλω', 'querer (thélo)'),
    V('ξέρω', 'ξέρω', 'saber, conhecer (kséro)'),
    V('μένω', 'μένω', 'morar, ficar (méno)'),
    V('κάνω', 'κάνω', 'fazer (káno)'),
    V('τώρα', 'τώρα', 'agora (tóra)'),
    V('σήμερα', 'σήμερα', 'hoje (símera)'),
  ],
  rules: [
    { n: '1', text: T('Finais do presente: {-ω}, {-εις}, {-ει}, {-ουμε}, {-ετε}, {-ουν}.') },
    { n: '2', text: T('O mesmo presente vale para «escrevo» e «estou escrevendo».') },
    { n: '3', text: T('Sujeito neutro plural, verbo no plural: {τα παιδιά γράφουν}.') },
  ],
  notes: [
    { label: T('Diferente do grego antigo'), text: T('Em Marcos 4:37 «as ondas», neutro plural, vem com verbo no singular: {τὰ κύματα ἐπέβαλλεν}. Era um costume antigo. No grego de hoje o verbo fica no plural.') },
  ],
  examples: [
    { text: 'Τώρα βλέπω.', translit: 'tóra vlépo', gloss: T('Agora vejo.') },
    { text: 'τυφλὸς ὢν ἄρτι βλέπω', translit: 'tiflós on árti vlépo', gloss: T('Grego antigo, com o mesmo verbo βλέπω: Eu era cego e agora vejo.') },
    { text: 'Δεν ξέρω, αλλά πιστεύω.', translit: 'dhen kséro, alá pistévo', gloss: T('Não sei, mas creio.') },
  ],
  tables: [
    { caption: T('Presente em -ω'), head: [T('Pessoa'), 'γράφω', 'πιστεύω', 'θέλω'], rows: [['εγώ', 'γράφω', 'πιστεύω', 'θέλω'], ['εσύ', 'γράφεις', 'πιστεύεις', 'θέλεις'], [T('ele, ela'), 'γράφει', 'πιστεύει', 'θέλει'], ['εμείς', 'γράφουμε', 'πιστεύουμε', 'θέλουμε'], ['εσείς', 'γράφετε', 'πιστεύετε', 'θέλετε'], [T('eles, elas'), 'γράφουν', 'πιστεύουν', 'θέλουν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós cremos» é:'), options: [T('πιστεύετε'), T('πιστεύουν'), T('πιστεύουμε')], answer: 2, explanation: T('{-ουμε} é o final de «nós».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {διαβάζω}: «Τα παιδιά ___ το βιβλίο» («as crianças leem o livro»).'), answer: ['διαβάζουν', 'διαβάζουνε'], hint: T('O sujeito é plural.'), explanation: T('Sujeito neutro plural pede «eles»: {-ουν}.') },
    { kind: 'choose', prompt: T('{Η Μαρία γράφει} pode significar:'), options: [T('Maria escreveu'), T('Maria não escreve'), T('Maria está escrevendo')], answer: 2, explanation: T('O presente grego vale para a ação de costume e para a que acontece agora.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'βλέπω', b: T('vejo') }, { a: 'ξέρω', b: T('sei') }, { a: 'μένω', b: T('moro') }, { a: 'κάνω', b: T('faço') }], answer: [0, 1, 2, 3], explanation: T('São formas de «eu», as mesmas que aparecem no dicionário.') },
  ],
};
