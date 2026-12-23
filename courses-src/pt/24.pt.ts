import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('O futuro e a hipótese'),
  subtitle: T('se ele vier, virei; se eu soubesse, diria'),
  section: T('Os modos do verbo'),
  bibleRef: ['JHN.11.21', 'PSA.23.4', 'MAT.12.7', 'REV.1.8'],
  body: C(`Já vimos {se} com o futuro do subjuntivo. Falta a hipótese irreal, a do que não é ou não foi.

## O imperfeito do subjuntivo

Tira-se {-ram} do «eles» do perfeito e põe-se {-sse}: {falaram}, {falasse}; {souberam}, {soubesse}; {tiveram}, {tivesse}; {foram}, {fosse}. Com {nós} e {vós}: {falássemos}, {falásseis}.

## Três tipos de hipótese

Possível no futuro: {Se ele vier, falarei com ele}. Verbo em futuro do subjuntivo e futuro.

Irreal agora: {Se eu soubesse, diria}. Verbo em {-sse} e condicional. Não sei, por isso não digo.

Irreal no passado: {se tu estivesses aqui, meu irmão não teria morrido}. O segundo verbo é {teria} + particípio: o fato já aconteceu de outro modo.

## ainda que

Também pede subjuntivo: {Ainda que eu andasse pelo vale}, {não temeria}. Imagina-se o pior caso, e a resposta é o condicional.

## haver de

{há de vir} é «virá», com tom de certeza. {hei de cantar} é «cantarei com certeza».

## como se

Compara com algo irreal: {falava como se fosse rei}.`),
  vocab: [
    V('soubesse', 'saber', 'tivesse conhecimento'),
    V('fosse', 'ser', 'tivesse tal natureza'),
    V('andar', 'andar', 'caminhar'),
    V('sombra', 'sombra', 'lugar sem luz direta'),
    V('ainda que', 'ainda que', 'mesmo que'),
    V('morrer', 'morrer', 'deixar de viver'),
    V('condenar', 'condenar', 'declarar culpado'),
    V('inocente', 'inocente', 'sem culpa'),
    V('como se', 'como se', 'do modo que seria se'),
    V('talvez', 'talvez', 'pode ser que'),
  ],
  rules: [
    { n: '1', text: T('Futuro possível: {se} + futuro do subjuntivo + futuro.') },
    { n: '2', text: T('Irreal agora: {se} + {-sse} + condicional.') },
    { n: '3', text: T('Irreal no passado: {teria} + particípio na resposta.') },
  ],
  notes: [
    { label: T('Se tivesse estado'), text: T('Hoje a hipótese irreal no passado prefere {tivesse} + particípio também depois de {se}: {se tu tivesses estado aqui}. A Almeida diz {se tu estivesses aqui} com o mesmo sentido em João 11.21.') },
  ],
  examples: [
    { text: 'se tu estivesses aqui, meu irmão não teria morrido', gloss: T('Tu não estavas, e por isso ele morreu.') },
    { text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum', gloss: T('Mesmo passando pelo vale escuro, eu não teria medo.') },
    { text: 'que é, e que era, e que há de vir', gloss: T('Que existe, que existia e que virá.') },
  ],
  tables: [
    { caption: T('As três hipóteses'), head: [T('Tipo'), T('Depois de se'), T('Resposta')], rows: [[T('possível no futuro'), 'se ele vier', 'falarei'], [T('irreal agora'), 'se eu soubesse', 'diria'], [T('irreal no passado'), 'se eu tivesse sabido', 'teria dito']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Se eu fosse rei, daria pão a todos} diz que:'), options: [T('não sou rei'), T('fui rei'), T('serei rei amanhã')], answer: 0, explanation: T('{-sse} com condicional fala do que não é real agora.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Se ele ___ a verdade, falaria» (saber).'), answer: 'soubesse', hint: T('Parta do «eles» do perfeito e ponha {-sse}.'), explanation: T('{souberam} sem {-ram}, com {-sse}, dá {soubesse}.') },
    { kind: 'choose', prompt: T('Qual frase fala de algo ainda possível?'), options: [T('Se ele vier, ficaremos.'), T('Se ele viesse, ficaríamos.'), T('Se ele tivesse vindo, teríamos ficado.')], answer: 0, explanation: T('O futuro do subjuntivo deixa a porta aberta; as outras formas imaginam o que não se espera ou já não ocorreu.') },
    { kind: 'match', prompt: T('Ligue o começo ao final.'), pairs: [{ a: 'Se tu vieres amanhã,', b: 'eu te verei' }, { a: 'Se tu viesses hoje,', b: 'eu te veria' }, { a: 'Se tu tivesses vindo ontem,', b: 'eu te teria visto' }], answer: [0, 1, 2], explanation: T('Cada tipo de hipótese tem seu par de tempos.') },
  ],
};
