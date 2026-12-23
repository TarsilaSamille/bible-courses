import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('A ordem das palavras'),
  subtitle: T('Книга на столе. На столе книга.'),
  section: T('A frase e a tradução'),
  bibleRef: ['GEN.1.1', 'JHN.1.1', 'JHN.1.18'],
  body: C(`Como o caso já mostra quem faz o quê, a ordem fica livre para outra tarefa: separar o conhecido do novo.

## O novo vai para o fim

Numa frase neutra, começa-se pelo que já se sabe e termina-se com a notícia. {Брат читает книгу} responde a «o que o irmão lê?». {Книгу читает брат} responde a «quem lê o livro?». O sentido básico é o mesmo; muda o que se destaca.

## A ordem faz o papel do artigo

{Книга на столе} «O livro está na mesa»: fala-se de um livro conhecido. {На столе книга} «Na mesa há um livro»: o livro é a novidade.

## Quando algo aparece

Para apresentar um fato novo, o verbo costuma vir antes do sujeito: {Пришёл отец} «Chegou o pai».

## Fora do lugar comum

Pôr o objeto no começo pode dar relevo: {Бога не видел никто никогда}. {Бога} abre a frase como tema, e o peso cai em {никто никогда} «ninguém, nunca». Para achar o sujeito, procure o nominativo, e não a primeira palavra.`),
  vocab: [
    V('стол', 'стол', 'mesa'),
    V('начало', 'начало', 'princípio, começo'),
    V('сотворить', 'сотворить', 'criar'),
    V('вечер', 'вечер', 'tarde, anoitecer'),
    V('утро', 'утро', 'manhã'),
    V('вопрос', 'вопрос', 'pergunta'),
    V('ответ', 'ответ', 'resposta'),
    V('тьма', 'тьма', 'trevas'),
    V('порядок', 'порядок', 'ordem'),
    V('потом', 'потом', 'depois'),
  ],
  rules: [
    { n: '1', text: T('Conhecido primeiro, novidade no fim.') },
    { n: '2', text: T('O sujeito é o nominativo, esteja onde estiver.') },
    { n: '3', text: T('Fato novo que surge: verbo antes do sujeito.') },
  ],
  notes: [
    { label: T('A voz também decide'), text: T('Na fala, uma palavra dita com mais força pode ser a novidade em qualquer lugar. A regra do fim vale para a frase dita em tom neutro.') },
  ],
  examples: [
    { text: 'В начале сотворил Бог небо и землю.', translit: 'V nachale sotvoril Bog nebo i zemlyu.', gloss: T('No princípio Deus criou o céu e a terra.') },
    { text: 'В начале было Слово', translit: 'V nachale bɨlo Slovo', gloss: T('No princípio era a Palavra.') },
    { text: 'Бога не видел никто никогда', translit: 'Boga ne videl nikto nikogda', gloss: T('Ninguém jamais viu a Deus.') },
  ],
  tables: [
    { caption: T('A mesma ação, três perguntas'), head: [T('Pergunta'), T('Resposta')], rows: [[T('O que o irmão lê?'), 'Брат читает книгу.'], [T('Quem lê o livro?'), 'Книгу читает брат.'], [T('O que o irmão faz com o livro?'), 'Брат книгу читает.']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Сестру любит брат}: quem ama?'), options: [T('o irmão'), T('a irmã'), T('os dois, um ao outro')], answer: 0, explanation: T('{брат} está no nominativo, e {сестру} no acusativo, mesmo vindo primeiro.') },
  exercises: [
    { kind: 'fill', prompt: T('Responda a «quem lê a carta?» com a palavra russa para «irmã»: «Письмо читает ___».'), answer: 'сестра', hint: T('Quem lê é o sujeito. Em que caso ele fica?'), explanation: T('O sujeito fica no nominativo, também no fim da frase.') },
    { kind: 'choose', prompt: T('«Na mesa há um livro» (novidade: o livro) é:'), options: [T('На столе книга.'), T('Книга на столе.'), T('Книга на стол.')], answer: 0, explanation: T('O que é novo fica no fim. {Книга на столе} fala de um livro já conhecido.') },
    { kind: 'match', prompt: T('Ligue a frase à pergunta que ela responde.'), pairs: [{ a: 'Отец пришёл вчера.', b: T('Quando o pai veio?') }, { a: 'Вчера пришёл отец.', b: T('Quem veio ontem?') }, { a: 'Отец читает письмо.', b: T('O que o pai lê?') }, { a: 'Письмо читает отец.', b: T('Quem lê a carta?') }], answer: [0, 1, 2, 3], explanation: T('Olhe a última palavra: ela traz a resposta.') },
  ],
};
