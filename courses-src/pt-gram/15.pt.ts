import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Os tempos e os modos do verbo'),
  subtitle: T('amei, amava, amarei, se me amardes'),
  section: T('A flexão e a concordância'),
  bibleRef: ['JHN.14.15', 'PSA.23.4', 'JHN.3.16'],
  body: C(`O modo mostra a atitude de quem fala; o tempo situa o fato.

## O indicativo

Apresenta o fato como certo. O presente é {amo}. O pretérito perfeito é um passado concluído, {amei}. O imperfeito é um passado em curso ou repetido, {amava}. O mais-que-perfeito é anterior a outro passado, {amara} ou {tinha amado}. O futuro do presente é {amarei}. O futuro do pretérito, {amaria}, depende muitas vezes de uma condição.

## O subjuntivo

Apresenta o fato como desejo, dúvida ou hipótese. O presente é {que eu ame}, o imperfeito é {se eu amasse} e o futuro é {se eu amar}, {quando eu amar}.

## O imperativo

Expressa ordem ou pedido: {ama}, {amai}.

## As formas nominais

São o infinitivo, {amar}; o gerúndio, {amando}; e o particípio, {amado}. Sozinhas, não indicam tempo.`),
  vocab: [
    V('tempo', 'tempo', 'categoria que situa o fato'),
    V('modo', 'modo', 'atitude de quem fala'),
    V('indicativo', 'indicativo', 'modo do fato certo'),
    V('subjuntivo', 'subjuntivo', 'modo da hipótese e do desejo'),
    V('guardareis', 'guardar', 'cumprireis'),
    V('mandamentos', 'mandamento', 'ordens de Deus'),
    V('temeria', 'temer', 'teria medo de'),
    V('mal', 'mal', 'o que prejudica'),
  ],
  rules: [
    { n: '1', text: T('Perfeito: fato concluído. Imperfeito: fato em curso ou habitual no passado.') },
    { n: '2', text: T('Depois de {se} e {quando}, com ideia de futuro, use o futuro do subjuntivo.') },
    { n: '3', text: T('{se} + imperfeito do subjuntivo pede o futuro do pretérito: {se eu amasse, guardaria}.') },
  ],
  notes: [
    { label: T('{amar}, duas leituras'), text: T('Nos verbos regulares, o futuro do subjuntivo é igual ao infinitivo pessoal: {amar}, {amares}, {amarmos}, {amardes}, {amarem}. O que decide é a palavra que vem antes: {se me amardes} é futuro do subjuntivo; {para amardes} é infinitivo.') },
  ],
  examples: [
    { text: 'Se me amardes, guardareis os meus mandamentos', gloss: T('«Amardes» é futuro do subjuntivo; «guardareis» é futuro do presente do indicativo.') },
    { text: 'não temeria mal algum', gloss: T('«Temeria» é futuro do pretérito, primeira pessoa do singular.') },
    { text: 'Deus amou o mundo', gloss: T('«Amou» é pretérito perfeito: fato concluído.') },
  ],
  tables: [
    { caption: T('{amar} com «eu»'), head: [T('Tempo'), T('Indicativo'), T('Subjuntivo')], rows: [[T('presente'), 'amo', 'que eu ame'], ['pretérito perfeito', 'amei', '–'], [T('pretérito imperfeito'), 'amava', 'se eu amasse'], [T('mais-que-perfeito'), 'amara', '–'], [T('futuro do presente'), 'amarei', '–'], [T('futuro do pretérito'), 'amaria', '–'], [T('futuro do subjuntivo'), '–', 'se eu amar']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {se me amardes}, {amardes} é:'), options: [T('futuro do subjuntivo'), T('futuro do presente'), T('imperfeito do subjuntivo')], answer: 0, explanation: T('Vem depois de {se} e fala de uma condição futura. O imperfeito seria {amásseis}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o presente do subjuntivo de {amar}: «Deus quer que eu ___ o próximo.»'), answer: 'ame', hint: T('Verbos em {-ar} trocam a vogal temática por {-e} neste tempo.'), explanation: T('{querer que} pede subjuntivo, porque exprime vontade.') },
    { kind: 'choose', prompt: T('{Ele estava com Deus}: em que tempo está {estava}?'), options: [T('pretérito imperfeito'), T('pretérito perfeito'), T('mais-que-perfeito')], answer: 0, explanation: T('O final {-ava} é do imperfeito: um estado que dura no passado.') },
    { kind: 'match', prompt: T('Ligue a forma ao tempo.'), pairs: [{ a: 'amei', b: 'pretérito perfeito' }, { a: 'amava', b: T('pretérito imperfeito') }, { a: 'amarei', b: T('futuro do presente') }, { a: 'amaria', b: T('futuro do pretérito') }], answer: [0, 1, 2, 3], explanation: T('O {-va-} é do imperfeito, e o {-ria} é do futuro do pretérito.') },
  ],
};
