import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Leitura: 1 Coríntios 13'),
  subtitle: T('Kasih itu sabar'),
  section: T('Leituras'),
  bibleRef: ['1CO.13.4-7', '1CO.13.13'],
  body: C(`O capítulo do amor treina a frase sem verbo «ser» e a negação.

## Kasih itu sabar

{kasih} é «amor», o amor que se dá. {itu} o apresenta como assunto: «o amor é paciente». Entre {kasih itu} e {sabar} não entra nada.

## A lista do que ele não é

O versículo 4 segue com {tidak}, porque depois vêm verbos e adjetivos: {tidak cemburu} «não tem ciúme», {tidak sombong} «não é orgulhoso». {memegahkan diri} é «gabar-se»; {diri} é «si mesmo».

## Os três que ficam

O versículo 13 conta: {iman, pengharapan dan kasih}. {iman} é «fé». {pengharapan} é «esperança», de {harap} «esperar» com {peN-…-an}. E a comparação final usa {paling besar} «o maior», com {ialah} «é», primo de {adalah}.

## kasih e cinta

{cinta} é amor em geral, inclusive o romântico. {kasih} é o mais usado na Bíblia para o amor de Deus e ao próximo.`),
  vocab: [
    V('kasih', 'kasih', 'amor (que se dá)'),
    V('sabar', 'sabar', 'paciente'),
    V('cemburu', 'cemburu', 'ciumento, com ciúme'),
    V('sombong', 'sombong', 'orgulhoso'),
    V('diri', 'diri', 'si mesmo'),
    V('iman', 'iman', 'fé'),
    V('pengharapan', 'harap', 'esperança'),
    V('ialah', 'ialah', 'é'),
    V('yaitu', 'yaitu', 'isto é, a saber'),
  ],
  rules: [
    { n: '1', text: T('Nome + {itu} + adjetivo: frase completa, sem «é».') },
    { n: '2', text: T('Adjetivo se nega com {tidak}.') },
    { n: '3', text: T('{ialah} liga dois nomes, como {adalah}.') },
  ],
  notes: [
    { label: T('Diri'), text: T('{diri} faz o reflexivo: {diri sendiri} «si mesmo», {dirimu} «ti mesmo», como em «ama o próximo como a ti mesmo».') },
  ],
  examples: [
    { text: 'Kasih itu sabar; kasih itu murah hati', gloss: T('O amor é paciente, o amor é bondoso.') },
    { text: 'yaitu iman, pengharapan dan kasih', gloss: T('A fé, a esperança e o amor') },
    { text: 'Allah adalah kasih.', gloss: T('Deus é amor.') },
  ],
  tables: [
    { caption: T('O amor é, o amor não é'), head: [T('É'), T('Não é')], rows: [[T('sabar (paciente)'), T('tidak cemburu (sem ciúme)')], [T('murah hati (bondoso)'), T('tidak sombong (sem orgulho)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«O amor é paciente»: qual está certa?'), options: [T('Kasih adalah sabar'), T('Kasih bukan sabar'), T('Kasih itu sabar')], answer: 2, explanation: T('Diante de adjetivo não se usa {adalah}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Kasih itu ___ sombong» («o amor não é orgulhoso»).'), answer: 'tidak', hint: T('{sombong} é adjetivo.'), explanation: T('Adjetivos e verbos se negam com {tidak}.') },
    { kind: 'choose', prompt: T('{pengharapan} vem de:'), options: [T('harapan'), T('hara'), T('harap')], answer: 2, explanation: T('O molde é {peN-…-an}, e a raiz fica no meio.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'iman', b: T('fé') }, { a: 'pengharapan', b: T('esperança') }, { a: 'kasih', b: T('amor') }, { a: 'sabar', b: T('paciente') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras são as que permanecem, no versículo 13.') },
  ],
};
