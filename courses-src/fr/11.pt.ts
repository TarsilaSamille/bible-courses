import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Palavras de tempo'),
  subtitle: T('aujourd’hui, toujours, jamais, depuis'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['JHN.8.35', 'MAT.6.11', 'LUK.15.20', '1CO.13.8'],
  body: C(`Estas palavras situam a ação: em que dia, com que frequência, há quanto tempo.

## O dia

{hier} «ontem», {aujourd’hui} «hoje», {demain} «amanhã», {maintenant} «agora», {bientôt} «em breve». {aujourd’hui} leva apóstrofo no meio e é uma palavra só.

## A frequência

{toujours} «sempre», {souvent} «muitas vezes», {parfois} «às vezes». Ficam em geral depois do verbo: {il prie souvent} «ele ora muitas vezes». {toujours} também pode ser «ainda, continua».

## Nunca e já não

{ne} … {jamais} é «nunca»; {ne} … {plus} é «já não, não mais». As duas partes cercam o verbo: {il ne dort jamais} «ele nunca dorme», {il n’est plus ici} «ele já não está aqui».

{déjà} é «já»; {encore} é «ainda» ou «de novo».

## Há quanto tempo

{depuis} + presente diz que a ação continua: {j’habite ici depuis deux ans} «moro aqui há dois anos». {il y a} marca um momento terminado: {il y a deux ans} «dois anos atrás». O português usa «há» nos dois casos.`),
  vocab: [
    V('aujourd’hui', 'aujourd’hui', 'hoje'),
    V('hier', 'hier', 'ontem'),
    V('demain', 'demain', 'amanhã'),
    V('maintenant', 'maintenant', 'agora'),
    V('toujours', 'toujours', 'sempre; ainda'),
    V('souvent', 'souvent', 'muitas vezes'),
    V('jamais', 'jamais', 'nunca, jamais'),
    V('déjà', 'déjà', 'já'),
    V('encore', 'encore', 'ainda; de novo'),
    V('depuis', 'depuis', 'desde, há'),
    V('an', 'an', 'ano'),
  ],
  rules: [
    { n: '1', text: T('{ne} … {jamais} e {ne} … {plus} cercam o verbo conjugado.') },
    { n: '2', text: T('Ação que continua: presente + {depuis}.') },
    { n: '3', text: T('Momento terminado: {il y a} + tempo.') },
  ],
  notes: [
    { label: T('Os dois plus'), text: T('{plus} é «mais» numa comparação e «não mais» com {ne}: {il est plus sage} «ele é mais sábio», {il n’est plus sage} «ele já não é sábio». Procure o {ne}.') },
  ],
  examples: [
    { text: 'le fils y demeure toujours', gloss: T('O filho permanece ali para sempre.') },
    { text: 'Donne-nous aujourd’hui notre pain quotidien', gloss: T('Dá-nos hoje o nosso pão de cada dia.') },
    { text: 'Comme il était encore loin', gloss: T('Quando ele ainda estava longe.') },
    { text: 'La charité ne périt jamais', gloss: T('O amor nunca perece.') },
  ],
  tables: [
    { caption: T('Frequência'), head: [T('Palavra'), T('Sentido'), T('Exemplo')], rows: [['toujours', T('sempre'), 'il prie toujours'], ['souvent', T('muitas vezes'), 'il prie souvent'], ['parfois', T('às vezes'), 'il prie parfois'], ['ne … plus', T('já não'), 'il ne prie plus'], ['ne … jamais', T('nunca'), 'il ne prie jamais']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Moro aqui há dois anos» é:'), options: [T('J’habite ici il y a deux ans'), T('J’habite ici encore deux ans'), T('J’habite ici depuis deux ans')], answer: 2, explanation: T('A pessoa ainda mora ali: presente + {depuis}. {il y a} fala de algo terminado.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Il ne dort ___» («ele nunca dorme»).'), answer: 'jamais', hint: T('O contrário de {toujours}.'), explanation: T('{ne} vem antes do verbo e {jamais} depois.') },
    { kind: 'choose', prompt: T('{Il n’est plus ici} quer dizer:'), options: [T('ele ainda está aqui'), T('ele nunca esteve aqui'), T('ele já não está aqui')], answer: 2, explanation: T('Com {ne}, {plus} é «já não»: antes estava, agora não.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'hier', b: T('ontem') }, { a: 'demain', b: T('amanhã') }, { a: 'maintenant', b: T('agora') }, { a: 'souvent', b: T('muitas vezes') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras dizem quando; {souvent} diz com que frequência.') },
  ],
};
