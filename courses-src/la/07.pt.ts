import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('In principio erat Verbum'),
  section: T('Leituras da Vulgata'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Estes cinco versículos usam frases curtas e poucas palavras. Leia cada um em voz alta antes de ver a explicação.

## Versículo 1

{In principio}: {in} com ablativo, «no princípio». {erat Verbum}: {Verbum} é o sujeito, e {erat} é o imperfeito de {sum}. {apud Deum}: {apud} «junto de» pede acusativo. Em {Deus erat Verbum}, os dois nomes estão no nominativo. O sujeito continua a ser {Verbum}, de quem se fala desde o começo: «a Palavra era Deus».

## Versículos 2 e 3

{Hoc} «este» é neutro e retoma {Verbum}.

{Omnia} «todas as coisas» é neutro plural. Por isso {facta sunt} «foram feitas» também está no neutro plural. {per ipsum} é «por meio dele», com acusativo. {sine ipso} é «sem ele», com ablativo.

## Versículos 4 e 5

{lux hominum} é «a luz dos homens»: {hominum} é genitivo plural. {lucet} «brilha» está no presente, no meio de verbos no passado: a luz continua a brilhar. {tenebræ} «as trevas» costuma vir no plural, e o verbo acompanha: {comprehenderunt} «compreenderam». {eam} «a» se refere a {lux}, que é feminino.`),
  vocab: [
    V('principium', 'principium', 'princípio (n.)'),
    V('apud', 'apud', 'junto de (+ acusativo)'),
    V('omnia', 'omnis', 'todas as coisas'),
    V('ipse', 'ipse', 'ele mesmo'),
    V('facta', 'facio', 'feitas'),
    V('hominum', 'homo', 'dos homens'),
    V('luceo', 'luceo', 'brilhar (inf. lucere)'),
    V('tenebræ', 'tenebræ', 'trevas (f. pl.)'),
    V('comprehendo', 'comprehendo', 'compreender, agarrar (inf. comprehendere)'),
    V('et', 'et', 'e'),
  ],
  rules: [
    { n: '1', text: T('{apud} pede acusativo: {apud Deum}.') },
    { n: '2', text: T('O verbo e o particípio seguem o neutro plural: {omnia facta sunt}.') },
    { n: '3', text: T('O pronome tem o gênero da palavra que substitui: {lux}, feminino, {eam}.') },
  ],
  notes: [
    { label: T('Compreender ou vencer'), text: T('{comprehendere} é primeiro «agarrar» e depois «entender». Por isso as traduções de João 1:5 se dividem entre «não a compreenderam» e «não a venceram».') },
  ],
  examples: [
    { text: 'In principio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum.', gloss: T('No princípio era a Palavra, e a Palavra estava junto de Deus, e a Palavra era Deus.') },
    { text: 'Omnia per ipsum facta sunt', gloss: T('Todas as coisas foram feitas por meio dele.') },
    { text: 'et vita erat lux hominum', gloss: T('E a vida era a luz dos homens.') },
    { text: 'et lux in tenebris lucet, et tenebræ eam non comprehenderunt', gloss: T('E a luz brilha nas trevas, e as trevas não a compreenderam.') },
  ],
  tables: [
    { caption: T('Preposição e caso no texto'), head: [T('Texto'), T('Caso'), T('Sentido')], rows: [['in principio', T('ablativo'), T('no princípio')], ['apud Deum', T('acusativo'), T('junto de Deus')], ['per ipsum', T('acusativo'), T('por meio dele')], ['sine ipso', T('ablativo'), T('sem ele')], ['in tenebris', T('ablativo'), T('nas trevas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que o texto diz {facta sunt}, com {-a}?'), options: [T('concorda com o feminino {vita}'), T('concorda com o neutro plural {omnia}'), T('concorda com {ipsum}')], answer: 1, explanation: T('{Omnia} é o sujeito, e o final {-a} aqui é neutro plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o versículo: «In ___ erat Verbum» (de {principium}).'), answer: 'principio', hint: T('Tempo «em que», ablativo singular.'), explanation: T('{in} de lugar ou tempo pede ablativo, e na segunda declinação ele termina em {-o}.') },
    { kind: 'choose', prompt: T('A que se refere {eam} no versículo 5?'), options: [T('às trevas'), T('à luz'), T('ao princípio')], answer: 1, explanation: T('{eam} é feminino singular, como {lux}. {tenebræ} é o sujeito e está no plural.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'erat', b: T('era') }, { a: 'lucet', b: T('brilha') }, { a: 'facta sunt', b: T('foram feitas') }, { a: 'comprehenderunt', b: T('compreenderam') }], answer: [0, 1, 2, 3], explanation: T('{lucet} é o único destes verbos no presente.') },
  ],
};
