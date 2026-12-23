import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Mandar, pedir e proibir'),
  subtitle: T('audi! audite! noli timere!'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['PSA.21.2', 'LUK.2.10', 'JHN.4.7', 'EXO.20.13'],
  body: C(`O imperativo dá ordem ou faz pedido. O vocativo diz a quem se fala.

## As formas

Para «tu», tira-se {-re} do infinitivo: {amare}, {ama}; {audire}, {audi}; {mittere}, {mitte}. Para «vós» junta-se {-te}: {amate}, {audite}. Na terceira conjugação o {e} vira {i}: {mittite}.

## Os curtos

Quatro verbos perdem a vogal final com «tu»: {dic} «dize», {duc} «conduz», {fac} «faze», {fer} «leva». O verbo {sum} faz {esto} «sê» e {estote} «sede».

## Os depoentes

A forma de «tu» parece um infinitivo: {sequere me} «segue-me». A de «vós» é {sequimini}.

## Proibir

O modo mais comum é {noli}, para um, ou {nolite}, para vários, com infinitivo: {noli timere} «não temas». Também se usa {ne} com o presente do subjuntivo ou com uma forma em {-eris}: {ne timeas}, {ne discesseris} «não te afastes».

## Os mandamentos

Eles usam {non} com o futuro: {non occides} «não matarás».`),
  vocab: [
    V('noli', 'nolo', 'não (+ infinitivo), a um'),
    V('nolite', 'nolo', 'não (+ infinitivo), a vários'),
    V('estote', 'sum', 'sede'),
    V('duco', 'duco', 'conduzir (inf. ducere)'),
    V('fero', 'fero', 'levar, carregar (inf. ferre)'),
    V('occido', 'occido', 'matar (inf. occidere)'),
    V('derelinquo', 'derelinquo', 'abandonar (perf. dereliqui)'),
    V('discedo', 'discedo', 'afastar-se (perf. discessi)'),
    V('quare', 'quare', 'por que'),
    V('auxilium', 'auxilium', 'ajuda, socorro (n.)'),
  ],
  rules: [
    { n: '1', text: T('Imperativo de «tu»: infinitivo sem {-re}. De «vós»: com {-te}.') },
    { n: '2', text: T('{noli} ou {nolite} + infinitivo proíbe.') },
    { n: '3', text: T('{dic}, {duc}, {fac}, {fer} não têm vogal final.') },
  ],
  notes: [
    { label: T('O número dos Salmos'), text: T('O salmo que começa {Deus, Deus meus} é o 21 na Vulgata e o 22 na maioria das Bíblias modernas. Em boa parte do livro a diferença é de um número.') },
  ],
  examples: [
    { text: 'Deus, Deus meus, respice in me: quare me dereliquisti?', gloss: T('Deus, meu Deus, olha para mim: por que me abandonaste?') },
    { text: 'Da mihi bibere.', gloss: T('Dá-me de beber.') },
    { text: 'Nolite timere', gloss: T('Não temais.') },
    { text: 'Non occides.', gloss: T('Não matarás.') },
  ],
  tables: [
    { caption: T('O imperativo'), head: [T('Verbo'), T('A um'), T('A vários'), T('Sentido')], rows: [['amo', 'ama', 'amate', T('amar')], ['habeo', 'habe', 'habete', T('ter')], ['mitto', 'mitte', 'mittite', T('enviar')], ['audio', 'audi', 'audite', T('ouvir')], ['facio', 'fac', 'facite', T('fazer')], ['dico', 'dic', 'dicite', T('dizer')], ['sum', 'es, esto', 'este, estote', T('ser')], ['sequor', 'sequere', 'sequimini', T('seguir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Vinde!», a vários, é:'), options: [T('Venite!'), T('Veni!'), T('Venitis!')], answer: 0, explanation: T('O imperativo de «vós» termina em {-te}. {venitis} é o presente, «vindes».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete, falando a uma pessoa: «___ timere, Maria» («não temas, Maria»).'), answer: 'Noli', hint: T('Vem antes do infinitivo e é singular.'), explanation: T('Para proibir a uma pessoa usa-se {noli} com infinitivo; a várias, {nolite}.') },
    { kind: 'choose', prompt: T('{Sequere me!} é:'), options: [T('Segue-me!'), T('Ele me segue.'), T('Eu sigo.')], answer: 0, explanation: T('{sequor} é depoente, e a sua forma de ordem a «tu» termina em {-re}.') },
    { kind: 'match', prompt: T('Ligue a ordem ao sentido.'), pairs: [{ a: 'dic', b: T('dize') }, { a: 'fac', b: T('faze') }, { a: 'audi', b: T('ouve') }, { a: 'duc', b: T('conduz') }], answer: [0, 1, 2, 3], explanation: T('{dic}, {fac} e {duc} são formas curtas; {audi} é o infinitivo sem {-re}.') },
  ],
};
