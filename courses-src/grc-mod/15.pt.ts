import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('O perfeito: έχω γράψει'),
  subtitle: T('έχω δει, είχα γράψει'),
  section: T('O verbo'),
  bibleRef: ['JHN.20.25'],
  body: C(`Com {έχω} e uma forma fixa em {-ει} o grego diz «tenho escrito, já escrevi»: {έχω γράψει}.

## A forma fixa

É a forma de «ele» que segue {να}: {να γράψει}, {έχω γράψει}; {να δει}, {έχω δει} «já vi»; {να πει}, {έχω πει}; {να έρθει}, {έχω έρθει}. Ela não muda. Quem muda é {έχω}: {έχουμε γράψει} «já escrevemos».

## Quando usar

Quando a ação passada importa agora, ou como experiência: {Έχεις διαβάσει το βιβλίο;} «Já leste o livro?», {Δεν έχω πάει στην Ελλάδα} «Nunca fui à Grécia».

## Quando não usar

Para contar o que aconteceu num momento dado, o grego prefere o aoristo: {Χθες είδα τον Πέτρο} «ontem vi Pedro».

## Já tinha escrito

{είχα} no lugar de {έχω} leva a ação mais para trás: {είχα γράψει} «eu tinha escrito». Com {θα}, {θα έχω γράψει} é «terei escrito».`),
  vocab: [
    V('Ελλάδα', 'Ελλάδα', 'Grécia'),
    V('ήδη', 'ήδη', 'já'),
    V('ακόμα', 'ακόμα', 'ainda'),
    V('ποτέ', 'ποτέ', 'nunca; alguma vez'),
    V('φορά', 'φορά', 'vez'),
    V('τελειώνω', 'τελειώνω', 'terminar'),
    V('χάνω', 'χάνω', 'perder'),
    V('αλλάζω', 'αλλάζω', 'mudar'),
    V('φεύγω', 'φεύγω', 'partir, ir embora'),
    V('δει', 'βλέπω', 'visto, com έχω'),
  ],
  rules: [
    { n: '1', text: T('Perfeito: {έχω} + forma em {-ει}: {έχω γράψει}, {έχεις γράψει}, {έχει γράψει}.') },
    { n: '2', text: T('Só {έχω} muda; a forma em {-ει} é fixa.') },
    { n: '3', text: T('Com data marcada, aoristo: {χθες έγραψα}.') },
  ],
  notes: [
    { label: T('O perfeito antigo'), text: T('O grego do Novo Testamento fazia o perfeito numa palavra só, às vezes com repetição da primeira consoante: {γέγραπται} «está escrito», do mesmo {γράφω}. Essas formas saíram do uso, e {έχω} tomou o seu lugar.') },
  ],
  examples: [
    { text: 'ἑωράκαμεν τὸν κύριον', translit: 'eorákamen ton kírion', gloss: T('Grego antigo: Vimos o Senhor.') },
    { text: 'Έχουμε δει τον Κύριο.', translit: 'ékhume dhi ton kírio', gloss: T('O mesmo em grego de hoje: Vimos o Senhor.') },
    { text: 'Όταν ήρθε η Μαρία, ο Πέτρος είχε φύγει.', translit: 'ótan írthe i maría, o pétros íkhe fíyi', gloss: T('Quando Maria chegou, Pedro tinha ido embora.') },
  ],
  tables: [
    { caption: T('Três tempos com έχω'), head: [T('Forma'), T('Exemplo'), T('Sentido')], rows: [['έχω + -ει', 'έχω διαβάσει', T('já li')], ['είχα + -ει', 'είχα διαβάσει', T('tinha lido')], ['θα έχω + -ει', 'θα έχω διαβάσει', T('terei lido')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós já comemos» (perfeito) é:'), options: [T('Έχουμε φάει.'), T('Έχουμε φάμε.'), T('Έχω φάμε.')], answer: 0, explanation: T('Só {έχω} mostra a pessoa; {φάει} fica fixo.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {γράφω} na forma fixa em {-ει}: «Έχω ___ το γράμμα» («já escrevi a carta»).'), answer: 'γράψει', hint: T('A forma de «ele» depois de {να}.'), explanation: T('De {να γράψει} vem {έχω γράψει}.') },
    { kind: 'choose', prompt: T('Com «ontem», que frase o grego usa para «vi Pedro»?'), options: [T('Χθες είδα τον Πέτρο.'), T('Χθες έχω δει τον Πέτρο.'), T('Χθες θα δω τον Πέτρο.')], answer: 0, explanation: T('Um momento passado preciso pede o aoristo.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'έχω πει', b: T('já disse') }, { a: 'είχα πει', b: T('tinha dito') }, { a: 'θα έχω πει', b: T('terei dito') }, { a: 'θα πω', b: T('direi') }], answer: [0, 1, 2, 3], explanation: T('{πει} não muda; o tempo está em {έχω}, {είχα} e {θα}.') },
  ],
};
