import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Leitura: o Pai-Nosso e o Salmo 23'),
  subtitle: T('Padre nostro che sei nei cieli'),
  section: T('Os tempos do verbo'),
  bibleRef: ['MAT.6.9-13', 'PSA.23.1-4'],
  body: C(`Dois textos que muita gente sabe de cor. Leia em voz alta.

## Três pedidos com congiuntivo

{sia santificato}, {venga il tuo regno}, {sia fatta la tua volontà}: «seja», «venha», «seja feita». É o {congiuntivo} usado sozinho, para pedir. {fatta} concorda com {volontà}, feminino.

## Três pedidos diretos

{dacci} é {da’} «dá» + {ci} «nos»: o som dobra na escrita. {rimettici} é {rimetti} + {ci} «perdoa-nos». {liberaci} é {libera} + {ci} «livra-nos». Na ordem afirmativa, o pronome vai no fim e se cola.

## O Salmo

{nulla mi manca} «nada me falta»: {manca} concorda com {nulla}, e {mi} é «a mim». {mi guida} «me guia», {mi conduce} «me conduz». Depois de {con}, o pronome é outro: {con me} «comigo». Depois de preposição usam-se {me}, {te}, {lui}, {lei}, {noi}, {voi}, {loro}.`),
  vocab: [
    V('padre', 'padre', 'pai'),
    V('cielo', 'cielo', 'céu'),
    V('regno', 'regno', 'reino'),
    V('volontà', 'volontà', 'vontade'),
    V('nome', 'nome', 'nome'),
    V('rimettere', 'rimettere', 'perdoar (dívidas)'),
    V('debito', 'debito', 'dívida'),
    V('liberare', 'liberare', 'livrar'),
    V('pastore', 'pastore', 'pastor'),
    V('mancare', 'mancare', 'faltar'),
  ],
  rules: [
    { n: '1', text: T('{Congiuntivo} sozinho = desejo: {venga}, {sia}.') },
    { n: '2', text: T('Na ordem afirmativa com «tu», o pronome se cola no fim: {liberaci}.') },
    { n: '3', text: T('Depois de preposição: {me}, {te}, {lui}, {lei}.') },
  ],
  notes: [
    { label: T('Padre nostro'), text: T('O possessivo costuma vir antes: {il nostro padre}. Aqui vem depois, sem artigo, porque se chama alguém.') },
  ],
  examples: [
    { text: 'venga il tuo regno', gloss: T('Venha o teu reino.') },
    { text: 'Dacci oggi il nostro pane quotidiano', gloss: T('Dá-nos hoje o nosso pão de cada dia.') },
    { text: 'Il Signore è il mio pastore: nulla mi manca.', gloss: T('O Senhor é o meu pastor: nada me falta.') },
  ],
  tables: [
    { caption: T('Ordem mais pronome'), head: [T('Junta'), T('Partes'), T('Sentido')], rows: [['dacci', 'da’ + ci', T('dá-nos')], ['liberaci', 'libera + ci', T('livra-nos')], ['rimettici', 'rimetti + ci', T('perdoa-nos')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{venga il tuo regno} exprime:'), options: [T('um fato presente'), T('um passado'), T('um desejo')], answer: 2, explanation: T('{venga} é {congiuntivo}; o fato presente seria {viene}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «tu sei con ___» («tu estás comigo»).'), answer: 'me', hint: T('Pronome depois de preposição.'), explanation: T('Antes do verbo é {mi}; depois de preposição é {me}.') },
    { kind: 'choose', prompt: T('O que é {ci} em {liberaci}?'), options: [T('«me»'), T('«lhe»'), T('«nos»')], answer: 2, explanation: T('Ele se cola no fim porque o verbo é uma ordem.') },
    { kind: 'match', prompt: T('Ligue o italiano ao sentido.'), pairs: [{ a: 'regno', b: T('reino') }, { a: 'volontà', b: T('vontade') }, { a: 'cieli', b: T('céus') }, { a: 'debiti', b: T('dívidas') }], answer: [0, 1, 2, 3], explanation: T('{volontà} não muda no plural, como todo nome com acento no fim.') },
  ],
};
