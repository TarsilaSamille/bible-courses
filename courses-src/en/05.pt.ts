import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('In the beginning was the Word'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Vamos ler a abertura do Evangelho de João na KJV. Quase tudo está no passado simples de {be}: {was}.

## Versículo 1

{In the beginning was the Word}: o verbo {was} vem antes do sujeito {the Word}. Isso dá peso à frase. A ordem comum seria {the Word was in the beginning}. {the Word was with God} diz com quem ele estava. Em {the Word was God}, o sujeito é {the Word}. {God} vai sem artigo, porque funciona como nome próprio.

## Versículos 2 e 3

{The same} quer dizer «este mesmo», ou seja, {he}. {All things were made by him} significa que ele fez todas as coisas: {were made} é «foram feitas», e {by} mostra por quem. {without him} é «sem ele». {was not any thing made} equivale a {nothing was made} «nada foi feito».

## Versículos 4 e 5

{In him was life}: outra vez o verbo antes do sujeito. {the light of men} é «a luz dos homens».

No versículo 5 o tempo muda. {shineth} é presente, hoje {shines}: a luz continua a brilhar. {comprehended} é passado, e {not} vem depois do verbo: hoje se diria {did not comprehend it}. A margem da KJV sugere também o sentido de «receber».`),
  vocab: [
    V('beginning', 'beginning', 'princípio, começo'),
    V('with', 'with', 'com'),
    V('without', 'without', 'sem'),
    V('thing', 'thing', 'coisa'),
    V('made', 'make', 'feito'),
    V('shine', 'shine', 'brilhar'),
    V('darkness', 'darkness', 'trevas, escuridão'),
    V('comprehend', 'comprehend', 'compreender, abarcar'),
    V('by', 'by', 'por'),
    V('nothing', 'nothing', 'nada'),
  ],
  rules: [
    { n: '1', text: T('A KJV pode pôr o verbo antes do sujeito: {In him was life}.') },
    { n: '2', text: T('{were made by him}: {by} apresenta quem fez a ação.') },
    { n: '3', text: T('{shineth} é presente; {comprehended} é passado.') },
  ],
  notes: [
    { label: T('A letra maiúscula'), text: T('{Word} «Verbo, Palavra» vem com maiúscula porque aqui nomeia uma pessoa. Para uma palavra qualquer escreve-se {word}.') },
  ],
  examples: [
    { text: 'In the beginning was the Word, and the Word was with God, and the Word was God', gloss: T('No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.') },
    { text: 'All things were made by him', gloss: T('Todas as coisas foram feitas por ele.') },
    { text: 'In him was life; and the life was the light of men', gloss: T('Nele estava a vida, e a vida era a luz dos homens.') },
    { text: 'And the light shineth in darkness; and the darkness comprehended it not', gloss: T('E a luz brilha nas trevas, e as trevas não a compreenderam.') },
  ],
  tables: [
    { caption: T('Da KJV ao inglês de hoje'), head: ['KJV', T('Hoje')], rows: [['in the beginning was the Word', 'the Word was in the beginning'], ['was not any thing made', 'nothing was made'], ['the light shineth', 'the light shines'], ['comprehended it not', 'did not comprehend it']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {In him was life}, qual é o sujeito?'), options: [T('him'), T('was'), T('life')], answer: 2, explanation: T('Na ordem comum seria {life was in him}: {life} é o que estava nele.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva a forma de hoje: «the light ___ in darkness» (KJV: {shineth}).'), answer: 'shines', hint: T('Troque -eth pela terminação atual de {he, she, it}.'), explanation: T('{-eth} marca o presente de terceira pessoa, hoje {-s}.') },
    { kind: 'choose', prompt: T('{comprehended it not} seria hoje:'), options: [T('does not comprehend it'), T('did not comprehended it'), T('did not comprehend it')], answer: 2, explanation: T('O passado vai para {did}, e {comprehend} fica na forma base.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'the same', b: T('este mesmo') }, { a: 'without him', b: T('sem ele') }, { a: 'by him', b: T('por ele') }, { a: 'with God', b: T('com Deus') }], answer: [0, 1, 2, 3], explanation: T('{with} e {without} são opostos, e {by} mostra quem fez.') },
  ],
};
