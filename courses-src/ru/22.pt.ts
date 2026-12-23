import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('A negação'),
  subtitle: T('не, нет, ни… ни, никто не'),
  section: T('O verbo: tempo, modo e negação'),
  bibleRef: ['JHN.1.18', '1CO.13.2', 'ROM.8.38'],
  body: C(`O russo nega com {не}, {нет} e {ни}. Cada um tem o seu lugar.

## {не}

{не} fica logo antes daquilo que nega: {я не знаю} «não sei», {не он сказал это} «não foi ele que disse isso». Ao mudar {не} de lugar, muda o que é negado.

## {нет}

{нет} é a resposta «não». É também «não há», com genitivo: {нет хлеба} «não há pão».

## Ninguém, nada, nunca

{никто} «ninguém», {ничто} «nada», {никогда} «nunca» e {нигде} «em lugar nenhum» pedem também {не} junto do verbo: {никто не знает} «ninguém sabe», {я никогда не читаю} «nunca leio». Em português o «não» some quando «ninguém» vem antes; em russo ele fica.

{ни… ни} é «nem… nem»: {ни отец, ни мать не знают} «nem o pai nem a mãe sabem».

## O objeto negado

Depois de verbo negado, o objeto direto muitas vezes passa do acusativo ao genitivo: {любви не имею} «não tenho amor». O acusativo também é possível no russo de hoje.`),
  vocab: [
    V('не', 'не', 'não'),
    V('ни', 'ни', 'nem'),
    V('никогда', 'никогда', 'nunca'),
    V('нигде', 'нигде', 'em lugar nenhum'),
    V('смерть', 'смерть', 'morte'),
    V('ангел', 'ангел', 'anjo'),
    V('а', 'а', 'e, mas (contraste)'),
    V('но', 'но', 'mas'),
    V('уверен', 'уверен', 'seguro, certo'),
  ],
  rules: [
    { n: '1', text: T('{не} fica antes da palavra negada.') },
    { n: '2', text: T('{никто}, {ничто}, {никогда} + {не} + verbo.') },
    { n: '3', text: T('{нет} «não há» pede genitivo.') },
  ],
  notes: [
    { label: T('A preposição no meio'), text: T('{никто} e {ничто} se abrem para receber a preposição: {ни с кем} «com ninguém», {ни в чём} «em nada».') },
  ],
  examples: [
    { text: 'Бога не видел никто никогда', translit: 'Boga ne videl nikto nikogda', gloss: T('Ninguém jamais viu a Deus.') },
    { text: 'а не имею любви, - то я ничто', translit: 'a ne imeyu lyubvi, - to ya nichto', gloss: T('E se não tenho amor, nada sou.') },
    { text: 'ни смерть, ни жизнь, ни Ангелы', translit: 'ni smert’, ni zhizn’, ni Angelɨ', gloss: T('Nem morte, nem vida, nem anjos.') },
  ],
  tables: [
    { caption: T('Perguntas e negações'), head: [T('Pergunta'), T('Negação'), T('Sentido')], rows: [['кто', 'никто', T('ninguém')], ['что', 'ничто', T('nada')], ['когда', 'никогда', T('nunca')], ['где', 'нигде', T('em lugar nenhum')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nunca leio» é:'), options: [T('Я никогда читаю.'), T('Я никогда не читаю.'), T('Я ни читаю.')], answer: 1, explanation: T('{никогда} não dispensa o {не} antes do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Никто ___ знает» («Ninguém sabe»).'), answer: 'не', hint: T('Falta a segunda negação.'), explanation: T('Com {никто}, o verbo leva também {не}.') },
    { kind: 'choose', prompt: T('Em {не он сказал это}, o que é negado?'), options: [T('que algo foi dito'), T('que tenha sido ele'), T('que ele exista')], answer: 1, explanation: T('{не} está antes de {он}: alguém disse isso, mas não ele.') },
    { kind: 'match', prompt: T('Ligue a pergunta à negação.'), pairs: [{ a: 'кто', b: 'никто' }, { a: 'что', b: 'ничто' }, { a: 'когда', b: 'никогда' }, { a: 'где', b: 'нигде' }], answer: [0, 1, 2, 3], explanation: T('O prefixo {ни-} transforma a pergunta em negação.') },
  ],
};
