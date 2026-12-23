import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('As conjunções'),
  subtitle: T('because, so, although, while'),
  section: T('Conjunções e números'),
  bibleRef: ['1JN.4.19', 'PSA.23.4', 'JHN.9.4'],
  body: C(`A conjunção liga frases e mostra a relação entre elas.

## Causa e consequência

{because} «porque» traz a causa: {he wept because he was sad}. {so} «por isso» traz a consequência: {he was sad, so he wept}. Antes de um nome usa-se {because of}: {because of the rain} «por causa da chuva».

«Porque» na resposta é {because}; «por que» na pergunta é {why}.

## Contraste

{but} «mas», {although} e {though} «embora»: {although he was tired, he went on}. Uma conjunção basta, sem {but} na segunda parte. Antes de um nome usa-se {in spite of} «apesar de».

## Tempo

{when} «quando», {while} «enquanto», {before} «antes que», {after} «depois que», {until} «até que». Para o futuro, elas pedem o presente: {when he comes, I will tell him} «quando ele vier, eu lhe direi».

## yet

{yet} tem dois usos. Como conjunção, é «contudo»: {he was poor, yet he gave}. Como advérbio, é «ainda» em negações e perguntas: {not yet}.

## Na KJV

{for} liga muitas frases com o sentido de «pois, porque»: {for thou art with me}. Hoje, na conversa, se diz {because}.`),
  vocab: [
    V('because', 'because', 'porque'),
    V('so', 'so', 'por isso'),
    V('but', 'but', 'mas'),
    V('although', 'although', 'embora'),
    V('though', 'though', 'embora, ainda que'),
    V('while', 'while', 'enquanto'),
    V('before', 'before', 'antes que, antes de'),
    V('after', 'after', 'depois que, depois de'),
    V('tired', 'tired', 'cansado'),
    V('rain', 'rain', 'chuva'),
  ],
  rules: [
    { n: '1', text: T('{because} + frase; {because of} + nome.') },
    { n: '2', text: T('{although} ou {but}: um só por frase.') },
    { n: '3', text: T('Depois de {when}, {until}, {before} e {after}, o futuro se diz com o presente.') },
  ],
  notes: [
    { label: T('though e thought'), text: T('Não confunda {though} «embora» com {thought} «pensou, pensamento» nem com {through} «através de». A escrita é parecida; o som, não.') },
  ],
  examples: [
    { text: 'We love him, because he first loved us', gloss: T('Nós o amamos porque ele nos amou primeiro.') },
    { text: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil', gloss: T('Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum.') },
    { text: 'I must work the works of him that sent me, while it is day', gloss: T('É necessário que eu faça as obras daquele que me enviou, enquanto é dia.') },
    { text: 'Wait here until she comes.', gloss: T('Espere aqui até que ela venha.') },
  ],
  tables: [
    { caption: T('Pares que se confundem'), head: [T('Antes de frase'), T('Antes de nome'), T('Sentido')], rows: [['because it rained', 'because of the rain', T('causa')], ['although it rained', 'in spite of the rain', T('contraste')], ['while it rained', 'during the rain', T('tempo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Although he was tired, but he went on.'), T('Although he was tired, he went on.'), T('Because of he was tired, he slept.')], answer: 1, explanation: T('Com {although} não se usa {but}, e {because of} pede um nome.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «He was ill, ___ he stayed at home» («Ele estava doente, por isso ficou em casa»).'), answer: 'so', hint: T('Traz a consequência; duas letras.'), explanation: T('{so} apresenta a consequência; {because} apresentaria a causa.') },
    { kind: 'choose', prompt: T('«Quando ela vier, eu lhe direi» é:'), options: [T('When she will come, I will tell her.'), T('When she comes, I will tell her.'), T('When she will come, I tell her.')], answer: 1, explanation: T('Depois de {when}, o futuro se diz com o presente; {will} fica na outra parte.') },
    { kind: 'match', prompt: T('Ligue a conjunção à ideia.'), pairs: [{ a: 'because', b: T('causa') }, { a: 'so', b: T('consequência') }, { a: 'although', b: T('contraste') }, { a: 'while', b: T('tempo') }], answer: [0, 1, 2, 3], explanation: T('Cada conjunção mostra uma relação diferente entre as duas partes.') },
  ],
};
