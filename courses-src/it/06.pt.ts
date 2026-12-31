import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('Nel principio era la Parola'),
  section: T('O passado e a leitura'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Cinco versículos com verbos que você já viu ou quase.

## Versículo 1

{Nel principio} «no princípio»: {nel} é {in} + {il}. {era} «era» é o passado de duração de {essere}: não conta um fato, descreve o que já existia. {la Parola} é feminino e, nestes versículos, tudo o que se refere a ela também é.

## Versículo 3

{Ogni cosa è stata fatta per mezzo di lei}: {ogni cosa} «cada coisa» é feminino singular, e por isso {stata fatta}. {per mezzo di lei} «por meio dela» retoma {la Parola}. {lei} é «ela», embora muitas Bíblias em português digam «ele», de «o Verbo».

## Versículo 5

{splende} «brilha» está no presente: a luz continua brilhando. {l’hanno sopraffatta} «a venceram»: o {l’} é {la}, a luz, e o particípio concorda com ela em {-a}.`),
  vocab: [
    V('principio', 'principio', 'princípio'),
    V('ogni', 'ogni', 'cada, todo'),
    V('cosa', 'cosa', 'coisa'),
    V('mezzo', 'mezzo', 'meio'),
    V('senza', 'senza', 'sem'),
    V('neppure', 'neppure', 'nem mesmo'),
    V('splendere', 'splendere', 'brilhar'),
    V('tenebre', 'tenebra', 'trevas'),
    V('uomini', 'uomo', 'homens'),
  ],
  rules: [
    { n: '1', text: T('{nel} = {in} + {il}; {nelle} = {in} + {le}.') },
    { n: '2', text: T('{era} descreve um estado que durava.') },
    { n: '3', text: T('O pronome segue o gênero da palavra: {la Parola}, {lei}.') },
  ],
  notes: [
    { label: T('Ogni'), text: T('{ogni} vem com o nome no singular: {ogni cosa}, {ogni giorno}, {ogni uomo}.') },
  ],
  examples: [
    { text: 'Nel principio era la Parola', gloss: T('No princípio era a Palavra.') },
    { text: 'In lei era la vita, e la vita era la luce degli uomini.', gloss: T('Nela estava a vida, e a vida era a luz dos homens.') },
    { text: 'e le tenebre non l’hanno sopraffatta', gloss: T('E as trevas não a venceram.') },
  ],
  tables: [
    { caption: T('Quem é feminino no texto'), head: [T('Palavra'), T('O que mostra')], rows: [['la Parola', 'in lei, per mezzo di lei'], ['ogni cosa', 'è stata fatta'], ['la luce', 'l’hanno sopraffatta']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {fatta} e não {fatto} em {ogni cosa è stata fatta}?'), options: [T('concorda com {cosa}, feminino'), T('concorda com {Dio}'), T('está no plural')], answer: 0, explanation: T('Com {essere}, o particípio segue o sujeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «La luce splende ___ tenebre».'), answer: 'nelle', hint: T('in + le'), explanation: T('{tenebre} é feminino plural, então {in} + {le} = {nelle}.') },
    { kind: 'choose', prompt: T('{era} em João 1:1 indica:'), options: [T('algo que já existia'), T('algo que aconteceu uma vez'), T('algo que vai existir')], answer: 0, explanation: T('É o imperfeito, o tempo do que durava.') },
    { kind: 'match', prompt: T('Ligue o italiano ao sentido.'), pairs: [{ a: 'senza', b: T('sem') }, { a: 'neppure', b: T('nem mesmo') }, { a: 'per mezzo di', b: T('por meio de') }, { a: 'ogni', b: T('cada') }], answer: [0, 1, 2, 3], explanation: T('Com essas quatro, o versículo 3 inteiro se abre.') },
  ],
};
