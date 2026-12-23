import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Frase, oração e período'),
  subtitle: T('Paz na terra! Jesus chorou.'),
  section: T('O período'),
  bibleRef: ['JHN.10.11', 'MAT.7.7', 'JHN.14.2'],
  body: C(`Para analisar um texto, o primeiro passo é dividi-lo. Três nomes ajudam.

## Frase

É todo enunciado com sentido completo na situação. Pode não ter verbo: {Paz na terra!}, {Silêncio!}. Essa é a frase nominal.

## Oração

É o enunciado que se organiza em torno de um verbo. {Jesus chorou} é uma oração. Sem verbo expresso ou subentendido, não há oração.

## Período

É a frase formada por uma ou mais orações. Vai da maiúscula ao ponto final, de interrogação ou de exclamação. Com uma oração, é simples: {Deus é amor}. Com duas ou mais, é composto: {Ele chamou e nós ouvimos}.

## Como contar

Conte os verbos: cada um forma uma oração. A locução verbal, um auxiliar com infinitivo, gerúndio ou particípio, conta como um só: {vou preparar}, {está orando}, {foi enviado}. O imperativo também conta. Em {E disse Jesus: Vinde a mim} há dois verbos, {disse} e {vinde}, e duas orações.`),
  vocab: [
    V('frase', 'frase', 'enunciado de sentido completo'),
    V('período', 'período', 'frase com uma ou mais orações'),
    V('composto', 'composto', 'formado de mais de uma parte'),
    V('locução', 'locução', 'grupo de palavras que vale por uma'),
    V('paz', 'paz', 'tranquilidade, harmonia'),
    V('vinde', 'vir', 'vem, dito a várias pessoas'),
    V('preparar', 'preparar', 'deixar pronto'),
    V('buscai', 'buscar', 'procurai'),
  ],
  rules: [
    { n: '1', text: T('Cada verbo ou locução verbal corresponde a uma oração.') },
    { n: '2', text: T('Uma oração: período simples. Duas ou mais: período composto.') },
    { n: '3', text: T('Frase sem verbo não é oração.') },
  ],
  notes: [
    { label: T('O verbo subentendido'), text: T('Em {eu sou a videira, vós, as varas}, a segunda parte também é oração. O verbo {sois} não se repete, mas se entende.') },
  ],
  examples: [
    { text: 'Eu sou o bom Pastor; o bom Pastor dá a sua vida pelas ovelhas', gloss: T('Dois verbos, «sou» e «dá»: período composto.') },
    { text: 'buscai e encontrareis', gloss: T('Dois verbos, um no imperativo e outro no futuro: duas orações.') },
    { text: 'vou preparar-vos lugar', gloss: T('«Vou preparar» é locução verbal: uma só oração.') },
  ],
  tables: [
    { caption: T('Contar as orações'), head: [T('Enunciado'), T('Verbos'), T('Nome')], rows: [['Glória a Deus!', T('nenhum'), T('frase nominal')], ['Jesus chorou.', 'chorou', T('período simples')], ['Ele vai voltar.', 'vai voltar', T('período simples')], ['Pedi e recebereis.', 'pedi, recebereis', T('período composto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Quantas orações há em {Vigiai e orai}?'), options: [T('uma'), T('nenhuma'), T('duas')], answer: 2, explanation: T('Há dois verbos no imperativo, {vigiai} e {orai}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva por extenso: em {Ele está orando e vai voltar} há ___ orações.'), answer: 'duas', hint: T('Cada locução verbal conta como um verbo só. O numeral vai no feminino.'), explanation: T('{está orando} é uma, e {vai voltar} é outra.') },
    { kind: 'choose', prompt: T('Qual destas é frase, mas não oração?'), options: [T('Jesus chorou.'), T('Vinde a mim.'), T('Paz na terra!')], answer: 2, explanation: T('Tem sentido completo, mas não tem verbo.') },
    { kind: 'match', prompt: T('Ligue o enunciado à sua classificação.'), pairs: [{ a: 'Glória a Deus!', b: T('frase sem verbo') }, { a: 'Deus é amor.', b: T('período simples') }, { a: 'Vinde e vede.', b: T('período composto') }], answer: [0, 1, 2], explanation: T('Conte os verbos: nenhum, um e dois.') },
  ],
};
