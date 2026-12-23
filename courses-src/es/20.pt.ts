import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('A voz passiva'),
  subtitle: T('fue hecho, está escrito, se os dará'),
  section: T('Os verbos'),
  bibleRef: ['JHN.1.10', 'MAT.7.7', 'ROM.8.36'],
  body: C(`Na passiva, o sujeito não age: recebe a ação. O espanhol tem três maneiras de dizer isso.

## ser + particípio

{El mundo fue hecho por él} «o mundo foi feito por ele». O particípio concorda com o sujeito: {las cosas fueron hechas} «as coisas foram feitas». Quem age vem com {por}.

## se + verbo

É a forma mais comum no dia a dia, quando não se diz quem age: {se abre la puerta} «abre-se a porta». O verbo concorda com a coisa: {se venden casas} «vendem-se casas», no plural.

## estar + particípio

Mostra o resultado, não a ação: {está escrito} «está escrito». Compare {la puerta fue abierta}, alguém abriu, com {la puerta está abierta}, é assim que ela se encontra.

## Quando ninguém é nomeado

Também se usa a terceira pessoa do plural: {llaman a la puerta} «batem à porta». E {se} + verbo no singular pode valer para as pessoas em geral: {aquí se vive bien} «aqui se vive bem».`),
  vocab: [
    V('abrir', 'abrir', 'abrir'),
    V('cerrar', 'cerrar', 'fechar'),
    V('por', 'por', 'por'),
    V('cosa', 'cosa', 'coisa'),
    V('vender', 'vender', 'vender'),
    V('hallar', 'hallar', 'achar, encontrar'),
    V('santificar', 'santificar', 'santificar'),
    V('aquí', 'aquí', 'aqui'),
    V('nombre', 'nombre', 'nome'),
    V('llamado', 'llamar', 'chamado'),
  ],
  rules: [
    { n: '1', text: T('{ser} + particípio que concorda + {por}.') },
    { n: '2', text: T('Com {se}, o verbo concorda com a coisa: {se venden casas}.') },
    { n: '3', text: T('{estar} + particípio: o resultado.') },
  ],
  notes: [
    { label: T('Deus sem ser nomeado'), text: T('Em {se os dará} «vos será dado», de Mateus 7:7, não se diz quem dá. O contexto, no versículo 11, mostra que é o Pai.') },
  ],
  examples: [
    { text: 'el mundo por él fue hecho', gloss: T('O mundo foi feito por ele.') },
    { text: 'Pedid, y se os dará', gloss: T('Pedi, e vos será dado.') },
    { text: 'Como está escrito', gloss: T('Como está escrito') },
  ],
  tables: [
    { caption: T('Três maneiras'), head: [T('Forma'), T('Exemplo'), T('O que mostra')], rows: [[T('ser + particípio'), 'La carta fue escrita por Pablo', T('a ação e quem age')], [T('se + verbo'), 'Se escribió una carta', T('a ação, sem quem age')], [T('estar + particípio'), 'La carta está escrita', T('o resultado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Las cosas fueron hecho por él'), T('Las cosas fue hechas por él'), T('Las cosas fueron hechas por él')], answer: 2, explanation: T('O verbo vai no plural, e o particípio concorda: {cosas}, {hechas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Se ___ casas» ({vender}, presente).'), answer: 'venden', hint: T('O verbo olha para {casas}.'), explanation: T('Com {se}, a coisa vendida é o sujeito: {casas} é plural, e o verbo também.') },
    { kind: 'choose', prompt: T('{La puerta está cerrada} diz:'), options: [T('quem fechou a porta'), T('que alguém vai fechar a porta'), T('em que estado a porta se encontra')], answer: 2, explanation: T('{estar} + particípio mostra o resultado. Para a ação se diria {fue cerrada}.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao resto da frase.'), pairs: [{ a: 'El libro', b: 'fue escrito' }, { a: 'La carta', b: 'fue escrita' }, { a: 'Los libros', b: 'fueron escritos' }, { a: 'Las cartas', b: 'fueron escritas' }], answer: [0, 1, 2, 3], explanation: T('Com {ser}, o particípio segue o gênero e o número do sujeito.') },
  ],
};
