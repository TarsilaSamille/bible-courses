import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('O condicional'),
  subtitle: T('je voudrais, il viendrait, je l’aurais dit'),
  section: T('Os verbos'),
  bibleRef: ['JHN.14.2', 'JHN.14.7', 'JHN.4.10', 'JHN.11.32'],
  body: C(`O condicional corresponde ao nosso «falaria»: um desejo, um pedido gentil ou algo que depende de uma condição.

## A forma

Raiz do futuro + finais do imperfeito: {je parlerais}, {tu parlerais}, {il parlerait}, {nous parlerions}, {vous parleriez}, {ils parleraient}. Os irregulares usam a mesma raiz do futuro: {je serais}, {j’aurais}, {j’irais}.

## O pedido gentil

{je voudrais de l’eau} «eu queria água, gostaria de água». {je veux} soa brusco.

## Com si

{si} + imperfeito, e na outra parte o condicional: {si j’avais le temps, je lirais} «se eu tivesse tempo, leria». Depois desse {si} não se põe condicional.

## O condicional passado

{avoir} ou {être} no condicional + particípio: {je l’aurais dit} «eu o teria dito», {il serait venu} «ele teria vindo». Fala do que não aconteceu.

## O futuro visto do passado

{il a dit qu’il viendrait} «ele disse que viria».`),
  vocab: [
    V('si', 'si', 'se'),
    V('temps', 'temps', 'tempo'),
    V('don', 'don', 'dom, dádiva'),
    V('peut-être', 'peut-être', 'talvez'),
    V('aider', 'aider', 'ajudar'),
    V('chemin', 'chemin', 'caminho'),
    V('mort', 'mort', 'morto; morte'),
    V('souhaiter', 'souhaiter', 'desejar'),
    V('cela', 'cela', 'isso'),
    V('aussi', 'aussi', 'também'),
  ],
  rules: [
    { n: '1', text: T('Raiz do futuro + finais do imperfeito.') },
    { n: '2', text: T('{si} + imperfeito, … condicional.') },
    { n: '3', text: T('Condicional passado: {aurais} ou {serais} + particípio.') },
  ],
  notes: [
    { label: T('Uma forma antiga em João 11'), text: T('Maria diz {si tu eusses été ici} «se tivesses estado aqui». É literário; hoje se diz {si tu avais été ici}. A outra parte está no condicional passado: {mon frère ne serait pas mort}.') },
  ],
  examples: [
    { text: 'Si vous me connaissiez, vous connaîtriez aussi mon Père', gloss: T('Se me conhecêsseis, conheceríeis também meu Pai.') },
    { text: 'Si cela n’était pas, je vous l’aurais dit', gloss: T('Se não fosse assim, eu vo-lo teria dito.') },
    { text: 'mon frère ne serait pas mort', gloss: T('Meu irmão não teria morrido.') },
  ],
  tables: [
    { caption: T('Três finais, três tempos'), head: [T('Pessoa'), T('Imperfeito'), T('Futuro'), T('Condicional')], rows: [['je', 'parlais', 'parlerai', 'parlerais'], ['tu', 'parlais', 'parleras', 'parlerais'], ['il, elle', 'parlait', 'parlera', 'parlerait'], ['nous', 'parlions', 'parlerons', 'parlerions'], ['vous', 'parliez', 'parlerez', 'parleriez'], ['ils, elles', 'parlaient', 'parleront', 'parleraient']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Se eu tivesse tempo, leria» é:'), options: [T('Si j’aurais le temps, je lirais'), T('Si j’avais le temps, je lirais'), T('Si j’ai le temps, je lirais')], answer: 1, explanation: T('{si} leva o imperfeito, e o condicional fica na outra parte.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Je ___ de l’eau» (vouloir, condicional).'), answer: 'voudrais', hint: T('Pedido gentil. A raiz é a do futuro.'), explanation: T('Raiz {voudr-} mais o final {-ais}.') },
    { kind: 'choose', prompt: T('{il serait venu} quer dizer:'), options: [T('ele virá'), T('ele teria vindo'), T('ele tinha vindo')], answer: 1, explanation: T('{serait} é condicional de {être}, e com o particípio forma o condicional passado.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'tu parles', b: T('falas') }, { a: 'tu parlais', b: T('falavas') }, { a: 'tu parleras', b: T('falarás') }, { a: 'tu parlerais', b: T('falarias') }], answer: [0, 1, 2, 3], explanation: T('O {r} antes do final marca futuro e condicional; {-ais} marca imperfeito e condicional.') },
  ],
};
