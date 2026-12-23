import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('O imperfeito'),
  subtitle: T('hablaba, tenía, era'),
  section: T('Os verbos'),
  bibleRef: ['1CO.13.11', 'LUK.2.8', 'LUK.15.11', 'LUK.15.20'],
  body: C(`O imperfeito mostra o passado por dentro, sem dizer quando começou ou acabou. Serve para o cenário, o costume e a descrição.

## As formas

{-ar} faz {-aba}: {hablaba}, {hablabas}, {hablaba}, {hablábamos}. Escreve-se com {b}, não com «v». {-er} e {-ir} fazem {-ía}, com acento em todas as pessoas: {tenía}, {tenías}, {vivíamos}.

## Só três irregulares

{ser}: {era}, {eras}, {era}, {éramos}. {ir}: {iba}, {ibas}, {iba}, {íbamos}. {ver}: {veía}, {veías}.

## Quando usar

Cenário: {había pastores} «havia pastores». Costume: {oraba cada día} «orava todo dia». Descrição e idade: {era joven}, {tenía doce años} «tinha doze anos».

## Os dois juntos

O imperfeito pinta o fundo, e o pretérito traz o fato: {dormía cuando llegó el ángel} «dormia quando chegou o anjo».`),
  vocab: [
    V('dormir', 'dormir', 'dormir'),
    V('orar', 'orar', 'orar'),
    V('cada', 'cada', 'cada'),
    V('año', 'año', 'ano'),
    V('región', 'región', 'região'),
    V('cuando', 'cuando', 'quando'),
    V('lejos', 'lejos', 'longe'),
    V('noche', 'noche', 'noite'),
    V('mientras', 'mientras', 'enquanto'),
    V('haber', 'haber', 'haver'),
  ],
  rules: [
    { n: '1', text: T('{-ar}: {-aba}. {-er} e {-ir}: {-ía}.') },
    { n: '2', text: T('Irregulares: {era}, {iba}, {veía}.') },
    { n: '3', text: T('Fundo e costume: imperfeito. Fato terminado: pretérito.') },
  ],
  notes: [
    { label: T('había'), text: T('{había} é o passado de {hay} e não muda no plural: {había un pozo}, {había muchos pastores}.') },
  ],
  examples: [
    { text: 'Cuando yo era niño, hablaba como niño', gloss: T('Quando eu era menino, falava como menino.') },
    { text: 'Había pastores en la misma región', gloss: T('Havia pastores naquela mesma região.') },
    { text: 'Y cuando aún estaba lejos, lo vio su padre', gloss: T('E, quando ainda estava longe, seu pai o viu.') },
  ],
  tables: [
    { caption: T('O imperfeito'), head: [T('Pessoa'), 'hablar', 'tener', 'ser', 'ir'], rows: [['yo', 'hablaba', 'tenía', 'era', 'iba'], ['tú', 'hablabas', 'tenías', 'eras', 'ibas'], ['él, ella, usted', 'hablaba', 'tenía', 'era', 'iba'], ['nosotros', 'hablábamos', 'teníamos', 'éramos', 'íbamos'], ['vosotros', 'hablabais', 'teníais', 'erais', 'ibais'], ['ellos, ustedes', 'hablaban', 'tenían', 'eran', 'iban']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {estaba lejos cuando lo vio su padre}, qual verbo traz o fato?'), options: [T('vio'), T('estaba'), T('os dois')], answer: 0, explanation: T('{vio} é pretérito: aconteceu num momento. {estaba} é imperfeito: descreve a situação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Un hombre ___ dos hijos» ({tener}, imperfeito).'), answer: 'tenía', hint: T('Verbo em {-er}, terceira pessoa.'), explanation: T('Assim começa a parábola de Lucas 15:11: a situação da família se descreve no imperfeito.') },
    { kind: 'choose', prompt: T('«Nós íamos» ({ir}) é:'), options: [T('íbamos'), T('íamos'), T('veíamos')], answer: 0, explanation: T('{ir} tem um imperfeito próprio, com {b}: {iba}, {íbamos}.') },
    { kind: 'match', prompt: T('Ligue o pretérito ao imperfeito do mesmo verbo.'), pairs: [{ a: 'habló', b: 'hablaba' }, { a: 'tuvo', b: 'tenía' }, { a: 'vio', b: 'veía' }, { a: 'hizo', b: 'hacía' }], answer: [0, 1, 2, 3], explanation: T('O pretérito muda muito de um verbo a outro; o imperfeito é quase todo regular.') },
  ],
};
