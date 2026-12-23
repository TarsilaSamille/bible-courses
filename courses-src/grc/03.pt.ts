import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Nomes em -η e -α: a primeira declinação'),
  subtitle: T('φωνή, ἡμέρα, δόξα'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.14.6', '1JN.4.8', 'JHN.8.32'],
  body: C(`Declinação é um grupo de nomes que muda de caso com as mesmas terminações. A primeira reúne sobretudo femininos.

## Três modelos

O que muda é a vogal no singular. {φωνή} (phōnē) «voz» mantém o {η} até o fim: {φωνῆς}, {φωνῇ}, {φωνήν}. {ἡμέρα} (hēmera) «dia» mantém o {α}, porque vem depois de {ε}, {ι} ou {ρ}: {ἡμέρας}, {ἡμέρᾳ}, {ἡμέραν}. {δόξα} (doxa) «glória» mistura: {δόξα}, {δόξης}, {δόξῃ}, {δόξαν}.

## O plural é um só

Os três modelos têm {-αι}, {-ῶν}, {-αις}, {-ας}. O genitivo plural leva circunflexo no fim: {ἡμερῶν} (hēmerōn) «dos dias».

## Uma forma, dois casos

{ἡμέρας} pode ser «do dia» ou «dias» como objeto. O artigo decide: {τῆς ἡμέρας} (tēs hēmeras) «do dia», {τὰς ἡμέρας} (tas hēmeras) «os dias».

## Masculinos em {-ης}

Alguns nomes de pessoa são masculinos: {ὁ προφήτης} (ho prophētēs) «o profeta», {ὁ μαθητής} (ho mathētēs) «o discípulo». O genitivo singular deles é em {-ου}: {τοῦ προφήτου}.`),
  vocab: [
    V('φωνή', 'φωνή', 'voz, som'),
    V('ἡμέρα', 'ἡμέρα', 'dia'),
    V('δόξα', 'δόξα', 'glória'),
    V('ἀλήθεια', 'ἀλήθεια', 'verdade'),
    V('ἀγάπη', 'ἀγάπη', 'amor'),
    V('γῆ', 'γῆ', 'terra'),
    V('καρδία', 'καρδία', 'coração'),
    V('ὥρα', 'ὥρα', 'hora'),
    V('βασιλεία', 'βασιλεία', 'reino, reinado'),
    V('προφήτης', 'προφήτης', 'profeta'),
    V('μαθητής', 'μαθητής', 'discípulo'),
  ],
  rules: [
    { n: '1', text: T('Depois de {ε}, {ι} ou {ρ}, o singular mantém o {α}: {ἡμέρα}, {ἡμέρας}.') },
    { n: '2', text: T('Tipo {δόξα}: {η} no genitivo e no dativo, {α} no nominativo e no acusativo.') },
    { n: '3', text: T('Plural comum a todos: {-αι}, {-ῶν}, {-αις}, {-ας}.') },
  ],
  notes: [
    { label: T('Artigo com ideias'), text: T('O grego costuma dizer {ἡ ἀλήθεια} e {ἡ ἀγάπη}, com artigo, como o português «a verdade» e «o amor».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή', translit: 'egō eimi hē hodos kai hē alētheia kai hē zōē', gloss: T('Eu sou o caminho, a verdade e a vida.') },
    { text: 'ὁ θεὸς ἀγάπη ἐστίν', translit: 'ho theos agapē estin', gloss: T('Deus é amor.') },
    { text: 'καὶ γνώσεσθε τὴν ἀλήθειαν', translit: 'kai gnōsesthe tēn alētheian', gloss: T('E conhecereis a verdade.') },
  ],
  tables: [
    { caption: T('A primeira declinação'), head: [T('Caso'), 'φωνή', 'ἡμέρα', 'δόξα', 'προφήτης'], rows: [[T('nominativo singular'), 'φωνή', 'ἡμέρα', 'δόξα', 'προφήτης'], [T('genitivo singular'), 'φωνῆς', 'ἡμέρας', 'δόξης', 'προφήτου'], [T('dativo singular'), 'φωνῇ', 'ἡμέρᾳ', 'δόξῃ', 'προφήτῃ'], [T('acusativo singular'), 'φωνήν', 'ἡμέραν', 'δόξαν', 'προφήτην'], [T('nominativo plural'), 'φωναί', 'ἡμέραι', 'δόξαι', 'προφῆται'], [T('genitivo plural'), 'φωνῶν', 'ἡμερῶν', 'δοξῶν', 'προφητῶν'], [T('dativo plural'), 'φωναῖς', 'ἡμέραις', 'δόξαις', 'προφήταις'], [T('acusativo plural'), 'φωνάς', 'ἡμέρας', 'δόξας', 'προφήτας']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o genitivo singular de {δόξα}?'), options: [T('δόξης'), T('δόξας'), T('δόξῃ')], answer: 0, explanation: T('Depois de {ξ}, o genitivo e o dativo têm {η}. {δόξας} é acusativo plural e {δόξῃ} é dativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {φωνή} no acusativo: «τὴν ___».'), answer: 'φωνήν', hint: T('O acusativo singular acrescenta uma letra.'), explanation: T('O acusativo singular da primeira declinação termina em {ν}.') },
    { kind: 'choose', prompt: T('O que quer dizer {τῆς ἡμέρας}?'), options: [T('do dia'), T('os dias'), T('ao dia')], answer: 0, explanation: T('{τῆς} é genitivo singular. «Os dias» como objeto seria {τὰς ἡμέρας}.') },
    { kind: 'match', prompt: T('Ligue a forma ao caso.'), pairs: [{ a: 'φωνή', b: T('nominativo singular') }, { a: 'φωνῆς', b: T('genitivo singular') }, { a: 'φωνῇ', b: T('dativo singular') }, { a: 'φωνάς', b: T('acusativo plural') }], answer: [0, 1, 2, 3], explanation: T('O iota embaixo do {η} marca o dativo; {-ας} com este nome é acusativo plural.') },
  ],
};
