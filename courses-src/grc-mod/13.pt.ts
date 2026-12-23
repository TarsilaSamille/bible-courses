import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('O futuro: θα'),
  subtitle: T('θα γράψω, θα έρθει'),
  section: T('O verbo'),
  bibleRef: ['MAT.22.37', 'JHN.11.25'],
  body: C(`Quem aprendeu {να γράψω} já tem o futuro: basta trocar {να} por {θα}.

## Como se forma

{θα γράψω} «escreverei», {θα γράψεις} «escreverás», {θα έρθει} «ele virá», {θα δούμε} «veremos». {θα} não muda; só muda o final do verbo.

## Uma vez ou sempre

A escolha é a mesma de antes. {Αύριο θα γράψω στον Παύλο} «amanhã escreverei a Paulo», uma vez. {Θα γράφω κάθε μέρα} «escreverei todos os dias», repetido.

## Ser e ter

{είμαι} e {έχω} têm uma forma só: {θα είμαι} «serei, estarei», {θα έχω} «terei».

## A negação

{δεν} vem antes de {θα}: {Δεν θα πάω} «não irei».

## O futuro antigo

O grego do Novo Testamento fazia o futuro numa palavra só, com s: {ἀγαπήσεις} «amarás». Hoje a mesma sílaba aparece depois de {θα}: {θα αγαπήσεις}. {θα} nasceu do verbo {θέλω} «quero» junto com {να}.`),
  vocab: [
    V('θα', 'θα', 'partícula do futuro'),
    V('αύριο', 'αύριο', 'amanhã'),
    V('κάθε', 'κάθε', 'cada, todo'),
    V('μέρα', 'μέρα', 'dia'),
    V('πάντα', 'πάντα', 'sempre'),
    V('νύχτα', 'νύχτα', 'noite'),
    V('μαζί', 'μαζί', 'junto'),
    V('περιμένω', 'περιμένω', 'esperar, aguardar'),
    V('γυρίζω', 'γυρίζω', 'voltar'),
    V('χαρά', 'χαρά', 'alegria'),
  ],
  rules: [
    { n: '1', text: T('Futuro: {θα} + a mesma forma que vem depois de {να}.') },
    { n: '2', text: T('Ação única: {θα γράψω}. Repetida: {θα γράφω}.') },
    { n: '3', text: T('Negação: {δεν θα} + verbo.') },
  ],
  notes: [
    { label: T('Duas palavras para «dia»'), text: T('{ημέρα} e {μέρα} são a mesma palavra. A forma curta é a mais comum na conversa: {κάθε μέρα} «todos os dias». Depois de {κάθε} o nome fica no singular.') },
  ],
  examples: [
    { text: 'ἀγαπήσεις κύριον τὸν θεόν σου', translit: 'aghapísis kírion ton theón su', gloss: T('Grego antigo: Amarás o Senhor teu Deus.') },
    { text: 'Θα αγαπήσεις τον Κύριο, τον Θεό σου.', translit: 'tha aghapísis ton kírio, ton theó su', gloss: T('O mesmo em grego de hoje: Amarás o Senhor, teu Deus.') },
    { text: 'Αύριο θα είμαστε όλοι μαζί.', translit: 'ávrio tha ímaste óli mazí', gloss: T('Amanhã estaremos todos juntos.') },
  ],
  tables: [
    { caption: T('Uma vez e repetido'), head: [T('Verbo'), T('Uma vez'), T('Repetido')], rows: [['γράφω', 'θα γράψω', 'θα γράφω'], ['διαβάζω', 'θα διαβάσω', 'θα διαβάζω'], ['μιλάω', 'θα μιλήσω', 'θα μιλάω'], ['βλέπω', 'θα δω', 'θα βλέπω'], ['έρχομαι', 'θα έρθω', 'θα έρχομαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('«O Senhor virá» é:'), options: [T('Ο Κύριος να έρθει.'), T('Ο Κύριος θα έρθει.'), T('Ο Κύριος θα ήρθε.')], answer: 1, explanation: T('{θα} faz o futuro e pede a forma que segue {να}: {έρθει}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha no futuro, uma vez: «Αύριο ___ δω τον αδελφό μου» («amanhã verei meu irmão»).'), answer: 'θα', hint: T('A partícula do futuro.'), explanation: T('{θα} vem antes do verbo e não muda com a pessoa.') },
    { kind: 'choose', prompt: T('Que frase fala de um costume futuro?'), options: [T('Θα διαβάσω αύριο.'), T('Θα διαβάζω κάθε μέρα.'), T('Διάβασα χθες.')], answer: 1, explanation: T('Raiz do presente depois de {θα} indica repetição, e {κάθε μέρα} confirma.') },
    { kind: 'match', prompt: T('Ligue o presente ao futuro.'), pairs: [{ a: 'βλέπω', b: 'θα δω' }, { a: 'λέω', b: 'θα πω' }, { a: 'τρώω', b: 'θα φάω' }, { a: 'είμαι', b: 'θα είμαι' }], answer: [0, 1, 2, 3], explanation: T('O futuro usa a raiz do passado; {είμαι} usa a mesma forma do presente.') },
  ],
};
