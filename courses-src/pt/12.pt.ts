import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Por, para e a crase'),
  subtitle: T('por amor, para o bem, à luz'),
  section: T('As palavras de ligação'),
  bibleRef: ['JHN.14.6', 'PSA.23.2-3', 'GEN.1.5', 'MAT.6.13'],
  body: C(`Preposições são palavras curtas que ligam. Três delas pedem atenção.

## por

Diz a causa, o meio, quem age e o lugar por onde se passa: {por amor do seu nome}, {foi feito por ele}, {pelo vale}. {senão por mim} é «a não ser através de mim».

## para

Diz o destino, a finalidade e a quem algo se destina: {para a outra margem}, {para testemunho}, {pão para os pobres}. Antes de verbo no infinitivo, é «com o fim de»: {saiu para semear}.

## a + a dá à

A preposição {a} «para, em direção a» se funde com o artigo {a}. Essa fusão chama-se crase e se marca com acento grave: {à luz}, {às trevas}. Também com {aquele}: {àquele}.

## A prova do masculino

Troque a palavra feminina por uma masculina. Se aparece {ao}, escreve-se {à}: {foi ao templo}, logo {foi à casa do rei}.

## Onde não há crase

Sem artigo feminino não há crase: antes de masculino, {a pé}; antes de verbo, {a falar}; antes do artigo {uma}. Em {a águas tranquilas}, o {a} está no singular e o nome no plural: é só preposição.`),
  vocab: [
    V('por', 'por', 'por causa de; através de'),
    V('para', 'para', 'com destino a; a fim de'),
    V('à', 'à', 'a + a'),
    V('margem', 'margem', 'beira'),
    V('vale', 'vale', 'terra baixa entre montes'),
    V('testemunho', 'testemunho', 'declaração de quem viu'),
    V('tentação', 'tentação', 'provação; convite ao mal'),
    V('senão', 'senão', 'a não ser'),
    V('tranquilas', 'tranquilo', 'calmas'),
    V('noite', 'noite', 'tempo sem sol'),
  ],
  rules: [
    { n: '1', text: T('{por}: causa, meio, agente, passagem. {para}: destino e finalidade.') },
    { n: '2', text: T('{a} + {a} dá {à}; {a} + {as} dá {às}.') },
    { n: '3', text: T('Se com um masculino se diz {ao}, com o feminino se escreve {à}.') },
  ],
  notes: [
    { label: T('Antes do possessivo'), text: T('Antes de {minha}, {tua}, {sua} no singular, o artigo é livre no Brasil, e a crase também: {à sua casa} e {a sua casa} estão certos para «em direção a».') },
  ],
  examples: [
    { text: 'Ninguém vem ao Pai senão por mim.', gloss: T('Só se chega ao Pai através de mim.') },
    { text: 'E Deus chamou à luz Dia', gloss: T('Deus deu à claridade o nome de Dia.') },
    { text: 'não nos induzas à tentação', gloss: T('Não nos leves para a provação.') },
    { text: 'guia-me pelas veredas da justiça por amor do seu nome', gloss: T('Conduz-me por caminhos retos, por causa do seu nome.') },
  ],
  tables: [
    { caption: T('Com crase e sem crase'), head: [T('Frase'), T('Por quê')], rows: [['voltou à terra', T('a + artigo a')], ['às três horas', T('a + artigo as')], ['voltou ao mar', T('masculino: ao')], ['começou a orar', T('verbo não leva artigo aqui')], ['foi a uma casa', T('uma já ocupa o lugar do artigo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está escrita certo?'), options: [T('Ele voltou à cidade.'), T('Ele veio à pé.'), T('Ele começou à falar.')], answer: 0, explanation: T('Com masculino seria {ao campo}, logo {à cidade}. {pé} é masculino e {falar} é verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte a preposição {a} ao artigo: «Ele deu água ___ ovelhas».'), answer: 'às', hint: T('{ovelhas} é feminino plural.'), explanation: T('Com masculino seria {aos servos}; com feminino é {às ovelhas}.') },
    { kind: 'choose', prompt: T('Em {Ele saiu para semear}, {para} diz:'), options: [T('a finalidade'), T('a causa'), T('quem age')], answer: 0, explanation: T('Antes de infinitivo, {para} quer dizer «com o fim de».') },
    { kind: 'match', prompt: T('Ligue a expressão ao valor da preposição.'), pairs: [{ a: 'feito por ele', b: T('quem age') }, { a: 'andou pelo vale', b: T('lugar de passagem') }, { a: 'pão para os pobres', b: T('a quem se destina') }, { a: 'morreu por falta de água', b: T('causa') }], answer: [0, 1, 2, 3], explanation: T('{por} tem vários valores; o contexto escolhe um.') },
  ],
};
