import { C, T, V } from '../shared.mts';

export default {
  id: 37,
  title: T('Leitura: o Pai-Nosso'),
  subtitle: T('Unser Vater in dem Himmel!'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`A oração tem dois grupos de pedidos, e o verbo muda de um para o outro.

## Três desejos

{Dein Name werde geheiligt}, {Dein Reich komme}, {Dein Wille geschehe}. As formas {werde}, {komme} e {geschehe} são o {Konjunktiv I}, o modo do desejo solene: «seja», «venha», «aconteça». O fato seria {dein Reich kommt}. {werde geheiligt} é também passiva: {werden} mais o particípio de {heiligen} «santificar».

## Quatro pedidos diretos

{gib}, {vergib}, {führe}, {erlöse} são imperativos com {du}. {gib} e {vergib} trocam o {e} por {i}.

## uns, ora dativo, ora acusativo

Em {gib uns} e {vergib uns}, {uns} é «a nós», dativo; o objeto direto é {Brot} e {Schuld}. Em {führe uns} e {erlöse uns}, {uns} é o objeto direto.

## Detalhes

{unser täglich Brot} vem sem terminação no adjetivo; hoje, {unser tägliches Brot}. {unseren Schuldigern} é dativo plural, porque {vergeben} põe a pessoa no dativo. {in Versuchung} responde a {wohin?}, acusativo.`),
  vocab: [
    V('heiligen', 'heiligen', 'santificar'),
    V('geschehen', 'geschehen', 'acontecer'),
    V('täglich', 'täglich', 'diário'),
    V('die Schuld', 'Schuld', 'culpa, dívida'),
    V('der Schuldiger', 'Schuldiger', 'devedor (antigo)'),
    V('die Versuchung', 'Versuchung', 'tentação'),
    V('das Übel', 'Übel', 'mal'),
    V('die Kraft', 'Kraft', 'força, poder'),
    V('die Ewigkeit', 'Ewigkeit', 'eternidade'),
  ],
  rules: [
    { n: '1', text: T('{Konjunktiv I} exprime desejo solene: {komme}, {werde}, {geschehe}.') },
    { n: '2', text: T('{geben} e {vergeben}: pessoa no dativo, coisa no acusativo.') },
    { n: '3', text: T('{führen} e {erlösen}: pessoa no acusativo.') },
  ],
  notes: [
    { label: T('Vater unser'), text: T('Em alemão a oração se chama {das Vaterunser}. O nome guarda a ordem antiga {Vater unser}, com o possessivo depois; o texto de 1912 em Mateus começa por {Unser Vater}.') },
  ],
  examples: [
    { text: 'Unser Vater in dem Himmel! Dein Name werde geheiligt.', gloss: T('Pai nosso no céu! Santificado seja o teu nome.') },
    { text: 'Dein Wille geschehe auf Erden wie im Himmel.', gloss: T('Seja feita a tua vontade na terra como no céu.') },
    { text: 'Und vergib uns unsere Schuld, wie wir unseren Schuldigern vergeben.', gloss: T('E perdoa-nos a nossa dívida, como nós perdoamos aos nossos devedores.') },
    { text: 'Und führe uns nicht in Versuchung, sondern erlöse uns von dem Übel.', gloss: T('E não nos conduzas à tentação, mas livra-nos do mal.') },
  ],
  tables: [
    { caption: T('Os verbos da oração'), head: [T('Forma'), T('Infinitivo'), T('Modo')], rows: [['werde (geheiligt)', 'werden', 'Konjunktiv I'], ['komme', 'kommen', 'Konjunktiv I'], ['geschehe', 'geschehen', 'Konjunktiv I'], ['gib', 'geben', T('imperativo')], ['vergib', 'vergeben', T('imperativo')], ['führe', 'führen', T('imperativo')], ['erlöse', 'erlösen', T('imperativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Dein Reich komme} exprime:'), options: [T('um fato presente'), T('um desejo'), T('um passado')], answer: 1, explanation: T('{komme} é {Konjunktiv I}; o fato seria {kommt}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {vergeben}: «Und ___ uns unsere Schuld» («E perdoa-nos a nossa dívida»).'), answer: 'vergib', hint: T('Imperativo com {du}; a vogal muda.'), explanation: T('Segue {geben}, {gib}: o {e} vira {i}.') },
    { kind: 'choose', prompt: T('Em {erlöse uns}, {uns} está em que caso?'), options: [T('dativo'), T('acusativo'), T('genitivo')], answer: 1, explanation: T('{uns} é o objeto direto de {erlösen}. A forma é igual à do dativo; o verbo decide.') },
    { kind: 'match', prompt: T('Ligue o pedido à palavra que o completa na oração.'), pairs: [{ a: 'gib uns heute', b: 'Brot' }, { a: 'vergib uns', b: 'Schuld' }, { a: 'führe uns nicht in', b: 'Versuchung' }, { a: 'erlöse uns von dem', b: 'Übel' }], answer: [0, 1, 2, 3], explanation: T('{Brot} e {Schuld} são objetos diretos; os outros dois nomes vêm depois de preposição.') },
  ],
};
