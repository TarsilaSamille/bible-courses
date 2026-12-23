import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Artigos e plural'),
  subtitle: T('a word, an hour, the words'),
  section: T('O nome e o artigo'),
  bibleRef: ['GEN.1.4', 'JHN.1.6', 'LUK.15.4'],
  body: C(`O nome inglês não tem gênero gramatical. {the} serve para tudo: {the book} «o livro», {the house} «a casa», {the books} «os livros».

## Um ou uma

«Um» e «uma» são {a} ou {an}. Usa-se {a} antes de som de consoante: {a word} «uma palavra». Usa-se {an} antes de som de vogal: {an angel} «um anjo».

O que conta é o som, não a letra. O {h} de {hour} é mudo, por isso {an hour} «uma hora». {university} começa com o som de {you}, por isso {a university} «uma universidade».

## Conhecido ou novo

{a} e {an} apresentam algo novo: {a man came} «veio um homem». {the} fala do que já se conhece: {the man spoke} «o homem falou».

## O plural

Em geral, acrescenta-se {-s}: {word}, {words}. Depois de {s}, {x}, {z}, {ch} e {sh}, acrescenta-se {-es}: {church}, {churches} «igrejas». Consoante + {y} vira {-ies}: {city}, {cities} «cidades». Vogal + {y} só ganha {-s}: {day}, {days} «dias».

{a} e {an} não vão com plural. «Uns livros» é {some books}.`),
  vocab: [
    V('word', 'word', 'palavra'),
    V('book', 'book', 'livro'),
    V('house', 'house', 'casa'),
    V('man', 'man', 'homem'),
    V('light', 'light', 'luz'),
    V('day', 'day', 'dia'),
    V('hour', 'hour', 'hora'),
    V('city', 'city', 'cidade'),
    V('church', 'church', 'igreja'),
    V('angel', 'angel', 'anjo'),
  ],
  rules: [
    { n: '1', text: T('{the} não muda: serve ao singular e ao plural.') },
    { n: '2', text: T('{a} antes de som de consoante, {an} antes de som de vogal, e só no singular.') },
    { n: '3', text: T('Plural: {-s}; {-es} depois de {s}, {x}, {z}, {ch}, {sh}; consoante + {y} vira {-ies}.') },
  ],
  notes: [
    { label: T('O inglês antigo da KJV'), text: T('Na Bíblia King James (KJV), de 1611, você encontra {an hundred} e {an house}. Hoje se diz {a hundred} «cem» e {a house} «uma casa», porque esse {h} se pronuncia.') },
  ],
  examples: [
    { text: 'And God saw the light, that it was good', gloss: T('E Deus viu a luz, que era boa.') },
    { text: 'There was a man sent from God, whose name was John', gloss: T('Houve um homem enviado por Deus, cujo nome era João.') },
    { text: 'having an hundred sheep', gloss: T('Tendo cem ovelhas.') },
    { text: 'The books are in the house.', gloss: T('Os livros estão na casa.') },
  ],
  tables: [
    { caption: T('O plural regular'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('geral'), 'word', 'words'], ['s, x, z, ch, sh', 'church', 'churches'], [T('consoante + y'), 'city', 'cities'], [T('vogal + y'), 'day', 'days']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual está certo?'), options: [T('a hour'), T('an hour'), T('an university')], answer: 1, explanation: T('O {h} de {hour} é mudo e a palavra começa com som de vogal. {university} começa com som de consoante e pede {a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {city} no plural: «two ___» («duas cidades»).'), answer: 'cities', hint: T('Termina em consoante + y.'), explanation: T('Consoante + {y} vira {-ies}: {city}, {cities}.') },
    { kind: 'choose', prompt: T('Qual frase fala de um homem que ainda não foi apresentado?'), options: [T('The man came.'), T('A man came.'), T('The men came.')], answer: 1, explanation: T('{a} apresenta algo novo; {the} aponta para o que já se conhece.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'church', b: 'churches' }, { a: 'body', b: 'bodies' }, { a: 'day', b: 'days' }, { a: 'box', b: 'boxes' }], answer: [0, 1, 2, 3], explanation: T('{ch} e {x} pedem {-es}, {body} troca {y} por {-ies}, e {day} tem vogal antes do {y}.') },
  ],
};
