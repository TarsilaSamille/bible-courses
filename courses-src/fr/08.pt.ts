import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('O adjetivo'),
  subtitle: T('bon, bonne; un nouveau ciel, une nouvelle terre'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['JHN.10.11', 'REV.21.1', 'LUK.2.10', 'MAT.11.30'],
  body: C(`O adjetivo concorda com o nome em gênero e número. O feminino em geral ganha {-e}, e o plural, {-s}: {grand}, {grande}, {grands}, {grandes}.

## Femininos que mudam mais

Se já termina em {-e}, o masculino não muda: {juste} «justo, justa».

{-eux} dá {-euse}: {heureux}, {heureuse} «feliz». {-f} dá {-ve}: {vif}, {vive} «vivo, viva». {-el} e {bon} dobram a consoante: {éternel}, {éternelle}; {bon}, {bonne}.

Outros se aprendem um a um: {blanc}, {blanche} «branco»; {doux}, {douce} «manso, suave»; {beau}, {belle} «belo»; {nouveau}, {nouvelle} «novo»; {vieux}, {vieille} «velho».

## O lugar

A maioria vem depois do nome: {la vie éternelle}. Alguns, curtos e muito usados, vêm antes: {bon}, {grand}, {petit} «pequeno», {beau}, {jeune} «jovem», {vieux}, {nouveau}, {mauvais} «mau».

## Antes de vogal

{beau}, {nouveau} e {vieux} têm outra forma masculina antes de vogal ou {h} mudo: {un bel arbre}, {un nouvel homme}, {un vieil ami}.`),
  vocab: [
    V('grand', 'grand', 'grande'),
    V('petit', 'petit', 'pequeno'),
    V('juste', 'juste', 'justo'),
    V('heureux', 'heureux', 'feliz'),
    V('vif', 'vif', 'vivo'),
    V('éternel', 'éternel', 'eterno'),
    V('blanc', 'blanc', 'branco'),
    V('doux', 'doux', 'manso, suave'),
    V('nouveau', 'nouveau', 'novo'),
    V('vieux', 'vieux', 'velho'),
    V('joug', 'joug', 'jugo'),
  ],
  rules: [
    { n: '1', text: T('Feminino: + {-e}. Plural: + {-s}, salvo se já houver {-s} ou {-x}; {-eau} ganha {-x}: {beaux}.') },
    { n: '2', text: T('{-eux} dá {-euse}; {-f} dá {-ve}; {-el} dá {-elle}.') },
    { n: '3', text: T('Depois do nome, em geral; antes, os curtos e comuns como {bon} e {grand}.') },
  ],
  notes: [
    { label: T('nouvelle, o nome'), text: T('{une nouvelle} é também um nome: «uma notícia». O anjo de Lucas 2 anuncia {une bonne nouvelle} «uma boa notícia».') },
  ],
  examples: [
    { text: 'Je suis le bon berger', gloss: T('Eu sou o bom pastor.') },
    { text: 'je vis un nouveau ciel et une nouvelle terre', gloss: T('Vi um novo céu e uma nova terra.') },
    { text: 'mon joug est doux', gloss: T('O meu jugo é suave.') },
  ],
  tables: [
    { caption: T('Formas do adjetivo'), head: [T('Masculino'), T('Feminino'), T('Plural masc.'), T('Plural fem.')], rows: [['grand', 'grande', 'grands', 'grandes'], ['juste', 'juste', 'justes', 'justes'], ['heureux', 'heureuse', 'heureux', 'heureuses'], ['vif', 'vive', 'vifs', 'vives'], ['éternel', 'éternelle', 'éternels', 'éternelles'], ['beau, bel', 'belle', 'beaux', 'belles'], ['nouveau, nouvel', 'nouvelle', 'nouveaux', 'nouvelles'], ['vieux, vieil', 'vieille', 'vieux', 'vieilles']] },
  ],
  exercise: { kind: 'choose', prompt: T('O feminino de {blanc} é:'), options: [T('blance'), T('blancque'), T('blanche')], answer: 2, explanation: T('{blanc} é irregular: {blanche}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «une ___ nouvelle» («uma boa notícia»).'), answer: 'bonne', hint: T('Feminino de {bon}.'), explanation: T('{nouvelle} é feminino, e {bon} dobra o {n} no feminino.') },
    { kind: 'choose', prompt: T('Qual está certo?'), options: [T('un nouveau homme'), T('une nouvelle homme'), T('un nouvel homme')], answer: 2, explanation: T('{homme} é masculino e começa com {h} mudo, então {nouveau} vira {nouvel}.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'heureux', b: 'heureuse' }, { a: 'vif', b: 'vive' }, { a: 'doux', b: 'douce' }, { a: 'vieux', b: 'vieille' }], answer: [0, 1, 2, 3], explanation: T('Só os dois primeiros seguem uma regra de terminação; {doux} e {vieux} são irregulares.') },
  ],
};
