import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('Alguém, ninguém, tudo, nada'),
  subtitle: T('quelqu’un, personne, rien, tout'),
  section: T('Indefinidos e perguntas'),
  bibleRef: ['JHN.1.18', 'LUK.1.37', 'JHN.10.9', 'PSA.23.6'],
  body: C(`Os indefinidos falam de pessoas e coisas sem dizer exatamente quais.

## Alguém e ninguém

{quelqu’un} «alguém», {quelque chose} «alguma coisa», {personne} «ninguém», {rien} «nada».

{personne} e {rien} pedem {ne}, antes ou depois do verbo, e não aceitam {pas}: {personne ne vient} «ninguém vem», {je ne vois personne} «não vejo ninguém», {il ne dit rien} «ele não diz nada».

A Bíblia usa também {nul} «ninguém»: {nul ne vient}.

## Todo

{tout} concorda: {tout le peuple} «todo o povo», {toute la terre}, {tous les jours} «todos os dias», {toutes les nations}. Sozinho, {tout} é «tudo» e {tous} é «todos».

## Cada, vários, nenhum

{chaque} «cada» fica no singular: {chaque jour}. {chacun} «cada um» vai sem nome. {plusieurs} «vários» fica no plural. {aucun} «nenhum» também pede {ne}: {je ne crains aucun mal}.

## Quem quer que

{quiconque} é «todo aquele que»: {quiconque demande reçoit}.`),
  vocab: [
    V('quelqu’un', 'quelqu’un', 'alguém'),
    V('quelque chose', 'quelque', 'alguma coisa'),
    V('personne', 'personne', 'ninguém; pessoa'),
    V('rien', 'rien', 'nada'),
    V('tout', 'tout', 'tudo, todo'),
    V('chacun', 'chacun', 'cada um'),
    V('aucun', 'aucun', 'nenhum'),
    V('nul', 'nul', 'ninguém; nenhum'),
    V('quiconque', 'quiconque', 'todo aquele que'),
    V('peuple', 'peuple', 'povo'),
    V('recevoir', 'recevoir', 'receber'),
  ],
  rules: [
    { n: '1', text: T('{personne}, {rien}, {aucun}, {nul} + {ne}, sem {pas}.') },
    { n: '2', text: T('{tout}, {toute}, {tous}, {toutes} concordam com o nome.') },
    { n: '3', text: T('{chaque} + nome no singular; {chacun} sem nome.') },
  ],
  notes: [
    { label: T('O s de tous'), text: T('Em {tous les jours}, o {s} de {tous} é mudo. Quando {tous} está sozinho, como em {tous sont venus} «todos vieram», o {s} se pronuncia.') },
  ],
  examples: [
    { text: 'Personne n’a jamais vu Dieu', gloss: T('Ninguém jamais viu a Deus.') },
    { text: 'Car rien n’est impossible à Dieu', gloss: T('Porque nada é impossível para Deus.') },
    { text: 'Si quelqu’un entre par moi, il sera sauvé', gloss: T('Se alguém entrar por mim, será salvo.') },
    { text: 'Tous les jours de ma vie', gloss: T('Todos os dias da minha vida.') },
  ],
  tables: [
    { caption: T('tout em concordância'), head: [T('Gênero'), 'Singular', 'Plural'], rows: [[T('masculino'), 'tout le peuple', 'tous les jours'], [T('feminino'), 'toute la terre', 'toutes les nations']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não vejo ninguém» é:'), options: [T('Je ne vois pas personne'), T('Je ne personne vois'), T('Je ne vois personne')], answer: 2, explanation: T('{personne} já fecha a negação aberta por {ne}; {pas} sobra.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Il prie ___ les jours» («ele ora todos os dias»).'), answer: 'tous', hint: T('Masculino plural de {tout}.'), explanation: T('{jours} é masculino plural, e {tout} concorda com ele.') },
    { kind: 'choose', prompt: T('«Cada dia» é:'), options: [T('chacun jour'), T('chaque jours'), T('chaque jour')], answer: 2, explanation: T('{chaque} acompanha um nome no singular; {chacun} vai sem nome.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'quelqu’un', b: 'personne' }, { a: 'quelque chose', b: 'rien' }, { a: 'toujours', b: 'jamais' }], answer: [0, 1, 2], explanation: T('As palavras da direita negam e pedem {ne} junto do verbo.') },
  ],
};
