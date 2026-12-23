import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Acentos e ligações'),
  subtitle: T('é, è, ê, ç, œ, l’'),
  section: T('Sons e escrita'),
  bibleRef: ['JHN.14.6', 'PSA.23.3'],
  body: C(`O acento francês não marca a sílaba forte. Ele mostra o som da vogal ou separa duas palavras parecidas.

## Sobre o e

{é} é fechado, como «ê»: {vérité} «verdade». {è} e {ê} são abertos, como «é»: {père} «pai», {tête} «cabeça».

## Para separar palavras

{à} é a preposição «a»; {a} é «tem». {où} é «onde»; {ou} é «ou». O som é igual, só a escrita distingue.

## Outros sinais

{ç} soa «s» antes de {a}, {o}, {u}: {leçon} «lição». O trema separa as vogais: {Noël} «Natal». {œ} é {o} e {e} unidos: {cœur} «coração», {œuvre} «obra».

## O apóstrofo

{le}, {la}, {je}, {ne}, {de}, {que} e outras palavrinhas perdem a vogal antes de outra vogal ou de {h} mudo: {l’homme} «o homem», {j’ai} «tenho». Essa queda é obrigatória.

## A ligação

Uma consoante muda pode voltar a soar antes de vogal: em {les enfants} «as crianças», o {s} de {les} soa «z». Isso se chama {liaison}.`),
  vocab: [
    V('vérité', 'vérité', 'verdade'),
    V('père', 'père', 'pai'),
    V('tête', 'tête', 'cabeça'),
    V('leçon', 'leçon', 'lição'),
    V('Noël', 'Noël', 'Natal'),
    V('cœur', 'cœur', 'coração'),
    V('œuvre', 'œuvre', 'obra'),
    V('homme', 'homme', 'homem'),
    V('où', 'où', 'onde'),
    V('ou', 'ou', 'ou'),
    V('âme', 'âme', 'alma'),
  ],
  rules: [
    { n: '1', text: T('{é} fechado; {è} e {ê} abertos. Nenhum deles indica a sílaba forte.') },
    { n: '2', text: T('{ç} aparece antes de {a}, {o}, {u} e soa «s».') },
    { n: '3', text: T('{le}, {la}, {je}, {ne}, {de}, {que} viram {l’}, {j’}, {n’}, {d’}, {qu’} antes de vogal.') },
  ],
  notes: [
    { label: T('Maiúsculas sem acento'), text: T('O texto da Segond escreve {A cause de}, sem acento na maiúscula. Hoje se recomenda {À cause de}. As duas grafias se leem do mesmo jeito.') },
  ],
  examples: [
    { text: 'Je suis le chemin, la vérité, et la vie', gloss: T('Eu sou o caminho, a verdade e a vida.') },
    { text: 'A cause de son nom', gloss: T('Por causa do seu nome.') },
    { text: 'Où est l’homme?', gloss: T('Onde está o homem?') },
  ],
  tables: [
    { caption: T('Os sinais'), head: [T('Sinal'), T('Efeito'), T('Exemplo')], rows: [['é', T('e fechado'), 'vérité'], ['è, ê', T('e aberto'), 'père, tête'], ['à, ù', T('separa palavras'), 'à, où'], ['ç', T('som de «s»'), 'leçon'], ['ë, ï', T('vogais separadas'), 'Noël']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Onde» se escreve:'), options: [T('ou'), T('à'), T('où')], answer: 2, explanation: T('O acento grave separa {où} «onde» de {ou} «ou».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Je suis le chemin, la ___, et la vie» («a verdade»).'), answer: 'vérité', hint: T('Os dois e são fechados.'), explanation: T('O {e} fechado leva acento agudo: {é}.') },
    { kind: 'choose', prompt: T('O que a cedilha faz em {leçon}?'), options: [T('dá ao c o som de «k»'), T('marca a sílaba forte'), T('dá ao c o som de «s»')], answer: 2, explanation: T('Sem a cedilha, {c} antes de {o} soaria «k».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'à', b: T('a, para') }, { a: 'a', b: T('tem') }, { a: 'où', b: T('onde') }, { a: 'ou', b: T('ou') }], answer: [0, 1, 2, 3], explanation: T('O acento não muda o som de {à} nem de {où}: ele só distingue as palavras na escrita.') },
  ],
};
