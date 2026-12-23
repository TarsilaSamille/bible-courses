import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('A pergunta dentro da frase'),
  subtitle: T('nescio quid faciat; interrogavit quid hæc essent'),
  section: T('Pronomes e frases ligadas'),
  bibleRef: ['JHN.15.15', 'LUK.15.26', 'JHN.12.35', 'JHN.14.5'],
  body: C(`«Quem é ele?» é uma pergunta direta. «Não sei quem ele é» guarda a mesma pergunta dentro de outra frase: é a pergunta indireta.

## O modo

No latim clássico, o verbo da pergunta indireta vai para o subjuntivo: {Quis est?} «quem é?», mas {nescio quis sit} «não sei quem é». Em português o verbo continua no indicativo.

## As palavras que perguntam

{quis} «quem», {quid} «o que», {ubi} «onde», {quo} «para onde», {unde} «de onde», {quando} «quando», {quomodo} «como», {quare} «por que». {num} e {an} podem ser «se»: {nescio an veniat} «não sei se vem».

## A escolha do tempo

Depende do verbo principal. Com presente ou futuro: {scio quid faciat} «sei o que faz», {scio quid fecerit} «sei o que fez». Com passado: {sciebam quid faceret} «sabia o que fazia», {sciebam quid fecisset} «sabia o que tinha feito».

## A regra em uma linha

Mesmo tempo: presente ou imperfeito. Antes: perfeito ou mais-que-perfeito.`),
  vocab: [
    V('nescio', 'nescio', 'não saber (inf. nescire)'),
    V('interrogo', 'interrogo', 'perguntar (inf. interrogare)'),
    V('quid', 'quis', 'o que'),
    V('quando', 'quando', 'quando'),
    V('quomodo', 'quomodo', 'como'),
    V('an', 'an', 'se, ou'),
    V('qualis', 'qualis', 'de que tipo, qual'),
    V('ambulo', 'ambulo', 'andar (inf. ambulare)'),
    V('amicus', 'amicus', 'amigo (m.)'),
  ],
  rules: [
    { n: '1', text: T('Pergunta indireta clássica: verbo no subjuntivo.') },
    { n: '2', text: T('Principal no presente: {faciat}, {fecerit}.') },
    { n: '3', text: T('Principal no passado: {faceret}, {fecisset}.') },
  ],
  notes: [
    { label: T('A Vulgata alterna'), text: T('Em João 12:35 está {nescit quo vadat}, com subjuntivo. Em João 14:5 está {nescimus quo vadis}, com indicativo. Os dois usos aparecem na Bíblia latina, com o mesmo sentido.') },
  ],
  examples: [
    { text: 'servus nescit quid faciat dominus ejus', gloss: T('O servo não sabe o que faz o seu senhor.') },
    { text: 'et interrogavit quid hæc essent', gloss: T('E perguntou o que era aquilo.') },
    { text: 'et qui ambulat in tenebris, nescit quo vadat', gloss: T('E quem anda nas trevas não sabe para onde vai.') },
    { text: 'Domine, nescimus quo vadis', gloss: T('Senhor, não sabemos para onde vais.') },
  ],
  tables: [
    { caption: T('A sequência dos tempos'), head: [T('Verbo principal'), T('Mesmo tempo'), T('Antes')], rows: [[T('scio (presente)'), 'quid faciat', 'quid fecerit'], [T('sciam (futuro)'), 'quid faciat', 'quid fecerit'], [T('sciebam (imperfeito)'), 'quid faceret', 'quid fecisset'], [T('interrogavi (perfeito)'), 'quid faceret', 'quid fecisset']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete no modo clássico: {Interrogavit quid Petrus …} («perguntou o que Pedro fazia»).'), options: [T('faciat'), T('fecerit'), T('faceret')], answer: 2, explanation: T('O verbo principal está no passado e as ações são simultâneas, o que pede o imperfeito do subjuntivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete no modo clássico: «Nescio quis ___» («não sei quem é»; use {sum}).'), answer: 'sit', hint: T('Subjuntivo presente, terceira pessoa.'), explanation: T('{nescio} é presente e a pergunta fala do mesmo momento: subjuntivo presente.') },
    { kind: 'choose', prompt: T('{Scio quid feceris} é:'), options: [T('sei o que fazes'), T('sabia o que fazias'), T('sei o que fizeste')], answer: 2, explanation: T('{feceris} é perfeito do subjuntivo: a ação veio antes de {scio}.') },
    { kind: 'match', prompt: T('Ligue a palavra que pergunta ao sentido.'), pairs: [{ a: 'quis', b: T('quem') }, { a: 'quando', b: T('quando') }, { a: 'quomodo', b: T('como') }, { a: 'quare', b: T('por que') }], answer: [0, 1, 2, 3], explanation: T('As mesmas palavras servem à pergunta direta e à indireta.') },
  ],
};
