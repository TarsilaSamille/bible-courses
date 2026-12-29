import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('As frases com if'),
  subtitle: T('if you love me; if he were here'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.15', 'JHN.8.42', 'JHN.11.21', 'ROM.8.31'],
  body: C(`{if} é «se». A frase tem duas partes: a condição e o resultado. O tempo do verbo mostra se a condição é real ou imaginada.

## Sempre verdadeiro

{if} + presente, presente: {if you ask, you learn} «se você pergunta, aprende».

## Possível no futuro

{if} + presente, {will}: {if he comes, I will be glad} «se ele vier, ficarei contente». Depois de {if}, o inglês usa o presente onde o português diz «vier».

## Imaginado agora

{if} + passado, {would} + forma base: {if I had time, I would go} «se eu tivesse tempo, iria». O passado aqui marca distância do real, não tempo. Com {be}, a forma cuidada é {were} para todas as pessoas: {if he were here} «se ele estivesse aqui».

## Imaginado no passado

{if} + {had} + particípio, {would have} + particípio: {if he had come, I would have seen him} «se ele tivesse vindo, eu o teria visto». Aqui {be} fica {had been}.

## unless e wish

{unless} é «a não ser que»: {unless you help me, I cannot go}. {I wish} + passado exprime pena: {I wish he were here} «quem dera ele estivesse aqui».`),
  vocab: [
    V('if', 'if', 'se'),
    V('unless', 'unless', 'a não ser que'),
    V('wish', 'wish', 'desejar'),
    V('would', 'would', 'forma do condicional'),
    V('ask', 'ask', 'perguntar, pedir'),
    V('learn', 'learn', 'aprender'),
    V('commandment', 'commandment', 'mandamento'),
    V('died', 'die', 'morreu, morrido'),
    V('against', 'against', 'contra'),
    V('glad', 'glad', 'contente'),
  ],
  rules: [
    { n: '1', text: T('Possível: {if} + presente, {will} + base.') },
    { n: '2', text: T('Imaginado agora: {if} + passado, {would} + base.') },
    { n: '3', text: T('Imaginado no passado: {if} + {had} + particípio, {would have} + particípio.') },
  ],
  notes: [
    { label: T('Formas da KJV'), text: T('Em {my brother had not died} (João 11:21), {had} vale por {would have}: «meu irmão não teria morrido». E {If God be for us} usa a forma base {be} na condição; hoje se diz {if God is for us}.') },
  ],
  examples: [
    { text: 'If ye love me, keep my commandments', gloss: T('Se me amais, guardai os meus mandamentos.') },
    { text: 'If God were your Father, ye would love me', gloss: T('Se Deus fosse vosso Pai, vós me amaríeis.') },
    { text: 'Lord, if thou hadst been here, my brother had not died', gloss: T('Senhor, se tivesses estado aqui, meu irmão não teria morrido.') },
    { text: 'If God be for us, who can be against us?', gloss: T('Se Deus é por nós, quem pode ser contra nós?') },
  ],
  tables: [
    { caption: T('As condições'), head: [T('Tipo'), 'if', T('Resultado')], rows: [[T('sempre verdadeiro'), 'if you ask', 'you learn'], [T('possível'), 'if you ask', 'you will learn'], [T('imaginado agora'), 'if you asked', 'you would learn'], [T('imaginado no passado'), 'if you had asked', 'you would have learned']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase imagina algo diferente no passado?'), options: [T('If he came, I would see him.'), T('If he had come, I would have seen him.'), T('If he comes, I will see him.')], answer: 1, explanation: T('{had come} e {would have seen} falam de um passado que não aconteceu.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {come}: «If he ___, I will be glad» («Se ele vier, ficarei contente»).'), answer: 'comes', hint: T('Depois de {if}, presente, com o sujeito «ele».'), explanation: T('A condição possível fica no presente, e {he} pede {-s}. {will} vai na outra parte.') },
    { kind: 'choose', prompt: T('{Unless you help me, I cannot go} quer dizer:'), options: [T('se você me ajudar, não posso ir'), T('se você não me ajudar, não posso ir'), T('você me ajuda, mas não vou')], answer: 1, explanation: T('{unless} já traz a negação: equivale a {if not}.') },
    { kind: 'match', prompt: T('Ligue a condição ao resultado.'), pairs: [{ a: 'if you ask him tomorrow', b: 'he will answer' }, { a: 'if you asked him now', b: 'he would answer' }, { a: 'if you had asked him yesterday', b: 'he would have answered' }], answer: [0, 1, 2], explanation: T('Presente vai com {will}, passado com {would}, e {had} + particípio com {would have}.') },
  ],
};
