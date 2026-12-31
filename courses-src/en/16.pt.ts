import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Quando usar the'),
  subtitle: T('the light, the first day, the poor'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.4.24', 'GEN.1.5', 'PSA.19.1', '1JN.4.8'],
  body: C(`{the} avisa que quem ouve sabe de que se fala. A pergunta útil é: «qual?». Se há resposta, use {the}.

## Já se sabe qual

Porque já foi dito: {I saw a man. The man was old.} «Vi um homem. O homem era idoso.» Porque a frase explica: {the light of the world}. Porque só há um naquele lugar: {the sun} «o sol», {the door} «a porta».

Também se usa com {first}, {last} e com o superlativo: {the first day} «o primeiro dia», {the best} «o melhor».

## the com plural

O plural leva {the} quando é definido: {the books on the table} «os livros sobre a mesa».

## Em geral, sem the

Para falar de uma classe inteira ou de uma ideia, plural e não contável vão sem artigo: {books are useful} «os livros são úteis», {love is patient} «o amor é paciente». O português põe «o»; o inglês, não.

## Um grupo de pessoas

{the} + adjetivo fala do grupo: {the poor} «os pobres». O verbo vai no plural: {the poor are here}.

## God

{God} é nome próprio e vai sem artigo: {God is love}. {a god} ou {the gods} falam de um deus ou de deuses.`),
  vocab: [
    V('sun', 'sun', 'sol'),
    V('door', 'door', 'porta'),
    V('table', 'table', 'mesa'),
    V('first', 'first', 'primeiro'),
    V('last', 'last', 'último'),
    V('poor', 'poor', 'pobre'),
    V('spirit', 'spirit', 'espírito'),
    V('worship', 'worship', 'adorar'),
    V('heaven', 'heaven', 'céu'),
    V('night', 'night', 'noite'),
  ],
  rules: [
    { n: '1', text: T('Se a pergunta «qual?» tem resposta, use {the}.') },
    { n: '2', text: T('Classe em geral: plural ou não contável sem artigo.') },
    { n: '3', text: T('Plural definido leva {the}: {the books on the table}.') },
  ],
  notes: [
    { label: T('O som de the'), text: T('Antes de consoante, a vogal é fraca: {the door}. Antes de som de vogal, soa como «i»: {the hour}. A escrita não muda.') },
  ],
  examples: [
    { text: 'God is a Spirit: and they that worship him must worship him in spirit and in truth', gloss: T('Deus é espírito, e os que o adoram devem adorá-lo em espírito e em verdade.') },
    { text: 'And God called the light Day, and the darkness he called Night', gloss: T('E Deus chamou à luz Dia, e às trevas chamou Noite.') },
    { text: 'The heavens declare the glory of God', gloss: T('Os céus declaram a glória de Deus.') },
    { text: 'Children need love.', gloss: T('As crianças precisam de amor.') },
  ],
  tables: [
    { caption: T('Definido ou geral'), head: [T('Com the'), T('Sem the')], rows: [['the books on the table', 'books are useful'], ['the bread she made', 'bread is good'], ['the love of God', 'love is patient'], ['the children in the house', 'children need love']] },
  ],
  exercise: { kind: 'choose', prompt: T('«As crianças precisam de amor», em geral, é:'), options: [T('The children need the love.'), T('Children need love.'), T('The children needs love.')], answer: 1, explanation: T('Falando de toda a classe, plural e não contável vão sem {the}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Close ___ door, please» («Feche a porta, por favor»).'), answer: 'the', hint: T('Quem ouve sabe qual é.'), explanation: T('Há uma porta conhecida, e a pergunta «qual?» tem resposta.') },
    { kind: 'choose', prompt: T('{the poor} quer dizer:'), options: [T('um homem pobre'), T('as pessoas pobres'), T('a pobreza')], answer: 1, explanation: T('{the} + adjetivo nomeia o grupo, com verbo no plural.') },
    { kind: 'match', prompt: T('Ligue o exemplo ao motivo.'), pairs: [{ a: 'the first day', b: T('número de ordem') }, { a: 'the sun', b: T('é único') }, { a: 'the light of the world', b: T('a frase explica qual') }, { a: 'God', b: T('nome próprio, sem artigo') }], answer: [0, 1, 2, 3], explanation: T('Em cada {the} a pergunta «qual?» tem resposta; {God} já é um nome.') },
  ],
};
