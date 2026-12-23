import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Verbos que mudam a vogal'),
  subtitle: T('quiero, puedo, pido'),
  section: T('Os verbos'),
  bibleRef: ['PHP.4.13', 'MRK.9.23', 'MAT.7.8'],
  body: C(`Em muitos verbos, a vogal antes do final muda quando a força da voz cai nela. O final continua regular.

## e vira ie

{querer} «querer»: {quiero}, {quieres}, {quiere}, {quieren}. Assim também {entender}, {pensar}, {perder} e {sentir}.

## o vira ue

{poder} «poder»: {puedo}, {puedes}, {puede}, {pueden}. Assim também {volver} «voltar», {morir} «morrer», {dormir} e {encontrar}. Em {jugar} «jogar, brincar», é o {u} que vira {ue}: {juego}.

## e vira i

Só em verbos em {-ir}: {pedir} «pedir»: {pido}, {pides}, {pide}, {piden}. Assim também {servir}, {seguir} «seguir» e {repetir}.

## Nós e vós não mudam

Em {queremos}, {podemos}, {pedimos}, {queréis}, {podéis}, {pedís}, a força cai no final e a vogal fica como no infinitivo.

## Uma dica do português

Muitas vezes o {ie} e o {ue} aparecem onde temos «e» e «o» abertos: {tierra} «terra», {puerta} «porta», {pierde} «perde», {muere} «morre».`),
  vocab: [
    V('querer', 'querer', 'querer'),
    V('poder', 'poder', 'poder'),
    V('entender', 'entender', 'entender'),
    V('pensar', 'pensar', 'pensar'),
    V('volver', 'volver', 'voltar'),
    V('morir', 'morir', 'morrer'),
    V('pedir', 'pedir', 'pedir'),
    V('seguir', 'seguir', 'seguir'),
    V('servir', 'servir', 'servir'),
    V('buscar', 'buscar', 'procurar, buscar'),
  ],
  rules: [
    { n: '1', text: T('{e} → {ie}: {quiero}. {o} → {ue}: {puedo}.') },
    { n: '2', text: T('{e} → {i} só em verbos em {-ir}: {pido}.') },
    { n: '3', text: T('No presente, «nós» e «vós» mantêm a vogal: {podemos}, {podéis}.') },
  ],
  notes: [
    { label: T('Como saber'), text: T('O infinitivo não avisa: {pedir} muda para {i}, {sentir} muda para {ie} e {vivir} não muda. Aprenda o verbo junto com a forma de «eu».') },
  ],
  examples: [
    { text: 'Todo lo puedo en Cristo que me fortalece.', gloss: T('Tudo posso em Cristo, que me fortalece.') },
    { text: 'Si puedes creer, al que cree todo le es posible.', gloss: T('Se podes crer, tudo é possível ao que crê.') },
    { text: 'todo aquel que pide, recibe', gloss: T('Todo o que pede recebe.') },
  ],
  tables: [
    { caption: T('As três mudanças'), head: [T('Pessoa'), 'querer (ie)', 'poder (ue)', 'pedir (i)'], rows: [['yo', 'quiero', 'puedo', 'pido'], ['tú', 'quieres', 'puedes', 'pides'], ['él, ella, usted', 'quiere', 'puede', 'pide'], ['nosotros', 'queremos', 'podemos', 'pedimos'], ['vosotros', 'queréis', 'podéis', 'pedís'], ['ellos, ustedes', 'quieren', 'pueden', 'piden']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós voltamos» ({volver}, presente) é:'), options: [T('vuelvemos'), T('volvemos'), T('vuelven')], answer: 1, explanation: T('Em «nós» a força cai no final, e o {o} não muda.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «El hijo ___ pan» ({pedir}, presente).'), answer: 'pide', hint: T('O {e} muda, porque a força cai nele.'), explanation: T('{pedir} troca {e} por {i} em todas as pessoas do presente, menos «nós» e «vós».') },
    { kind: 'choose', prompt: T('Qual forma está certa?'), options: [T('yo entendo'), T('yo entiendo'), T('yo entindo')], answer: 1, explanation: T('{entender} é do grupo {e} → {ie}. Só verbos em {-ir} fazem {e} → {i}.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'muero', b: 'morir' }, { a: 'sirvo', b: 'servir' }, { a: 'pierdo', b: 'perder' }, { a: 'juego', b: 'jugar' }], answer: [0, 1, 2, 3], explanation: T('Desfeita a mudança da vogal, aparece o verbo do dicionário.') },
  ],
};
