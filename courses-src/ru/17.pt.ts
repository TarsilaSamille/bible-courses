import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('O passado e o aspecto'),
  subtitle: T('писал — написал'),
  section: T('O verbo: presente e aspecto'),
  bibleRef: ['JHN.11.35', 'MAT.26.75', 'JHN.16.33'],
  body: C(`O passado russo é fácil na forma e fino no sentido.

## A forma

Tira-se {-ть} e põe-se {-л}. O final mostra gênero e número, e não a pessoa: {он читал} «ele lia», {она читала}, {оно читало}, {они читали}. Um homem diz {я читал}; uma mulher diz {я читала}. Alguns verbos não têm {-л} no masculino: {он мог} «ele podia», {она могла}.

## Dois verbos para uma ação

Quase todo verbo russo pertence a um de dois aspectos. O aspecto diz como se olha a ação.

O imperfectivo olha a ação em curso, repetida, ou só diz que ela houve: {он писал} «ele escrevia, estava escrevendo». O perfectivo a olha inteira, com seu limite ou resultado: {он написал} «ele escreveu, terminou de escrever».

Em português, «lia» e «leu» mudam só o final. Em russo são dois verbos: {читать} e {прочитать}.

## Sem presente

O perfectivo não tem presente: uma ação vista inteira não está em curso. As suas formas com finais de presente indicam futuro: {я напишу} «escreverei».`),
  vocab: [
    V('написать', 'написать', 'escrever (até o fim)'),
    V('прочитать', 'прочитать', 'ler (até o fim)'),
    V('сделать', 'сделать', 'fazer (com resultado)'),
    V('плакать', 'плакать', 'chorar'),
    V('прослезиться', 'прослезиться', 'derramar lágrimas'),
    V('победить', 'победить', 'vencer'),
    V('горько', 'горько', 'amargamente'),
    V('письмо', 'письмо', 'carta'),
    V('каждый', 'каждый', 'cada'),
    V('вчера', 'вчера', 'ontem'),
  ],
  rules: [
    { n: '1', text: T('Passado: {-л}, {-ла}, {-ло}, {-ли}, conforme gênero e número.') },
    { n: '2', text: T('Imperfectivo: ação em curso ou repetida. Perfectivo: ação inteira, com limite ou resultado.') },
    { n: '3', text: T('O perfectivo não tem presente.') },
  ],
  notes: [
    { label: T('Pistas na frase'), text: T('{каждый день} «todos os dias» combina com o imperfectivo no passado. {вдруг} «de repente» combina muitas vezes com o perfectivo.') },
  ],
  examples: [
    { text: 'Иисус прослезился', translit: 'Iisus proslezilsya', gloss: T('Jesus chorou (lágrimas lhe vieram aos olhos).') },
    { text: 'плакал горько', translit: 'plakal gor’ko', gloss: T('Chorava amargamente.') },
    { text: 'Я победил мир', translit: 'Ya pobedil mir', gloss: T('Eu venci o mundo.') },
    { text: 'Вчера она писала письмо.', translit: 'Vchera ona pisala pis’mo.', gloss: T('Ontem ela estava escrevendo uma carta.') },
  ],
  tables: [
    { caption: T('Os dois aspectos'), head: [T('Tempo'), T('Imperfectivo'), T('Perfectivo')], rows: [[T('infinitivo'), 'писать', 'написать'], [T('presente'), 'я пишу', T('não há')], [T('passado'), 'я писал', 'я написал'], [T('futuro'), 'я буду писать', 'я напишу']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele escreveu a carta até o fim» é:'), options: [T('Он писал письмо.'), T('Он пишет письмо.'), T('Он написал письмо.')], answer: 2, explanation: T('O resultado pede o perfectivo {написал}. {писал} não diz se a carta ficou pronta.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {читать} no passado: «она ___» («ela lia»).'), answer: 'читала', hint: T('O sujeito é feminino.'), explanation: T('Passado feminino: {-ла}.') },
    { kind: 'choose', prompt: T('Complete: «Каждый день он ___ книгу» («Todos os dias ele lia o livro»).'), options: [T('прочитал'), T('прочитать'), T('читал')], answer: 2, explanation: T('Ação repetida no passado: imperfectivo.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao passado de {быть}.'), pairs: [{ a: 'Иисус', b: 'был' }, { a: 'жизнь', b: 'была' }, { a: 'Слово', b: 'было' }, { a: 'люди', b: 'были' }], answer: [0, 1, 2, 3], explanation: T('Masculino, feminino, neutro e plural têm cada um o seu final.') },
  ],
};
