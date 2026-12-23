import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Por e para'),
  subtitle: T('por nosotros, para todo el pueblo'),
  section: T('As preposições'),
  bibleRef: ['ROM.5.8', 'LUK.2.10', 'JHN.14.6'],
  body: C(`As duas palavras existem em português, e quase sempre coincidem. Uma ideia ajuda: {por} olha para trás, para a causa ou o caminho; {para} olha para a frente, para o alvo.

## para

Finalidade: {vive para servir} «vive para servir». Destinatário: {el pan es para ti} «o pão é para ti». Prazo: {para mañana} «para amanhã». Opinião: {para mí, es verdad} «para mim, é verdade».

## por

Causa: {por amor} «por amor». Meio e passagem: {por el camino} «pelo caminho». Em favor de alguém: {orar por los enfermos} «orar pelos doentes». Quem age na passiva: {hecho por él}. Troca e preço: {ojo por ojo} «olho por olho».

## O tempo

As partes do dia vão com {por}: {por la mañana} «de manhã», {por la noche} «à noite».

## Sem contração

«Pelo» e «pela» ficam em duas palavras: {por el}, {por la}.

## Duas perguntas

{¿por qué?} pergunta a causa. {¿para qué?} pergunta a finalidade.`),
  vocab: [
    V('por', 'por', 'por'),
    V('para', 'para', 'para'),
    V('ojo', 'ojo', 'olho'),
    V('pecador', 'pecador', 'pecador'),
    V('causa', 'causa', 'causa'),
    V('precio', 'precio', 'preço'),
    V('ayudar', 'ayudar', 'ajudar'),
    V('noticia', 'noticia', 'notícia'),
    V('salvador', 'salvador', 'salvador'),
    V('pagar', 'pagar', 'pagar'),
  ],
  rules: [
    { n: '1', text: T('{para}: alvo, destinatário, prazo, opinião.') },
    { n: '2', text: T('{por}: causa, meio, passagem, troca, em favor de.') },
    { n: '3', text: T('{por qué} pergunta a causa; {para qué}, a finalidade.') },
  ],
  notes: [
    { label: T('Quatro formas parecidas'), text: T('{¿por qué?} pergunta. {porque} responde. {el porqué} é um nome, «o motivo». {por que} aparece pouco, com sentido de «pelo qual».') },
  ],
  examples: [
    { text: 'Cristo murió por nosotros', gloss: T('Cristo morreu por nós.') },
    { text: 'nuevas de gran gozo, que será para todo el pueblo', gloss: T('notícias de grande alegria, que será para todo o povo') },
    { text: 'nadie viene al Padre, sino por mí', gloss: T('Ninguém vem ao Pai senão por mim.') },
  ],
  tables: [
    { caption: T('por ou para'), head: [T('Ideia'), T('Palavra'), T('Exemplo')], rows: [[T('causa'), 'por', 'por amor'], [T('passagem'), 'por', 'por la puerta'], [T('em favor de'), 'por', 'orar por el pueblo'], [T('finalidade'), 'para', 'vive para servir'], [T('destinatário'), 'para', 'un libro para ti'], [T('prazo'), 'para', 'para mañana']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Este libro es para ti} mostra:'), options: [T('quem recebe o livro'), T('quem escreveu o livro'), T('o preço do livro')], answer: 0, explanation: T('{para} aponta para o destinatário. Quem escreveu seria {escrito por ti}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {por} ou {para}: «Come ___ vivir» (finalidade).'), answer: 'para', hint: T('Viver é o alvo.'), explanation: T('O alvo de uma ação se diz com {para} + infinitivo.') },
    { kind: 'choose', prompt: T('Complete: {El libro fue escrito ___ Pablo}. Paulo é o autor.'), options: [T('por'), T('para'), T('al')], answer: 0, explanation: T('Na passiva, quem age vem com {por}. {para Pablo} seria o destinatário.') },
    { kind: 'match', prompt: T('Ligue a expressão à ideia.'), pairs: [{ a: 'por amor', b: T('causa') }, { a: 'por la noche', b: T('parte do dia') }, { a: 'para mañana', b: T('prazo') }, { a: 'para mí, es verdad', b: T('opinião') }], answer: [0, 1, 2, 3], explanation: T('{por} dá o motivo e o momento do dia; {para} dá o limite e o ponto de vista.') },
  ],
};
