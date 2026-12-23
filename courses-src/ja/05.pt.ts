import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('A partícula の (no) e os contadores'),
  subtitle: T('神の子 (Kami no ko), 三人 (sannin)'),
  section: T('O nome'),
  bibleRef: ['JHN.6.9', 'JHN.8.12', 'LUK.15.11'],
  body: C(`O nome japonês não tem gênero nem artigo, e em geral não muda no plural. {人} (hito) pode ser «pessoa», «a pessoa» ou «pessoas».

## {の} (no) liga dois nomes

{の} (no) funciona como «de», mas a ordem é a inversa da nossa: primeiro o dono, depois a coisa. {神の子} (Kami no ko) é «filho de Deus»; {世の光} (yo no hikari) é «luz do mundo».

## Plural de pessoas

Quando é preciso, junta-se {たち} (tachi) a pessoas: {弟子たち} (deshitachi) «discípulos».

## Contar pede contador

Para contar, o número leva um contador, uma palavrinha que diz que tipo de coisa se conta. Pessoas usam {人} (nin), com duas exceções: {一人} (hitori) «uma pessoa» e {二人} (futari) «duas pessoas». Depois vem {三人} (sannin) «três pessoas». Animais pequenos usam {匹} (hiki).

## O contador geral

De um a nove, coisas em geral levam {つ} (tsu): {一つ} (hitotsu), {二つ} (futatsu), {三つ} (mittsu).

## Onde fica

O número pode vir depois do nome: {パン五つ} (pan itsutsu) «cinco pães».`),
  vocab: [
    V('の', 'の', 'no, de'),
    V('世', '世', 'yo, mundo'),
    V('弟子', '弟子', 'deshi, discípulo'),
    V('子供', '子供', 'kodomo, criança'),
    V('本', '本', 'hon, livro'),
    V('先生', '先生', 'sensei, mestre'),
    V('一人', '一人', 'hitori, uma pessoa'),
    V('二人', '二人', 'futari, duas pessoas'),
    V('魚', '魚', 'sakana, peixe'),
  ],
  rules: [
    { n: '1', text: T('Dono + {の} (no) + coisa: {神の子} (Kami no ko).') },
    { n: '2', text: T('O nome em geral não muda no plural.') },
    { n: '3', text: T('Para contar: número + contador.') },
  ],
  notes: [
    { label: T('O som do contador muda'), text: T('{匹} (hiki) se adapta ao número: {一匹} (ippiki), {二匹} (nihiki), {三匹} (sanbiki). Aprenda o par inteiro.') },
  ],
  examples: [
    { text: 'パン五つと、さかな二ひき', translit: 'Pan itsutsu to, sakana nihiki.', gloss: T('Cinco pães e dois peixes.') },
    { text: 'わたしは世の光である', translit: 'Watashi wa yo no hikari de aru.', gloss: T('Eu sou a luz do mundo.') },
    { text: '先生の本', translit: 'Sensei no hon.', gloss: T('O livro do mestre.') },
  ],
  tables: [
    { caption: T('Contar pessoas, coisas e animais'), head: [T('Número'), T('Pessoas'), T('Coisas'), T('Animais pequenos')], rows: [['1', '一人 (hitori)', '一つ (hitotsu)', '一匹 (ippiki)'], ['2', '二人 (futari)', '二つ (futatsu)', '二匹 (nihiki)'], ['3', '三人 (sannin)', '三つ (mittsu)', '三匹 (sanbiki)'], ['5', '五人 (gonin)', '五つ (itsutsu)', '五匹 (gohiki)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «o livro do mestre»?'), options: [T('本の先生 (hon no sensei)'), T('先生本の (sensei hon no)'), T('先生の本 (sensei no hon)')], answer: 2, explanation: T('O dono vem primeiro, depois {の} (no), depois a coisa.') },
  exercises: [
    { kind: 'fill', prompt: T('«Filho de Deus»: {神} (kami) ___ {子} (ko). Uma letra de hiragana.'), answer: 'の', hint: T('É a partícula que liga dois nomes.'), explanation: T('{の} (no) liga o dono, {神} (kami), à palavra seguinte, {子} (ko).') },
    { kind: 'choose', prompt: T('Como se diz «duas pessoas»?'), options: [T('二つ (futatsu)'), T('二匹 (nihiki)'), T('二人 (futari)')], answer: 2, explanation: T('{二つ} (futatsu) conta coisas e {二匹} (nihiki) conta animais pequenos.') },
    { kind: 'match', prompt: T('Ligue a contagem ao que se conta.'), pairs: [{ a: '三人 (sannin)', b: T('três pessoas') }, { a: '三つ (mittsu)', b: T('três coisas') }, { a: '三匹 (sanbiki)', b: T('três animais pequenos') }], answer: [0, 1, 2], explanation: T('O contador diz que tipo de coisa se conta.') },
  ],
};
