import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Alguém, ninguém, nada'),
  subtitle: T('nada me faltará, no hay nadie'),
  section: T('Os pronomes'),
  bibleRef: ['PSA.23.1', 'PSA.23.4', 'REV.3.20', 'LUK.15.16'],
  body: C(`Os indefinidos falam de pessoas e coisas sem dizer quais.

## Pares

{alguien} «alguém» e {nadie} «ninguém» são para pessoas. {algo} «algo» e {nada} «nada», para coisas. {alguno} «algum» e {ninguno} «nenhum» escolhem dentro de um grupo.

## As formas curtas

Antes de nome masculino singular: {algún día} «algum dia», {ningún hombre} «nenhum homem».

## A dupla negação

Se a palavra negativa vem depois do verbo, é preciso {no} antes: {no veo a nadie} «não vejo ninguém». Se vem antes do verbo, não se põe {no}: {nadie viene} «ninguém vem». O mesmo vale para {nada}, {nunca}, {ninguno} e {tampoco} «também não».

## todo e cada

{todo} concorda e leva artigo: {todo el pueblo} «todo o povo», {todos los días} «todos os dias». Sozinho, {todo} é «tudo». {cada} não muda: {cada día}.

## alguno depois do nome

Em frase negativa, {alguno} depois do nome vale «nenhum», com mais força: {No temeré mal alguno} «não temerei mal algum».`),
  vocab: [
    V('alguien', 'alguien', 'alguém'),
    V('nadie', 'nadie', 'ninguém'),
    V('algo', 'algo', 'algo'),
    V('nada', 'nada', 'nada'),
    V('alguno', 'alguno', 'algum'),
    V('ninguno', 'ninguno', 'nenhum'),
    V('todo', 'todo', 'todo, tudo'),
    V('cada', 'cada', 'cada'),
    V('tampoco', 'tampoco', 'também não'),
    V('mal', 'mal', 'mal'),
  ],
  rules: [
    { n: '1', text: T('Negativa depois do verbo: com {no}. Antes do verbo: sem {no}.') },
    { n: '2', text: T('{algún}, {ningún} antes de masculino singular.') },
    { n: '3', text: T('{todo} + artigo + nome: {todos los días}.') },
  ],
  notes: [
    { label: T('nadie com a'), text: T('{alguien} e {nadie} são pessoas, por isso levam o {a} quando recebem a ação: {no veo a nadie}, {llama a alguien}.') },
  ],
  examples: [
    { text: 'si alguno oye mi voz y abre la puerta, entraré a él', gloss: T('Se alguém ouve a minha voz e abre a porta, entrarei até ele.') },
    { text: 'No temeré mal alguno', gloss: T('Não temerei mal algum.') },
    { text: 'pero nadie le daba', gloss: T('Mas ninguém lhe dava nada.') },
  ],
  tables: [
    { caption: T('Afirmar e negar'), head: [T('Fala de'), T('Afirmativo'), T('Negativo')], rows: [[T('pessoas'), 'alguien', 'nadie'], [T('coisas'), 'algo', 'nada'], [T('um do grupo'), 'alguno', 'ninguno'], [T('tempo'), 'siempre', 'nunca'], [T('também'), 'también', 'tampoco']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Veo a nadie'), T('Nadie no veo'), T('No veo a nadie')], answer: 2, explanation: T('{nadie} vem depois do verbo, então {no} é necessário antes.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a forma curta de {ninguno}: «___ hombre».'), answer: 'ningún', hint: T('Cai a última vogal.'), explanation: T('Antes de nome masculino singular, {ninguno} vira {ningún}, com acento.') },
    { kind: 'choose', prompt: T('{No temeré mal alguno} quer dizer:'), options: [T('Temerei algum mal'), T('Não temerei certo mal, mas outros sim'), T('Não temerei nenhum mal')], answer: 2, explanation: T('Depois do nome, em frase negativa, {alguno} vale {ninguno}.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'alguien', b: 'nadie' }, { a: 'todo', b: 'nada' }, { a: 'alguno', b: 'ninguno' }, { a: 'también', b: 'tampoco' }], answer: [0, 1, 2, 3], explanation: T('{nadie} nega pessoas, {nada} nega coisas, {ninguno} nega dentro de um grupo.') },
  ],
};
