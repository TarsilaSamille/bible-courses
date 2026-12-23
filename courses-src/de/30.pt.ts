import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('O que seria: o Konjunktiv II'),
  subtitle: T('ich wäre, ich hätte, ich würde kommen'),
  section: T('Os verbos'),
  bibleRef: ['JHN.11.21', 'JHN.4.10', '1CO.13.2'],
  body: C(`O {Konjunktiv II} fala do que não é real: hipóteses, desejos e pedidos gentis.

## As formas mais usadas

Parte-se do passado e põe-se trema: {ich war} dá {ich wäre} «eu seria, eu fosse»; {ich hatte} dá {ich hätte} «eu teria, eu tivesse»; {ich konnte} dá {ich könnte} «eu poderia, eu pudesse». Para os outros verbos usa-se em geral {würde} com infinitivo: {ich würde kommen} «eu viria».

## A condição

{Wenn ich Zeit hätte, würde ich kommen} «se eu tivesse tempo, viria». As duas partes ficam nesta forma. Sem {wenn}, o verbo vai para a frente: {Hätte ich Zeit, würde ich kommen}.

## O que não aconteceu

{hätte} ou {wäre} mais particípio: {Wenn du hier gewesen wärst, wäre er nicht gestorben} «se tivesses estado aqui, ele não teria morrido».

## Gentileza

{Ich hätte gern Wasser} «eu queria água». {Könnten Sie mir helfen?} «o senhor poderia me ajudar?»

## Formas literárias

Textos cuidados usam também {er gäbe} «ele daria», {er käme} «ele viria», sem {würde}.`),
  vocab: [
    V('wäre', 'sein', 'seria, fosse'),
    V('hätte', 'haben', 'teria, tivesse'),
    V('würde', 'werden', 'auxiliar do condicional'),
    V('könnte', 'können', 'poderia'),
    V('gäbe', 'geben', 'daria'),
    V('der Diener', 'Diener', 'servo'),
    V('kämpfen', 'kämpfen', 'lutar'),
    V('krank', 'krank', 'doente'),
    V('die Gabe', 'Gabe', 'dom, presente'),
  ],
  rules: [
    { n: '1', text: T('{war} dá {wäre}, {hatte} dá {hätte}, {konnte} dá {könnte}.') },
    { n: '2', text: T('Outros verbos: {würde} + infinitivo no fim.') },
    { n: '3', text: T('Condição irreal: as duas partes no {Konjunktiv II}.') },
  ],
  notes: [
    { label: T('Konjunktiv I'), text: T('Há outra forma, tirada do infinitivo: {er komme}, {er sei}, {er habe}. Ela conta o que outro disse e exprime desejo solene: {Friede sei mit euch!} «paz seja convosco!» (João 20:26). Em 1 Coríntios 13:2, {der Liebe} é um genitivo antigo; hoje se diria {hätte die Liebe nicht}.') },
  ],
  examples: [
    { text: 'HERR, wärest du hier gewesen, mein Bruder wäre nicht gestorben!', gloss: T('Senhor, se tivesses estado aqui, meu irmão não teria morrido!') },
    { text: 'und er gäbe dir lebendiges Wasser', gloss: T('E ele te daria água viva.') },
    { text: 'und hätte der Liebe nicht, so wäre ich nichts', gloss: T('E não tivesse amor, eu nada seria.') },
    { text: 'Wenn ich krank wäre, würde ich schlafen.', gloss: T('Se eu estivesse doente, dormiria.') },
  ],
  tables: [
    { caption: T('Do passado ao Konjunktiv II'), head: [T('Verbo'), T('Passado'), 'ich, er', 'du', 'wir, sie'], rows: [['sein', 'war', 'wäre', 'wärst', 'wären'], ['haben', 'hatte', 'hätte', 'hättest', 'hätten'], ['werden', 'wurde', 'würde', 'würdest', 'würden'], ['können', 'konnte', 'könnte', 'könntest', 'könnten']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Se eu tivesse tempo, viria» é:'), options: [T('Wenn ich Zeit hätte, würde ich kommen.'), T('Wenn ich Zeit hatte, würde ich kommen.'), T('Wenn ich hätte Zeit, würde ich kommen.')], answer: 0, explanation: T('O trema separa o irreal {hätte} do passado {hatte}, e {wenn} leva o verbo ao fim.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {sein}: «Wenn ich ein König ___, würde ich dir helfen» («Se eu fosse rei, te ajudaria»).'), answer: 'wäre', hint: T('Passado de {sein} com trema e {-e}.'), explanation: T('É uma hipótese: {war} vira {wäre}.') },
    { kind: 'choose', prompt: T('Qual é um pedido gentil?'), options: [T('Ich hätte gern Wasser.'), T('Ich hatte Wasser.'), T('Ich habe Wasser.')], answer: 0, explanation: T('{hätte gern} é o modo comum de pedir com gentileza; os outros apenas contam um fato.') },
    { kind: 'match', prompt: T('Ligue o real ao irreal.'), pairs: [{ a: 'ich bin', b: 'ich wäre' }, { a: 'ich habe', b: 'ich hätte' }, { a: 'ich kann', b: 'ich könnte' }, { a: 'ich komme', b: 'ich würde kommen' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros têm forma própria de uso diário; {kommen} se serve de {würde}.') },
  ],
};
