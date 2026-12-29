import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('As orações relativas'),
  subtitle: T('the man who came, the book that I read'),
  section: T('A frase'),
  bibleRef: ['JHN.11.25', 'JHN.4.29', 'JHN.1.38'],
  body: C(`A oração relativa descreve um nome sem começar outra frase: {the man who came} «o homem que veio».

## who, which, that

{who} fala de pessoas: {the woman who believed} «a mulher que creu». {which} fala de coisas: {the letter which came} «a carta que veio». {that} serve para os dois. O português tem «que» para tudo.

## Quando se pode omitir

Se {that} é o objeto do verbo, ele pode sair: {the book that I read} ou {the book I read} «o livro que li». Se é o sujeito, fica: {the man that came}.

## whose, where, what

{whose} é «cujo»: {a man whose name was John}. {where} é «onde»: {the house where he lived} «a casa onde ele morava». {what} já contém «aquilo que»: {I know what he said} «sei o que ele disse». Por isso não se usa {what} depois de um nome.

## As vírgulas

Sem vírgula, a oração diz de quem se fala: {the men who prayed were glad}, isto é, só os que oraram. Com vírgula, acrescenta um dado: {John, who was a prophet, spoke}. Com vírgula não se usa {that}.

## A preposição

No uso comum ela fica no fim: {the man that I spoke to} «o homem com quem falei». Na escrita muito formal ela pode vir antes, com {whom}.`),
  vocab: [
    V('who', 'who', 'que, quem'),
    V('which', 'which', 'que, o qual'),
    V('that', 'that', 'que'),
    V('whose', 'whose', 'cujo'),
    V('where', 'where', 'onde'),
    V('what', 'what', 'o que'),
    V('woman', 'woman', 'mulher'),
    V('letter', 'letter', 'carta'),
    V('prophet', 'prophet', 'profeta'),
    V('dwell', 'dwell', 'morar, habitar'),
  ],
  rules: [
    { n: '1', text: T('Pessoa: {who} ou {that}. Coisa: {which} ou {that}.') },
    { n: '2', text: T('O relativo pode sair quando é objeto, não quando é sujeito.') },
    { n: '3', text: T('Entre vírgulas, {who} ou {which}, não {that}.') },
  ],
  notes: [
    { label: T('which para pessoas'), text: T('Na KJV, {which} também fala de pessoas: {a man, which told me all things} (João 4:29). Hoje se diz {a man who told me everything}.') },
  ],
  examples: [
    { text: 'he that believeth in me, though he were dead, yet shall he live', gloss: T('Quem crê em mim, ainda que esteja morto, viverá.') },
    { text: 'Come, see a man, which told me all things that ever I did', gloss: T('Vinde ver um homem que me disse tudo o que eu já fiz.') },
    { text: 'where dwellest thou?', gloss: T('Onde moras?') },
    { text: 'The bread she made was good.', gloss: T('O pão que ela fez estava bom.') },
  ],
  tables: [
    { caption: T('Os relativos'), head: [T('Palavra'), T('Para'), T('Exemplo')], rows: [['who', T('pessoas'), 'the man who came'], ['which', T('coisas'), 'the letter which came'], ['that', T('pessoas e coisas'), 'the book that I read'], ['whose', T('posse'), 'a man whose son was ill'], ['where', T('lugares'), 'the house where he lived']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em qual frase se pode tirar {that}?'), options: [T('This is the man that came.'), T('This is the light that shines.'), T('This is the book that I read.')], answer: 2, explanation: T('Em «This is the book that I read», {that} é objeto de {read}, e o sujeito é {I}. Nos outros, {that} é o sujeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «a man ___ name was John» («um homem cujo nome era João»).'), answer: 'whose', hint: T('Mostra posse.'), explanation: T('{whose} liga o dono, {a man}, ao que é dele, {name}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('John, that was a prophet, spoke.'), T('John, what was a prophet, spoke.'), T('John, who was a prophet, spoke.')], answer: 2, explanation: T('Entre vírgulas, para uma pessoa, usa-se {who}.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim.'), pairs: [{ a: 'the letter', b: 'which Paul wrote' }, { a: 'the town', b: 'where he was born' }, { a: 'the boy', b: 'whose father was ill' }], answer: [0, 1, 2], explanation: T('{which} fala da coisa, {where} indica lugar, e {whose} indica de quem é o pai.') },
  ],
};
