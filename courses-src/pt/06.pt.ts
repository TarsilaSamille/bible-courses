import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Leitura: o Pai-Nosso e o Salmo 22'),
  subtitle: T('Pai nosso, que estás nos céus'),
  section: T('Leitura'),
  bibleRef: ['MAT.6.9-13', 'PSA.22.1-2'],
  body: C(`As duas orações falam a Deus com {tu}. Por isso aparecem {estás}, {teu}, {tua}.

## O começo

{Pai nosso}: o possessivo vem depois do nome, com tom solene. O comum é {nosso Pai}. {que estás nos céus} concorda com {tu}.

## Três pedidos em forma de desejo

{santificado seja o teu nome}, {Venha o teu Reino}, {Seja feita a tua vontade}. {seja} e {venha} são de {ser} e {vir} no subjuntivo, o modo do desejo: «que venha». O sujeito vem no fim de cada frase. {feita} é feminino por causa de {vontade}, e {santificado} é masculino por causa de {nome}.

## Três pedidos diretos

{dá-nos}, {Perdoa-nos}, {livra-nos}: ordem ou pedido a {tu}, com {nos} «a nós» preso ao verbo. No pedido negativo, a forma muda: {não nos induzas} «não nos leves». E {nós perdoamos} é um presente comum.

## O Salmo 22

{por que me desamparaste?} «por que me abandonaste?»: {-aste} é o {tu} do perfeito. Na pergunta, {por que} são duas palavras no Brasil e nesta Almeida; Portugal escreve {porque}. Na resposta, {porque} é uma só. Depois vem o presente do sofrimento: {eu clamo}, {tu não me ouves}.`),
  vocab: [
    V('nome', 'nome', 'palavra que designa alguém'),
    V('reino', 'reino', 'domínio de um rei'),
    V('vontade', 'vontade', 'o que se quer'),
    V('pão', 'pão', 'alimento de farinha; sustento'),
    V('hoje', 'hoje', 'neste dia'),
    V('perdoar', 'perdoar', 'não cobrar a ofensa'),
    V('dívidas', 'dívida', 'o que se deve'),
    V('livrar', 'livrar', 'pôr a salvo'),
    V('mal', 'mal', 'o contrário do bem'),
    V('desamparaste', 'desamparar', 'abandonaste'),
  ],
  rules: [
    { n: '1', text: T('{seja}, {venha} no começo da frase exprimem desejo.') },
    { n: '2', text: T('O particípio combina com o nome: {santificado} … {nome}, {feita} … {vontade}.') },
    { n: '3', text: T('Pergunta: {por que}. Resposta: {porque}.') },
  ],
  notes: [
    { label: T('O fim da oração'), text: T('Em {teu é o Reino}, {teu} vem primeiro para dar destaque: «o Reino é teu».') },
  ],
  examples: [
    { text: 'Venha o teu Reino. Seja feita a tua vontade', gloss: T('Que o teu Reino chegue; que se cumpra o que tu queres.') },
    { text: 'O pão nosso de cada dia dá-nos hoje.', gloss: T('Concede-nos hoje o alimento diário.') },
    { text: 'assim como nós perdoamos aos nossos devedores', gloss: T('Como também perdoamos a quem nos deve.') },
    { text: 'Deus meu, Deus meu, por que me desamparaste?', gloss: T('Meu Deus, por que me abandonaste?') },
  ],
  tables: [
    { caption: T('As formas do Pai-Nosso'), head: [T('Forma'), T('Infinitivo'), T('Função')], rows: [['seja', 'ser', T('desejo')], ['venha', 'vir', T('desejo')], ['dá', 'dar', T('pedido a {tu}')], ['perdoa', 'perdoar', T('pedido a {tu}')], ['não induzas', 'induzir', T('pedido negativo')], ['perdoamos', 'perdoar', T('presente, «nós»')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {feita} é feminino em {Seja feita a tua vontade}?'), options: [T('porque vontade é feminino'), T('porque quem ora é mulher'), T('porque seja é feminino')], answer: 0, explanation: T('O particípio combina com o sujeito, {a tua vontade}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com um desejo: «Que ___ o teu Reino!» (vir).'), answer: 'venha', hint: T('É o subjuntivo do verbo, como na oração.'), explanation: T('O desejo pede o subjuntivo: {vir} faz {venha}.') },
    { kind: 'choose', prompt: T('Qual frase é um presente comum, sem pedido?'), options: [T('nós perdoamos'), T('perdoa-nos'), T('livra-nos do mal')], answer: 0, explanation: T('{nós perdoamos} conta o que fazemos. As outras duas pedem algo a Deus.') },
    { kind: 'match', prompt: T('Ligue o começo ao final de cada pedido.'), pairs: [{ a: 'Santificado seja', b: 'o teu nome' }, { a: 'Seja feita', b: 'a tua vontade' }, { a: 'livra-nos', b: 'do mal' }, { a: 'dá-nos hoje', b: 'o pão' }], answer: [0, 1, 2, 3], explanation: T('{santificado} é masculino como {nome}; {feita} é feminino como {vontade}.') },
  ],
};
