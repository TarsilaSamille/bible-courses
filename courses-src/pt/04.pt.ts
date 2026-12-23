import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('O passado: amou e amava'),
  subtitle: T('falou, falava; foi, era; veio, vinha'),
  section: T('O verbo: forma e tempo'),
  bibleRef: ['JHN.3.16', 'JHN.1.4', 'JHN.1.11', '1CO.13.11'],
  body: C(`O português conta o passado sobretudo com dois tempos. Eles não diferem na distância no tempo, e sim no modo de olhar o fato.

## O perfeito: fato completo

{amou}, {recebeu}, {partiu}. O pretérito perfeito mostra a ação como um todo terminado: {Deus amou o mundo}. É ele que faz a história andar.

## O imperfeito: cenário e costume

{amava}, {recebia}, {partia}. O pretérito imperfeito mostra a ação por dentro, sem dizer o fim. Serve para o que durava, para o costume e para a descrição: {falava como menino} «costumava falar assim».

## As terminações do imperfeito

{-ar} faz {-ava}: {falava}, {falávamos}. {-er} e {-ir} fazem {-ia}: {recebia}, {partia}. Irregulares há poucos: {era} de {ser}, {tinha} de {ter}, {vinha} de {vir}, {punha} de {pôr}.

## Perfeitos irregulares

{foi}, {esteve}, {teve}, {veio}, {fez}, {disse}, {viu}, {deu}. São muito comuns nas narrativas. {disse} é «ele falou» e também «eu falei».

## amamos

No Brasil, «nós» é igual no presente e no perfeito dos verbos regulares: {amamos}, {recebemos}, {partimos}. O contexto decide. Em Portugal, o perfeito em {-ar} leva acento: {amámos}.`),
  vocab: [
    V('mundo', 'mundo', 'a terra e quem nela vive'),
    V('vida', 'vida', 'existência'),
    V('menino', 'menino', 'criança do sexo masculino'),
    V('falar', 'falar', 'usar palavras'),
    V('pôr', 'pôr', 'colocar'),
    V('dar', 'dar', 'entregar'),
    V('filho', 'filho', 'quem nasceu de alguém'),
    V('ontem', 'ontem', 'no dia antes de hoje'),
    V('sempre', 'sempre', 'em todo tempo'),
    V('quando', 'quando', 'no tempo em que'),
  ],
  rules: [
    { n: '1', text: T('Fato completo: perfeito. Cenário, costume, descrição: imperfeito.') },
    { n: '2', text: T('Imperfeito: {-ava} em {-ar}, {-ia} em {-er} e {-ir}.') },
    { n: '3', text: T('{-aram}, {-eram}, {-iram} são o «eles» do perfeito: {amaram}, {receberam}, {partiram}.') },
  ],
  notes: [
    { label: T('foi: dois verbos'), text: T('{foi} pertence a {ser} e a {ir}. {foi pastor} é de {ser}; {foi para a casa} é de {ir}.') },
  ],
  examples: [
    { text: 'Deus amou o mundo de tal maneira', gloss: T('Deus teve tão grande amor pelo mundo.') },
    { text: 'a vida era a luz dos homens', gloss: T('A vida iluminava os homens.') },
    { text: 'Quando eu era menino, falava como menino', gloss: T('Na infância, eu falava como criança.') },
    { text: 'os seus não o receberam', gloss: T('O seu povo não o acolheu.') },
  ],
  tables: [
    { caption: T('Os dois passados'), head: [T('Pessoa'), T('falar, perfeito'), T('falar, imperfeito'), T('receber, perfeito'), T('receber, imperfeito')], rows: [['eu', 'falei', 'falava', 'recebi', 'recebia'], ['tu', 'falaste', 'falavas', 'recebeste', 'recebias'], ['ele, você', 'falou', 'falava', 'recebeu', 'recebia'], ['nós', 'falamos', 'falávamos', 'recebemos', 'recebíamos'], ['vós', 'falastes', 'faláveis', 'recebestes', 'recebíeis'], ['eles, vocês', 'falaram', 'falavam', 'receberam', 'recebiam']] },
    { caption: T('Perfeito e imperfeito de verbos comuns, com «ele»'), head: [T('Verbo'), T('Perfeito'), T('Imperfeito')], rows: [['ser', 'foi', 'era'], ['ter', 'teve', 'tinha'], ['vir', 'veio', 'vinha'], ['fazer', 'fez', 'fazia'], ['dizer', 'disse', 'dizia'], ['ver', 'viu', 'via']] },
  ],
  exercise: { kind: 'choose', prompt: T('{eles creram} mostra:'), options: [T('um costume antigo'), T('um fato completo'), T('um fato futuro')], answer: 1, explanation: T('{-eram} é o «eles» do perfeito. O costume seria {criam}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o costume: «Ele sempre ___ aos pobres» (falar).'), answer: 'falava', hint: T('É o imperfeito.'), explanation: T('Costume no passado pede imperfeito, e {-ar} faz {-ava}.') },
    { kind: 'choose', prompt: T('Em {Ontem ele foi para casa}, {foi} vem de:'), options: [T('ser'), T('ir'), T('ficar')], answer: 1, explanation: T('Há movimento para um lugar, e por isso é o verbo {ir}.') },
    { kind: 'match', prompt: T('Ligue o perfeito ao imperfeito do mesmo verbo.'), pairs: [{ a: 'veio', b: 'vinha' }, { a: 'fez', b: 'fazia' }, { a: 'disse', b: 'dizia' }, { a: 'teve', b: 'tinha' }], answer: [0, 1, 2, 3], explanation: T('Os pares são de {vir}, {fazer}, {dizer} e {ter}.') },
  ],
};
