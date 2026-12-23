import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('A negação'),
  subtitle: T('δεν, μην, όχι, τίποτα'),
  section: T('Advérbios e negação'),
  bibleRef: ['JHN.15.5'],
  body: C(`O grego tem três palavras para «não», cada uma com seu lugar.

## δεν

Nega um fato, em qualquer tempo, e vem antes de tudo o que acompanha o verbo: {δεν γράφω}, {δεν έγραψα}, {δεν έχω γράψει}, {δεν θα γράψω}, {δεν το ξέρω}.

## μη, μην

Vai com {να}, com a proibição e com {ας}: {να μην πάω}, {Μη φοβάστε!}, {ας μην πάμε}. Escreve-se {μην} antes de vogal e de {κ}, {π}, {τ}, {ξ}, {ψ}, e em geral {μη} nos outros casos.

## όχι

É a resposta: {Όχι, ευχαριστώ} «Não, obrigado». Nega também uma palavra só: {όχι εγώ} «eu não».

## Ninguém, nada, nunca

{κανένας} ou {κανείς} «ninguém», {τίποτα} «nada», {ποτέ} «nunca», {πουθενά} «em lugar nenhum». Na frase eles pedem também {δεν}: {Δεν ξέρω τίποτα} «não sei nada», {Δεν ήρθε κανείς} «não veio ninguém». Sozinhos, como resposta, bastam: {Τίποτα}.

## Nem, nem

{ούτε … ούτε}: {Δεν έχω ούτε ψωμί ούτε νερό} «não tenho nem pão nem água».`),
  vocab: [
    V('όχι', 'όχι', 'não, como resposta'),
    V('κανένας', 'κανένας', 'ninguém, nenhum'),
    V('κανείς', 'κανένας', 'ninguém'),
    V('τίποτα', 'τίποτα', 'nada'),
    V('πουθενά', 'πουθενά', 'em lugar nenhum'),
    V('ούτε', 'ούτε', 'nem'),
    V('καταλαβαίνω', 'καταλαβαίνω', 'entender'),
    V('φόβος', 'φόβος', 'medo'),
    V('τέλος', 'τέλος', 'fim'),
    V('πια', 'πια', 'já não, com δεν'),
  ],
  rules: [
    { n: '1', text: T('Fato: {δεν}. Desejo e ordem: {μη}, {μην}. Resposta: {όχι}.') },
    { n: '2', text: T('Ordem: {δεν} + {θα} + pronome + verbo.') },
    { n: '3', text: T('{τίποτα}, {κανείς}, {ποτέ} na frase pedem {δεν}.') },
  ],
  notes: [
    { label: T('De onde vem δεν'), text: T('{δεν} é o que restou do antigo {οὐδέν} «nada». Em João 15:5 vemos a palavra inteira, junto de outra negação: {οὐ δύνασθε ποιεῖν οὐδέν} «não podeis fazer nada».') },
  ],
  examples: [
    { text: 'χωρὶς ἐμοῦ οὐ δύνασθε ποιεῖν οὐδέν', translit: 'khorís emú u dhínasthe piín udhén', gloss: T('Grego antigo: Sem mim não podeis fazer nada.') },
    { text: 'Χωρίς εμένα δεν μπορείτε να κάνετε τίποτα.', translit: 'khorís eména dhen boríte na kánete típota', gloss: T('Grego de hoje: Sem mim não podeis fazer nada.') },
    { text: 'Δεν θα σε ξεχάσω ποτέ.', translit: 'dhen tha se ksekháso poté', gloss: T('Nunca te esquecerei.') },
  ],
  tables: [
    { caption: T('Onde fica o «não»'), head: [T('Tempo'), T('Afirmação'), T('Negação')], rows: [[T('presente'), 'γράφω', 'δεν γράφω'], [T('aoristo'), 'έγραψα', 'δεν έγραψα'], [T('futuro'), 'θα γράψω', 'δεν θα γράψω'], [T('perfeito'), 'έχω γράψει', 'δεν έχω γράψει'], [T('com να'), 'να γράψω', 'να μη γράψω'], [T('ordem'), 'γράψε', 'μη γράψεις']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não irei» é:'), options: [T('Θα δεν πάω.'), T('Μη θα πάω.'), T('Δεν θα πάω.')], answer: 2, explanation: T('{δεν} vem antes de {θα}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «___ καταλαβαίνω τίποτα» («não entendo nada»).'), answer: 'δεν', hint: T('Nega um fato, no presente.'), explanation: T('{τίποτα} na frase vem acompanhado de {δεν}.') },
    { kind: 'choose', prompt: T('Alguém pergunta {Θέλεις νερό;}. Para recusar, você diz:'), options: [T('Δεν, ευχαριστώ.'), T('Μην, ευχαριστώ.'), T('Όχι, ευχαριστώ.')], answer: 2, explanation: T('Como resposta, «não» é {όχι}; {δεν} e {μην} precisam de um verbo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'κανείς', b: T('ninguém') }, { a: 'τίποτα', b: T('nada') }, { a: 'ποτέ', b: T('nunca') }, { a: 'πουθενά', b: T('em lugar nenhum') }], answer: [0, 1, 2, 3], explanation: T('Falam de pessoa, coisa, tempo e lugar.') },
  ],
};
