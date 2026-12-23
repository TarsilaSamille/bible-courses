import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('«O», «um» ou nada'),
  subtitle: T('ο άνθρωπος, ένας άνθρωπος, άνθρωποι'),
  section: T('O nome e o artigo'),
  bibleRef: ['LUK.15.11'],
  body: C(`O grego tem artigo definido, artigo indefinido e, muitas vezes, nenhum artigo.

## Um, uma

{ένας} é masculino, {μία} ou {μια} é feminino, {ένα} é neutro: {ένας άνθρωπος} «um homem», {μια γυναίκα} «uma mulher», {ένα παιδί} «uma criança». No acusativo o masculino é {έναν}: {βλέπω έναν άνθρωπο}. É a mesma palavra do número «um».

## No plural não existe

«Uns, umas» se diz sem artigo ou com {μερικοί} «alguns»: {έχω φίλους} «tenho amigos».

## Quando não se põe nada

Com profissão ou papel: {είναι δάσκαλος} «é professor». Com quantidade indefinida: {θέλω ψωμί} «quero pão». Com {έχω} e coisas abstratas: {έχω ελπίδα} «tenho esperança».

## Quando se põe ο, η, το

Com nome próprio, {ο Παύλος}; com possessivo, {ο φίλος μου}; com ideias em geral, {η αγάπη} «o amor»; com um grupo inteiro, {οι άνθρωποι} «os homens, as pessoas em geral».

## Adjetivo com artigo

O artigo pode transformar o adjetivo em nome: {οι φτωχοί} «os pobres», {το καλό} «o bem».`),
  vocab: [
    V('ένας', 'ένας', 'um'),
    V('μία', 'ένας', 'uma'),
    V('μερικοί', 'μερικοί', 'alguns'),
    V('φτωχός', 'φτωχός', 'pobre'),
    V('πλούσιος', 'πλούσιος', 'rico'),
    V('γιατρός', 'γιατρός', 'médico'),
    V('βασιλιάς', 'βασιλιάς', 'rei'),
    V('προφήτης', 'προφήτης', 'profeta'),
    V('χωριό', 'χωριό', 'aldeia'),
    V('ιστορία', 'ιστορία', 'história'),
  ],
  rules: [
    { n: '1', text: T('{ένας}, {μία}, {ένα}; acusativo masculino {έναν}.') },
    { n: '2', text: T('Profissão depois de {είμαι}: sem artigo.') },
    { n: '3', text: T('Nome próprio, possessivo e ideia geral: com artigo definido.') },
  ],
  notes: [
    { label: T('O grego antigo não tinha «um»'), text: T('O grego do Novo Testamento em geral deixava o nome sozinho, ou punha {τις} «certo» depois dele: {ἄνθρωπός τις} «certo homem». O grego de hoje usa {ένας}.') },
  ],
  examples: [
    { text: 'ἄνθρωπός τις εἶχεν δύο υἱούς', translit: 'ánthropós tis íkhen dhío iús', gloss: T('Grego antigo: Certo homem tinha dois filhos.') },
    { text: 'Ένας άνθρωπος είχε δύο γιους.', translit: 'énas ánthropos íkhe dhío yus', gloss: T('Grego de hoje: Um homem tinha dois filhos.') },
    { text: 'Ο Λουκάς ήταν γιατρός.', translit: 'o lukás ítan yatrós', gloss: T('Lucas era médico.') },
  ],
  tables: [
    { caption: T('O artigo indefinido'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo'), 'ένας φίλος', 'μια φίλη', 'ένα βιβλίο'], [T('acusativo'), 'έναν φίλο', 'μια φίλη', 'ένα βιβλίο']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Maria é professora» é:'), options: [T('Μαρία είναι η δασκάλα.'), T('Η Μαρία είναι ένας δασκάλα.'), T('Η Μαρία είναι δασκάλα.')], answer: 2, explanation: T('O nome próprio leva {η}, e a profissão fica sem artigo.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha «um»: «Βλέπω ___ άγγελο» («vejo um anjo»).'), answer: 'έναν', hint: T('Masculino, no acusativo.'), explanation: T('O objeto masculino pede {έναν}, com {ν}.') },
    { kind: 'choose', prompt: T('{οι φτωχοί} quer dizer:'), options: [T('um pobre'), T('a pobreza'), T('os pobres')], answer: 2, explanation: T('O artigo plural faz do adjetivo o nome de um grupo.') },
    { kind: 'match', prompt: T('Ligue o nome a «um, uma».'), pairs: [{ a: 'προφήτης', b: 'ένας' }, { a: 'ιστορία', b: 'μία' }, { a: 'χωριό', b: 'ένα' }], answer: [0, 1, 2], explanation: T('{-ης} é masculino, {-α} feminino e {-ο} neutro.') },
  ],
};
