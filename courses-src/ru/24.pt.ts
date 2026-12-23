import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Particípios e gerúndios'),
  subtitle: T('верующий, сказанный, говоря, сказав'),
  section: T('O verbo: prefixos e formas derivadas'),
  bibleRef: ['JHN.5.24', 'MAT.4.4', 'MAT.26.75', 'JHN.20.22'],
  body: C(`O particípio é um verbo em forma de adjetivo. O gerúndio é um verbo em forma de advérbio. A Bíblia Sinodal usa muito os dois.

## Quem faz

O particípio ativo do presente tem {-щий}: {читающий} «que lê», {верующий} «que crê». O do passado tem {-вший}: {читавший} «que lia». Mudam como adjetivos e equivalem a {который}: {верующий} é {который верует}.

## O que foi feito

O particípio passivo do passado tem {-нный} ou {-тый}: {сказанный} «dito», {написанный} «escrito», {взятый} «tomado». Quem fez a ação vai no instrumental: {слово, сказанное Иисусом} «a palavra dita por Jesus».

A forma curta tem um só {н} e serve de predicado: {написано} «está escrito».

## O gerúndio

A sua forma não muda e fala de outra ação do mesmo sujeito. O imperfectivo, em {-я} ou {-а}, é simultâneo: {говоря} «dizendo». O perfectivo, em {-в}, em geral é anterior: {сказав} «tendo dito».`),
  vocab: [
    V('верующий', 'веровать', 'que crê; fiel'),
    V('веровать', 'веровать', 'crer, ter fé'),
    V('слушающий', 'слушать', 'que escuta'),
    V('сказанный', 'сказать', 'dito'),
    V('написано', 'написать', 'está escrito'),
    V('говоря', 'говорить', 'dizendo'),
    V('сказав', 'сказать', 'tendo dito'),
    V('вспомнить', 'вспомнить', 'lembrar-se'),
    V('вечный', 'вечный', 'eterno'),
    V('дунуть', 'дунуть', 'soprar'),
  ],
  rules: [
    { n: '1', text: T('{-щий}: quem faz. {-вший}: quem fazia ou fez. {-нный}, {-тый}: o que foi feito.') },
    { n: '2', text: T('O particípio concorda com o nome em gênero, número e caso.') },
    { n: '3', text: T('O gerúndio não muda e tem o mesmo sujeito do verbo principal.') },
  ],
  notes: [
    { label: T('De que verbo vem'), text: T('{сказанный} vem do perfectivo {сказать}, e não de {говорить}. O particípio em {-нный} costuma vir de verbos perfectivos.') },
  ],
  examples: [
    { text: 'слушающий слово Мое и верующий в Пославшего Меня имеет жизнь вечную', translit: 'slushayushchiy slovo Moye i veruyushchiy v Poslavshego Menya imeyet zhizn’ vechnuyu', gloss: T('Quem ouve a minha palavra e crê naquele que me enviou tem a vida eterna.') },
    { text: 'написано: не хлебом одним будет жить человек', translit: 'napisano: ne khlebom odnim budet zhit’ chelovek', gloss: T('Está escrito: não só de pão viverá o homem.') },
    { text: 'И вспомнил Петр слово, сказанное ему Иисусом', translit: 'I vspomnil Petr slovo, skazannoye yemu Iisusom', gloss: T('E Pedro se lembrou da palavra que Jesus lhe dissera.') },
    { text: 'Сказав это, дунул', translit: 'Skazav eto, dunul', gloss: T('Tendo dito isto, soprou.') },
  ],
  tables: [
    { caption: T('As formas derivadas'), head: [T('Forma'), T('Exemplo'), T('Sentido')], rows: [[T('ativo presente'), 'читающий', T('que lê')], [T('ativo passado'), 'читавший', T('que lia')], [T('passivo passado'), 'прочитанный', T('lido')], [T('gerúndio imperfectivo'), 'читая', T('lendo')], [T('gerúndio perfectivo'), 'прочитав', T('tendo lido')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{человек, который читает} pode virar:'), options: [T('читающий человек'), T('прочитанный человек'), T('читавший человек')], answer: 0, explanation: T('Ação presente feita pela pessoa: particípio ativo do presente, {-щий}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o gerúndio imperfectivo de {говорить}, «dizendo, falando»: ___'), answer: 'говоря', hint: T('Tire o final de {говорят} e ponha a vogal do gerúndio.'), explanation: T('O imperfectivo forma o gerúndio em {-я}.') },
    { kind: 'choose', prompt: T('Em {слово, сказанное Иисусом}, quem falou?'), options: [T('Jesus, no instrumental'), T('Jesus, no genitivo'), T('outra pessoa, a Jesus')], answer: 0, explanation: T('Com o passivo, o autor da ação vai no instrumental: {Иисусом}.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'верующий', b: T('que crê') }, { a: 'написанный', b: T('escrito') }, { a: 'говоря', b: T('dizendo') }, { a: 'сказав', b: T('tendo dito') }], answer: [0, 1, 2, 3], explanation: T('{-щий} é quem faz, {-нный} o que foi feito; {-я} acompanha e {-в} antecede.') },
  ],
};
