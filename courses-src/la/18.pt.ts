import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Particípios e o ablativo absoluto'),
  subtitle: T('amans, amatus; clauso ostio'),
  section: T('Particípios, gerúndio e condição'),
  bibleRef: ['JHN.19.30', 'MAT.6.6', 'MAT.17.5'],
  body: C(`O particípio é um verbo em forma de adjetivo. Tem tempo e voz, como o verbo, e concorda com um nome, como o adjetivo.

## Três particípios

O presente é ativo: {amans, amantis} «que ama, amando». O perfeito é passivo: {amatus} «amado». O futuro é ativo: {amaturus} «que vai amar».

## Nos depoentes

O perfeito deles tem sentido ativo: {locutus} «tendo falado», {secutus} «tendo seguido».

## O particípio na frase

{Petrus videns dixit} é «Pedro, vendo, disse». O particípio concorda com {Petrus}, sujeito da frase.

## O ablativo absoluto

Às vezes o particípio acompanha um nome que está fora do resto da frase. Então nome e particípio vão os dois para o ablativo: {clauso ostio} «fechada a porta», «depois de fechar a porta». Com o particípio presente, a ação é simultânea: {Petro loquente} «enquanto Pedro falava».

## Como traduzir

Tente «depois que», «enquanto» ou «tendo». Quem fechou a porta não é dito; o contexto informa.`),
  vocab: [
    V('amans', 'amo', 'que ama, amando'),
    V('videns', 'video', 'vendo'),
    V('dicens', 'dico', 'dizendo'),
    V('locutus', 'loquor', 'tendo falado'),
    V('clausus', 'claudo', 'fechado'),
    V('ostium', 'ostium', 'porta, entrada (n.)'),
    V('caput', 'caput', 'cabeça (n., gen. capitis)'),
    V('inclino', 'inclino', 'inclinar'),
    V('trado', 'trado', 'entregar (inf. tradere)'),
    V('adhuc', 'adhuc', 'ainda'),
  ],
  rules: [
    { n: '1', text: T('Particípio presente: ativo. Perfeito: passivo, menos nos depoentes.') },
    { n: '2', text: T('Ablativo absoluto: nome + particípio, os dois no ablativo.') },
    { n: '3', text: T('Com perfeito, a ação é anterior; com presente, simultânea.') },
  ],
  notes: [
    { label: T('Como se declina amans'), text: T('{amans} segue a terceira declinação: {amantem}, {amanti}, {amantes}. No ablativo absoluto o singular termina em {-e}: {loquente}.') },
  ],
  examples: [
    { text: 'Et inclinato capite tradidit spiritum.', gloss: T('E, inclinada a cabeça, entregou o espírito.') },
    { text: 'et clauso ostio, ora Patrem tuum', gloss: T('E, fechada a porta, ora a teu Pai.') },
    { text: 'Adhuc eo loquente, ecce nubes lucida obumbravit eos.', gloss: T('Enquanto ele ainda falava, eis que uma nuvem luminosa os cobriu.') },
  ],
  tables: [
    { caption: T('Os particípios'), head: [T('Verbo'), T('Presente ativo'), T('Perfeito'), T('Futuro ativo')], rows: [['amo', 'amans, amantis', 'amatus', 'amaturus'], ['habeo', 'habens, habentis', 'habitus', 'habiturus'], ['mitto', 'mittens, mittentis', 'missus', 'missurus'], ['audio', 'audiens, audientis', 'auditus', 'auditurus'], ['loquor', 'loquens, loquentis', 'locutus', 'locuturus']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Verbo audito, servus venit}. O que aconteceu primeiro?'), options: [T('a palavra foi ouvida'), T('o servo veio'), T('as duas coisas juntas')], answer: 0, explanation: T('{audito} é particípio perfeito, e o perfeito mostra uma ação anterior.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Petro ___» («enquanto Pedro falava»; use {loquor}).'), answer: 'loquente', hint: T('Particípio presente, no mesmo caso de {Petro}.'), explanation: T('Ação simultânea pede particípio presente, e no ablativo absoluto ele termina em {-e}.') },
    { kind: 'choose', prompt: T('Qual destes grupos pode ser um ablativo absoluto?'), options: [T('clauso ostio'), T('clausum ostium'), T('clausa ostia')], answer: 0, explanation: T('Só {clauso ostio} tem nome e particípio no ablativo. Os outros são nominativo ou acusativo.') },
    { kind: 'match', prompt: T('Ligue o particípio ao sentido.'), pairs: [{ a: 'amans', b: T('que ama') }, { a: 'amatus', b: T('amado') }, { a: 'amaturus', b: T('que vai amar') }, { a: 'locutus', b: T('tendo falado') }], answer: [0, 1, 2, 3], explanation: T('{locutus} é de um depoente, por isso é ativo; {amatus} é passivo.') },
  ],
};
