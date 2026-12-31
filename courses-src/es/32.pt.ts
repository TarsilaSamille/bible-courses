import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('A frase principal'),
  subtitle: T('Dijo Dios; no vino, sino que; me gusta'),
  section: T('Os números e a frase'),
  bibleRef: ['JHN.3.3', 'MRK.10.45', '1JN.4.8'],
  body: C(`A frase simples tem um verbo conjugado e, muitas vezes, um sujeito, que é de quem se fala.

## A ordem

A mais comum é sujeito, verbo, complemento: {Dios ama al mundo}. Mas o sujeito pode vir depois do verbo, sobretudo com {venir}, {llegar} e nas falas de um relato: {Vino una mujer}, {Dijo Dios}. O verbo concorda com ele do mesmo jeito.

## Sem sujeito à vista

O final do verbo basta: {creo} «creio». {hay} e os verbos que falam do clima não têm sujeito: {hay luz}, {llueve} «chove».

## Perguntar

As palavras podem ser as mesmas: {¿Viene Pedro?}, {¿Pedro viene?}. O sinal {¿} avisa que é pergunta.

## pero e sino

{pero} acrescenta um contraste: {es pobre, pero alegre}. {sino} corrige o que se negou: {no es pobre, sino rico} «não é pobre, e sim rico». Antes de verbo conjugado, {sino que}: {no duerme, sino que ora}.

## Gostar

Em {me gusta el pan}, o sujeito é {el pan}: «o pão me agrada». Por isso o verbo concorda com a coisa: {me gustan los libros}.`),
  vocab: [
    V('pero', 'pero', 'mas'),
    V('sino', 'sino', 'mas sim, e sim'),
    V('gustar', 'gustar', 'agradar, gostar'),
    V('rico', 'rico', 'rico'),
    V('solo', 'solo', 'só, sozinho'),
    V('también', 'también', 'também'),
    V('llover', 'llover', 'chover'),
    V('nacer', 'nacer', 'nascer'),
    V('rescate', 'rescate', 'resgate'),
    V('o', 'o', 'ou'),
  ],
  rules: [
    { n: '1', text: T('O verbo concorda com o sujeito, venha ele antes ou depois.') },
    { n: '2', text: T('{no} … {sino}: corrige. {pero}: contrasta.') },
    { n: '3', text: T('{me gusta} + singular; {me gustan} + plural.') },
  ],
  notes: [
    { label: T('y e o mudam'), text: T('Antes do som «i», {y} vira {e}: {padre e hijo}. Antes do som «o», {o} vira {u}: {siete u ocho}.') },
  ],
  examples: [
    { text: 'Respondió Jesús y le dijo', gloss: T('Jesus respondeu e lhe disse.') },
    { text: 'no vino para ser servido, sino para servir', gloss: T('Não veio para ser servido, mas para servir.') },
    { text: 'porque Dios es amor', gloss: T('Porque Deus é amor.') },
  ],
  tables: [
    { caption: T('pero ou sino'), head: [T('Forma'), T('O que faz'), T('Exemplo')], rows: [['pero', T('soma um contraste'), 'Es joven, pero fuerte'], ['sino', T('troca uma ideia por outra'), 'No es joven, sino viejo'], ['sino que', T('o mesmo, com verbo'), 'No canta, sino que llora']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: {No es lunes, ___ martes}.'), options: [T('pero'), T('y'), T('sino')], answer: 2, explanation: T('Nega-se um dia e põe-se o certo no lugar: é o trabalho de {sino}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {gustar}, presente: «Me ___ los libros».'), answer: 'gustan', hint: T('O sujeito vem depois.'), explanation: T('O que agrada é o sujeito, e {los libros} é plural.') },
    { kind: 'choose', prompt: T('Em {Vino una mujer de Samaria}, quem é o sujeito?'), options: [T('não há sujeito'), T('Samaria'), T('una mujer de Samaria')], answer: 2, explanation: T('O sujeito é quem veio, mesmo aparecendo depois do verbo.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sujeito.'), pairs: [{ a: 'Vino', b: 'una mujer' }, { a: 'Vinieron', b: 'dos mujeres' }, { a: 'Vine', b: 'yo' }, { a: 'Vinimos', b: 'nosotros' }], answer: [0, 1, 2, 3], explanation: T('O verbo concorda com o sujeito também quando vem na frente.') },
  ],
};
