import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('A palavra yang'),
  subtitle: T('orang yang percaya, yang baru, yang kedua'),
  section: T('A frase'),
  bibleRef: ['JHN.3.16', 'MAT.5.3'],
  body: C(`{yang} liga um nome à frase que o descreve, como o nosso «que»: {orang yang percaya} «a pessoa que crê».

## Uma forma para tudo

{yang} não muda para gente, coisa, singular ou plural, e vale por «que», «quem» e «o qual».

## Com adjetivo

Um adjetivo só dispensa {yang}: {rumah besar}. Com {yang}, a qualidade ganha destaque e separa uma coisa das outras: {rumah yang besar} «a casa que é grande». Com duas qualidades, ele é quase obrigatório: {suara yang besar dan nyaring}.

## Sem nome antes

Sozinho, {yang} é «o que, aquele que»: {yang baru} «o novo», {yang kedua} «o segundo», {yang percaya} «quem crê».

## O que não pode

A frase depois de {yang} fala do nome como sujeito. Por isso «o livro que eu li» usa a passiva: {buku yang saya baca}, e não a forma com {meN-}.`),
  vocab: [
    V('yang', 'yang', 'que, o que'),
    V('percaya', 'percaya', 'crer'),
    V('setiap', 'setiap', 'todo, cada'),
    V('baru', 'baru', 'novo'),
    V('nyaring', 'nyaring', 'forte, sonoro'),
    V('miskin', 'miskin', 'pobre'),
    V('berbahagialah', 'bahagia', 'felizes, bem-aventurados'),
    V('kekal', 'kekal', 'eterno'),
  ],
  rules: [
    { n: '1', text: T('Nome + {yang} + frase que descreve.') },
    { n: '2', text: T('{yang} sem nome antes = «aquele que», «o que».') },
    { n: '3', text: T('Se o nome é o objeto da frase, use a passiva depois de {yang}.') },
  ],
  notes: [
    { label: T('O ordinal'), text: T('«O segundo» é {yang kedua}, com {ke-}. {dua} sem {ke-} é só «dois».') },
  ],
  examples: [
    { text: 'supaya setiap orang yang percaya kepada-Nya tidak binasa', gloss: T('Para que todo o que nele crê não pereça') },
    { text: 'Berbahagialah orang yang membawa damai', gloss: T('Felizes os que promovem a paz.') },
    { text: 'Buku yang saya baca itu baik.', gloss: T('O livro que eu li é bom.') },
  ],
  tables: [
    { caption: T('yang em uso'), head: [T('Indonésio'), T('Sentido')], rows: [['orang yang miskin', T('a pessoa que é pobre')], ['yang percaya', T('quem crê')], ['hidup yang kekal', T('a vida eterna')], ['buku yang saya baca', T('o livro que eu li')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «o livro que eu li»?'), options: [T('buku yang saya membaca'), T('yang buku saya baca'), T('buku yang saya baca')], answer: 2, explanation: T('O livro é lido, então a raiz fica sem {meN-}: {saya baca}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «hidup ___ kekal» («a vida eterna»).'), answer: 'yang', hint: T('Liga o nome à qualidade.'), explanation: T('{yang} destaca a qualidade: a vida que é eterna.') },
    { kind: 'choose', prompt: T('«O segundo» é:'), options: [T('yang dua'), T('dua yang'), T('yang kedua')], answer: 2, explanation: T('O ordinal precisa de {ke-}: {kedua}, {ketiga}.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'yang baru', b: T('o novo') }, { a: 'yang percaya', b: T('quem crê') }, { a: 'setiap orang', b: T('cada pessoa') }], answer: [0, 1, 2], explanation: T('Nas duas primeiras, {yang} faz o papel do nome que falta.') },
  ],
};
