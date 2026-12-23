import { C, T, V } from '../shared.mts';

export default {
  id: 37,
  title: T('Leitura: o filho perdido'),
  subtitle: T('Lc 15.11-24'),
  section: T('Leituras'),
  bibleRef: ['LUK.15.11-24'],
  body: C(`Esta história junta quase tudo o que se viu sobre os verbos. O narrador usa um passado, e os personagens usam outro.

## O cenário e os fatos (v. 11-16)

{Un homme avait deux fils}: imperfeito, o cenário. Depois vêm os fatos em {passé simple}: {partit}, {dissipa}, {survint}, {commença}, {alla}. {personne ne lui en donnait} volta ao imperfeito: dia após dia, ninguém lhe dava. {en} são as {carouges}, a comida dos porcos.

## O que ele pensa (v. 17-19)

{je meurs de faim!} é presente. Os planos vêm no futuro: {Je me lèverai, j’irai}, {je lui dirai}. A confissão usa o passado da fala: {j’ai péché contre le ciel et contre toi}. {traite-moi} é imperativo.

## O pai (v. 20-24)

{Comme il était encore loin} dá o cenário; {son père le vit}, {il courut} são os fatos. As ordens são de {vous}, aos servos: {Apportez}, {mettez-lui}, {Amenez}, {tuez-le}. Em {mettez-lui un anneau au doigt}, {lui} é «a ele».

{mon fils que voici était mort, et il est revenu à la vie}: o imperfeito diz como ele estava, e o {passé composé}, o que aconteceu.`),
  vocab: [
    V('dissiper', 'dissiper', 'desperdiçar'),
    V('famine', 'famine', 'fome (no país)'),
    V('survenir', 'survenir', 'sobrevir'),
    V('digne', 'digne', 'digno'),
    V('robe', 'robe', 'túnica, vestido'),
    V('anneau', 'anneau', 'anel'),
    V('doigt', 'doigt', 'dedo'),
    V('soulier', 'soulier', 'sapato, calçado'),
    V('veau', 'veau', 'bezerro'),
    V('gras', 'gras', 'gordo'),
    V('perdu', 'perdre', 'perdido'),
    V('retrouver', 'retrouver', 'reencontrar'),
  ],
  rules: [
    { n: '1', text: T('Narrador: {passé simple} para os fatos, imperfeito para o cenário.') },
    { n: '2', text: T('Personagens que falam: {passé composé}, presente, futuro, imperativo.') },
    { n: '3', text: T('{le} é objeto direto, {lui} é «a ele»: {tuez-le}, {mettez-lui}.') },
  ],
  notes: [
    { label: T('que voici'), text: T('{voici} mostra algo próximo: «eis aqui». {mon fils que voici} é «este meu filho, que está aqui». O mais comum hoje seria {mon fils} com um gesto, ou {voici mon fils}.') },
  ],
  examples: [
    { text: 'une grande famine survint dans ce pays', gloss: T('Uma grande fome sobreveio naquela terra.') },
    { text: 'je ne suis plus digne d’être appelé ton fils', gloss: T('Já não sou digno de ser chamado teu filho.') },
    { text: 'mettez-lui un anneau au doigt, et des souliers aux pieds', gloss: T('Ponde-lhe um anel no dedo e calçado nos pés.') },
    { text: 'il était perdu, et il est retrouvé', gloss: T('Ele estava perdido, e foi reencontrado.') },
  ],
  tables: [
    { caption: T('Os verbos da história'), head: [T('Forma'), T('Infinitivo'), T('Tempo')], rows: [['avait', 'avoir', T('imperfeito')], ['partit', 'partir', 'passé simple'], ['irai', 'aller', T('futuro')], ['ai péché', 'pécher', 'passé composé'], ['courut', 'courir', 'passé simple'], ['apportez', 'apporter', T('imperativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Un homme avait deux fils}, o imperfeito serve para:'), options: [T('dar uma ordem'), T('apresentar o cenário'), T('anunciar o futuro')], answer: 1, explanation: T('A situação já existia quando começam os fatos em {passé simple}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Je me lèverai, j’___ vers mon père» (aller, futuro).'), answer: 'irai', hint: T('A raiz não se parece com o infinitivo.'), explanation: T('{aller} faz o futuro com a raiz {ir-}.') },
    { kind: 'choose', prompt: T('Quem recebe as ordens {Apportez} e {Amenez}?'), options: [T('o filho mais moço'), T('os servos'), T('o filho mais velho')], answer: 1, explanation: T('O versículo 22 diz {le père dit à ses serviteurs}, e o verbo está em {vous} porque são vários.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'vit', b: 'voir' }, { a: 'meurs', b: 'mourir' }, { a: 'mettez', b: 'mettre' }, { a: 'dirai', b: 'dire' }], answer: [0, 1, 2, 3], explanation: T('{vit} é {passé simple}, {meurs} é presente, {mettez} é imperativo e {dirai} é futuro.') },
  ],
};
