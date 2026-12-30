import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Leitura: o Pai-Nosso'),
  subtitle: T('Mt 6.9-13'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`O Pai-Nosso reúne o imperativo, o subjuntivo de desejo e os pronomes. Leia o texto em voz alta antes de seguir.

## A chamada (v. 9)

{Notre Père qui es aux cieux!} {es} está na segunda pessoa, porque {qui} representa aquele a quem se fala. {aux} é {à} + {les}, com {cieux} no plural.

## Três desejos (v. 9-10)

{Que ton nom soit sanctifié}, {que ton règne vienne}, {que ta volonté soit faite}. São três subjuntivos com {que}. O primeiro e o terceiro são passivos: {soit} + particípio. {faite} tem {-e} por causa de {volonté}, feminino.

## Os pedidos (v. 11-13)

{Donne-nous}, {pardonne-nous}, {délivre-nous}: imperativos de {tu}, com o pronome depois. {ne nous induis pas en tentation} é proibição, e o pronome vai para antes do verbo.

{pardonner} leva {à} + pessoa: {à ceux qui nous ont offensés}. O particípio {offensés} está no plural por causa de {nous}, objeto direto que vem antes.

## O final (v. 13)

{c’est à toi qu’appartiennent} põe {à toi} em destaque. O verbo está no plural porque concorda com o sujeito, que vem depois: {le règne, la puissance et la gloire}.`),
  vocab: [
    V('sanctifier', 'sanctifier', 'santificar'),
    V('quotidien', 'quotidien', 'de cada dia'),
    V('pardonner', 'pardonner', 'perdoar'),
    V('offense', 'offense', 'ofensa'),
    V('offenser', 'offenser', 'ofender'),
    V('induire', 'induire', 'induzir, levar a'),
    V('tentation', 'tentation', 'tentação'),
    V('délivrer', 'délivrer', 'livrar'),
    V('malin', 'malin', 'maligno'),
    V('appartenir', 'appartenir', 'pertencer'),
    V('puissance', 'puissance', 'poder'),
    V('gloire', 'gloire', 'glória'),
  ],
  rules: [
    { n: '1', text: T('{que} + subjuntivo no começo da frase: um desejo.') },
    { n: '2', text: T('Pedido: {donne-nous}. Pedido negativo: {ne nous induis pas}.') },
    { n: '3', text: T('{c’est} … {qui} ou {que} destaca uma parte da frase.') },
  ],
  notes: [
    { label: T('malin'), text: T('{du malin} é {de} + {le malin}. Aqui {malin} é um nome, «o maligno». No francês de hoje, o adjetivo {malin} quer dizer em geral «esperto».') },
  ],
  examples: [
    { text: 'que ta volonté soit faite sur la terre comme au ciel', gloss: T('Seja feita a tua vontade na terra como no céu.') },
    { text: 'pardonne-nous nos offenses', gloss: T('Perdoa-nos as nossas ofensas.') },
    { text: 'comme nous aussi nous pardonnons à ceux qui nous ont offensés', gloss: T('Como nós também perdoamos aos que nos ofenderam.') },
    { text: 'ne nous induis pas en tentation, mais délivre-nous du malin', gloss: T('Não nos leves à tentação, mas livra-nos do maligno.') },
  ],
  tables: [
    { caption: T('Os verbos da oração'), head: [T('Forma'), T('Infinitivo'), T('Modo')], rows: [['soit sanctifié', 'sanctifier', T('subjuntivo passivo')], ['vienne', 'venir', T('subjuntivo')], ['soit faite', 'faire', T('subjuntivo passivo')], ['donne', 'donner', T('imperativo')], ['pardonne', 'pardonner', T('imperativo')], ['délivre', 'délivrer', T('imperativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {faite} termina em {-e} em {que ta volonté soit faite}?'), options: [T('porque é imperativo'), T('porque {volonté} é feminino'), T('porque {ta} é plural')], answer: 1, explanation: T('Na passiva, o particípio concorda com o sujeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «que ton ___ vienne» («venha o teu reino»).'), answer: 'règne', hint: T('É da mesma família de {régner}.'), explanation: T('O texto da Segond usa {règne}, masculino, por isso {ton}.') },
    { kind: 'choose', prompt: T('Qual é o sujeito de {appartiennent}?'), options: [T('à toi'), T('le règne, la puissance et la gloire'), T('tous les siècles')], answer: 1, explanation: T('O sujeito vem depois do verbo e tem três partes: daí o plural.') },
    { kind: 'match', prompt: T('Ligue o pedido ao que se pede.'), pairs: [{ a: 'donne-nous', b: 'notre pain quotidien' }, { a: 'pardonne-nous', b: 'nos offenses' }, { a: 'délivre-nous', b: 'du malin' }], answer: [0, 1, 2], explanation: T('{donner} e {pardonner} levam objeto direto; {délivrer} liga com {de}.') },
  ],
};
