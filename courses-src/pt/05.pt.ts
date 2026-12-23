import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Leitura: João 1.1-5'),
  subtitle: T('No princípio, era o Verbo'),
  section: T('Leitura'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Leia os cinco versículos devagar. Quase todos os verbos já são conhecidos.

## Versículos 1 e 2

{No princípio, era o Verbo}: {era} é o imperfeito de {ser}. Sozinho, sem dizer o quê, ele vale «existia». O sujeito, {o Verbo} «a Palavra», vem depois. Em {estava com Deus}, o imperfeito de {estar} fala de companhia. Em {o Verbo era Deus}, {era} volta a dizer o que alguém é.

## Versículo 3

{Todas as coisas foram feitas por ele}: {foram} é o perfeito de {ser}, e {feitas} é o particípio de {fazer}, a forma que diz o resultado da ação. {feitas} é feminino plural como {coisas}. Quem faz vem depois de {por}. No fim, {se fez} quer dizer «foi feito».

## Versículo 4

{Nele} é {em} + {ele}. O verbo {estava} vem antes do sujeito {a vida}.

## Versículo 5

{resplandece} é presente: a luz brilha ainda. {compreenderam} é perfeito, com sujeito {as trevas}. O pequeno {a}, antes do verbo, não é artigo: é o pronome que retoma {a luz}.`),
  vocab: [
    V('coisas', 'coisa', 'tudo o que existe'),
    V('feitas', 'feito', 'criadas, realizadas'),
    V('resplandece', 'resplandecer', 'brilha'),
    V('compreenderam', 'compreender', 'entenderam; abrangeram'),
    V('nada', 'nada', 'coisa nenhuma'),
    V('sem', 'sem', 'na falta de'),
    V('com', 'com', 'na companhia de'),
    V('nele', 'nele', 'em + ele'),
    V('todas', 'todo', 'a totalidade'),
  ],
  rules: [
    { n: '1', text: T('{era} sem complemento, no começo de João, vale «existia».') },
    { n: '2', text: T('O particípio depois de {ser} combina com o sujeito: {coisas} … {feitas}.') },
    { n: '3', text: T('O sujeito pode vir depois do verbo: {estava a vida}.') },
  ],
  notes: [
    { label: T('Verbo e palavra'), text: T('Aqui {Verbo} não é termo de gramática. Vem do latim {verbum} «palavra», e várias traduções modernas dizem {a Palavra}.') },
  ],
  examples: [
    { text: 'o Verbo estava com Deus, e o Verbo era Deus', gloss: T('A Palavra estava junto de Deus e era Deus.') },
    { text: 'Todas as coisas foram feitas por ele', gloss: T('Foi ele quem fez tudo.') },
    { text: 'Nele, estava a vida', gloss: T('A vida estava nele.') },
    { text: 'as trevas não a compreenderam', gloss: T('A escuridão não entendeu a luz.') },
  ],
  tables: [
    { caption: T('Os verbos do trecho'), head: [T('Versículo'), T('Forma'), T('Infinitivo'), T('Tempo')], rows: [['1', 'era', 'ser', T('imperfeito')], ['1', 'estava', 'estar', T('imperfeito')], ['3', 'foram', 'ser', T('perfeito')], ['3', 'se fez', 'fazer', T('perfeito')], ['5', 'resplandece', 'resplandecer', T('presente')], ['5', 'compreenderam', 'compreender', T('perfeito')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {as trevas não a compreenderam}, {a} retoma:'), options: [T('as trevas'), T('o princípio'), T('a luz')], answer: 2, explanation: T('É pronome feminino singular, e o versículo acabou de falar de {a luz}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Os céus foram ___ por Deus» (fazer, particípio).'), answer: 'feitos', hint: T('Combine com {os céus}.'), explanation: T('{céus} é masculino plural, e o particípio acompanha.') },
    { kind: 'choose', prompt: T('Quem é o sujeito de {Nele, estava a vida}?'), options: [T('nele'), T('Deus'), T('a vida')], answer: 2, explanation: T('{a vida} é o que estava. {nele} diz onde.') },
    { kind: 'match', prompt: T('Ligue a forma ao que ela faz no texto.'), pairs: [{ a: 'era Deus', b: T('diz o que o Verbo é') }, { a: 'estava com Deus', b: T('diz a companhia') }, { a: 'por ele', b: T('diz quem fez') }, { a: 'resplandece', b: T('fala do presente') }], answer: [0, 1, 2, 3], explanation: T('Cada peça curta do texto tem uma função que já vimos.') },
  ],
};
