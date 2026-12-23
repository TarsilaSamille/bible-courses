import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Substantivo, artigo e adjetivo'),
  subtitle: T('a luz verdadeira, o bom Pastor'),
  section: T('As palavras e suas classes'),
  bibleRef: ['JHN.1.9', 'JHN.10.11', 'MAT.5.3-5'],
  body: C(`Estas três classes andam juntas: o substantivo dá o nome, o artigo o apresenta e o adjetivo o caracteriza.

## O substantivo

Dá nome a seres, coisas, qualidades e ações: {pastor}, {luz}, {bondade}, {choro}. O comum serve a toda a espécie: {homem}. O próprio nomeia um só ser e leva maiúscula: {João}.

## O artigo

O definido aponta algo conhecido: {o}, {a}, {os}, {as}. O indefinido apresenta algo ainda não identificado: {um}, {uma}, {uns}, {umas}.

## O adjetivo

Diz como é o ser e concorda com o substantivo: {a luz verdadeira}, {as boas obras}. Em geral vem depois. Com alguns, a posição muda o sentido: {um grande homem} é notável; {um homem grande} é alto.

## O artigo transforma

Com artigo, outra classe pode virar substantivo. Em {os mansos herdarão a terra}, o adjetivo {mansos} nomeia pessoas.`),
  vocab: [
    V('substantivo', 'substantivo', 'palavra que dá nome'),
    V('artigo', 'artigo', 'palavra que apresenta o substantivo'),
    V('adjetivo', 'adjetivo', 'palavra que caracteriza'),
    V('luz', 'luz', 'claridade'),
    V('verdadeira', 'verdadeiro', 'autêntica, real'),
    V('mansos', 'manso', 'brandos, pacíficos'),
    V('herdar', 'herdar', 'receber por herança'),
    V('profeta', 'profeta', 'quem fala em nome de Deus'),
    V('obras', 'obra', 'aquilo que se faz'),
  ],
  rules: [
    { n: '1', text: T('O artigo e o adjetivo tomam o gênero e o número do substantivo.') },
    { n: '2', text: T('{o}, {a}, {os}, {as}: definido. {um}, {uma}, {uns}, {umas}: indefinido.') },
    { n: '3', text: T('O artigo pode transformar outra palavra em substantivo.') },
  ],
  notes: [
    { label: T('Masculinos em {-a}'), text: T('{profeta}, {problema} e {dia} terminam em {-a}, mas são masculinos: {os maiores profetas}, {um problema}. A mulher que profetiza é {a profetisa}.') },
  ],
  examples: [
    { text: 'Ali estava a luz verdadeira', gloss: T('«Luz» é substantivo feminino; «a» e «verdadeira» concordam com ele.') },
    { text: 'Eu sou o bom Pastor', gloss: T('O adjetivo «bom» vem antes do substantivo.') },
    { text: 'Bem-aventurados os pobres de espírito', gloss: T('«Pobres», com o artigo «os», funciona como substantivo.') },
  ],
  tables: [
    { caption: T('O artigo'), head: [T('Uso'), T('Definido'), T('Indefinido')], rows: [[T('masculino singular'), 'o homem', 'um homem'], [T('feminino singular'), 'a palavra', 'uma palavra'], [T('masculino plural'), 'os homens', 'uns homens'], [T('feminino plural'), 'as palavras', 'umas palavras']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {a luz verdadeira}, qual palavra é o adjetivo?'), options: [T('verdadeira'), T('luz'), T('a')], answer: 0, explanation: T('{verdadeira} diz como é a luz. {luz} é o substantivo, e {a} é o artigo.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo definido: «Ouvimos ___ profetas.»'), answer: 'os', hint: T('{profeta} termina em {-a}, mas é masculino.'), explanation: T('{profetas} é masculino plural, e o artigo concorda com ele.') },
    { kind: 'choose', prompt: T('Em {os mansos herdarão a terra}, {mansos} funciona como:'), options: [T('substantivo'), T('artigo'), T('verbo')], answer: 0, explanation: T('O artigo {os} faz do adjetivo um nome de pessoas.') },
    { kind: 'match', prompt: T('Ligue a palavra à sua classe.'), pairs: [{ a: 'João', b: T('substantivo próprio') }, { a: 'pastor', b: T('substantivo comum') }, { a: 'uma', b: T('artigo indefinido') }, { a: 'verdadeira', b: T('adjetivo') }], answer: [0, 1, 2, 3], explanation: T('O próprio nomeia um só ser; o comum serve a toda a espécie.') },
  ],
};
