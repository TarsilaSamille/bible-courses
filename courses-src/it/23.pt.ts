import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Onde fica o advérbio'),
  subtitle: T('parla lentamente; ho già mangiato'),
  section: T('O advérbio'),
  bibleRef: ['JHN.11.26', 'PHP.4.4'],
  body: C(`O lugar do advérbio depende do tipo.

## Modo: depois do verbo

{parla lentamente} «fala devagar», {legge bene}. Se há objeto, o advérbio pode vir antes dele: {legge bene la lettera}.

## Frequência e tempo curto

{sempre} «sempre», {spesso} «muitas vezes», {già} «já», {ancora} «ainda», {mai} «nunca» vêm logo depois do verbo simples: {prega sempre}. No tempo composto, entram no meio: {ho già letto}, {è sempre venuto}.

## Tempo exato

{oggi}, {ieri} «ontem», {domani} abrem ou fecham a frase: {domani arrivo}, {arrivo domani}.

## Quantidade

{molto} e {troppo} vêm depois do verbo e antes do adjetivo: {lavora molto}, {molto buono}.

## O sentido muda com o lugar

{solo} «só» e {anche} «também» ficam antes daquilo a que se referem: {anche Pietro prega} «Pedro também ora»; {Pietro prega anche} fica sem sentido completo.`),
  vocab: [
    V('già', 'già', 'já'),
    V('ancora', 'ancora', 'ainda'),
    V('spesso', 'spesso', 'muitas vezes'),
    V('ieri', 'ieri', 'ontem'),
    V('solo', 'solo', 'só'),
    V('anche', 'anche', 'também'),
    V('lavorare', 'lavorare', 'trabalhar'),
    V('rallegrarsi', 'rallegrare', 'alegrar-se'),
    V('poi', 'poi', 'depois, então'),
  ],
  rules: [
    { n: '1', text: T('Modo: depois do verbo.') },
    { n: '2', text: T('No tempo composto, {già}, {mai}, {sempre}, {ancora} ficam entre o auxiliar e o particípio.') },
    { n: '3', text: T('{anche} e {solo}: antes da palavra que destacam.') },
  ],
  notes: [
    { label: T('Ancora'), text: T('{ancora} é «ainda» e também «de novo, mais»: {ancora una volta} «mais uma vez».') },
  ],
  examples: [
    { text: 'Rallegratevi sempre nel Signore', gloss: T('Alegrai-vos sempre no Senhor.') },
    { text: 'abbiate fede anche in me', gloss: T('Tende fé também em mim.') },
    { text: 'Ho già letto il Vangelo di Marco.', gloss: T('Já li o Evangelho de Marcos.') },
  ],
  tables: [
    { caption: T('Lugar do advérbio'), head: [T('Tipo'), T('Verbo simples'), T('Tempo composto')], rows: [[T('modo'), 'parla bene', 'ha parlato bene'], [T('frequência'), 'prega sempre', 'ha sempre pregato'], [T('tempo exato'), 'arrivo domani', 'è arrivato ieri']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Já li» é:'), options: [T('Già letto ho'), T('Ho letto già io'), T('Ho già letto')], answer: 2, explanation: T('{già} entra entre o auxiliar e o particípio.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ha ___ pregato» («ele já orou»).'), answer: 'già', hint: T('Tem acento no fim.'), explanation: T('O advérbio de tempo curto fica no meio do tempo composto.') },
    { kind: 'choose', prompt: T('«Pedro também ora» (não só João) é:'), options: [T('Pietro anche prega sempre'), T('Prega Pietro anche'), T('Anche Pietro prega')], answer: 2, explanation: T('{anche} fica antes de quem é acrescentado.') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'ieri', b: T('ontem') }, { a: 'spesso', b: T('muitas vezes') }, { a: 'ancora', b: T('ainda') }, { a: 'già', b: T('já') }], answer: [0, 1, 2, 3], explanation: T('{ieri} marca o dia; os outros três ficam junto do verbo.') },
  ],
};
