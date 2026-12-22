import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Artigos e nomes'),
  subtitle: T('il libro, la casa, l’amore'),
  section: T('O nome e o verbo'),
  bibleRef: ['JHN.1.1', 'JHN.14.6'],
  body: C(`Todo nome italiano é masculino ou feminino, e o artigo mostra qual. {il libro} «o livro» é masculino; {la casa} «a casa» é feminino.

## As terminações

Em geral, nome em {-o} é masculino e nome em {-a} é feminino. Em {-e} pode ser qualquer um: {il pane} «o pão» é masculino, {la luce} «a luz» é feminino. Aprenda esses com o artigo.

## O plural

O {-o} vira {-i}: {i libri}. O {-a} vira {-e}: {le case}. O {-e} vira {-i}: {le luci}. O italiano não põe {-s} no plural.

## Antes de vogal

{il}, {lo} e {la} mudam conforme o som que vem depois. Antes de vogal usa-se {l’}: {l’amore} «o amor», masculino, e {l’acqua} «a água», feminino. Antes de s + consoante e de z, o masculino usa {lo}: {lo spirito} «o espírito».`),
  vocab: [
    V('libro', 'libro', 'livro'),
    V('casa', 'casa', 'casa'),
    V('pane', 'pane', 'pão'),
    V('luce', 'luce', 'luz'),
    V('amore', 'amore', 'amor'),
    V('acqua', 'acqua', 'água'),
    V('spirito', 'spirito', 'espírito'),
    V('parola', 'parola', 'palavra'),
    V('vita', 'vita', 'vida'),
    V('via', 'via', 'caminho'),
  ],
  rules: [
    { n: '1', text: T('Nome em {-o}: masculino. Em {-a}: feminino. Em {-e}: confira o artigo.') },
    { n: '2', text: T('Plural: {-o} → {-i}, {-a} → {-e}, {-e} → {-i}.') },
    { n: '3', text: T('Antes de vogal, {l’} serve aos dois gêneros no singular.') },
  ],
  notes: [
    { label: T('Exceções úteis'), text: T('{la mano} «a mão» é feminino e termina em {-o}. {il problema} é masculino e termina em {-a}.') },
  ],
  examples: [
    { text: 'Io sono la via, la verità e la vita', gloss: T('Eu sou o caminho, a verdade e a vida.') },
    { text: 'La luce splende nelle tenebre', gloss: T('A luz brilha nas trevas.') },
    { text: 'Il libro è nella casa.', gloss: T('O livro está na casa.') },
  ],
  tables: [
    { caption: T('O artigo definido'), head: [T('Uso'), 'Singular', 'Plural'], rows: [[T('masculino'), 'il libro', 'i libri'], [T('masculino, s + consoante ou z'), 'lo spirito', 'gli spiriti'], [T('masculino, vogal'), 'l’uomo', 'gli uomini'], [T('feminino'), 'la casa', 'le case'], [T('feminino, vogal'), 'l’acqua', 'le acque']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {la casa}?'), options: [T('la case'), T('le case'), T('i casi')], answer: 1, explanation: T('O artigo e o nome mudam juntos: {la} vira {le}, e {-a} vira {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo: «___ spirito» («o espírito»).'), answer: 'lo', hint: T('Começa com s + consoante.'), explanation: T('Antes de s + consoante, o artigo masculino é {lo}.') },
    { kind: 'choose', prompt: T('{l’amore} é:'), options: [T('feminino'), T('masculino'), T('plural')], answer: 1, explanation: T('{l’} não mostra o gênero. {amore} é masculino: {un amore}.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'il libro', b: 'i libri' }, { a: 'la luce', b: 'le luci' }, { a: 'lo spirito', b: 'gli spiriti' }, { a: 'la parola', b: 'le parole' }], answer: [0, 1, 2, 3], explanation: T('O plural se faz trocando a vogal final, e o artigo acompanha.') },
  ],
};
