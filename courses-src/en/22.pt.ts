import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Preposições de tempo e lugar'),
  subtitle: T('in the morning, on the first day, at night'),
  section: T('As preposições'),
  bibleRef: ['JHN.1.1', 'LUK.24.1', 'MAT.2.1', 'MRK.1.33'],
  body: C(`{in}, {on} e {at} dividem o que o português diz sobretudo com «em».

## Tempo

{in} vai com períodos: {in May} «em maio», {in the morning} «de manhã», {in the days of Herod} «nos dias de Herodes». {on} vai com dias: {on Sunday}, {on the first day}. {at} vai com um ponto exato: {at six} «às seis», {at noon} «ao meio-dia». Repare em {at night}.

## Lugar

{in} é «dentro de»: {in the house}, {in Jerusalem}. {on} é «sobre uma superfície»: {on the table}. {at} é um ponto: {at the door} «à porta».

## Movimento

{to} indica destino: {he went to Rome}. {into} mostra a entrada: {he went into the house}. {from} indica origem. {to} não vai com quem está parado: {he is in Rome}.

{arrive} não usa {to}: {arrive in Rome} «chegar a Roma», {arrive at the door}.

## Duração e limite

{for three days} «por três dias», {since Monday} «desde segunda», {until Friday} «até sexta-feira» e {by Friday} «até sexta-feira, o mais tardar». {until} diz que a ação dura até lá; {by} dá o prazo.`),
  vocab: [
    V('in', 'in', 'em, dentro de'),
    V('on', 'on', 'em, sobre'),
    V('at', 'at', 'em, a (ponto)'),
    V('into', 'into', 'para dentro de'),
    V('from', 'from', 'de, desde'),
    V('until', 'until', 'até'),
    V('arrive', 'arrive', 'chegar'),
    V('noon', 'noon', 'meio-dia'),
    V('week', 'week', 'semana'),
    V('wise', 'wise', 'sábio'),
  ],
  rules: [
    { n: '1', text: T('Tempo: {in} + período, {on} + dia, {at} + hora.') },
    { n: '2', text: T('Lugar: {in} dentro, {on} sobre, {at} num ponto.') },
    { n: '3', text: T('Destino: {to}; entrada: {into}; {arrive} com {in} ou {at}.') },
  ],
  notes: [
    { label: T('in the beginning'), text: T('Em João 1:1, {in the beginning} é «no princípio», como período de tempo, e leva {the}. {at the beginning of the letter} é o ponto onde a carta começa.') },
  ],
  examples: [
    { text: 'Now upon the first day of the week, very early in the morning', gloss: T('No primeiro dia da semana, bem cedo, de manhã.') },
    { text: 'Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king', gloss: T('Quando Jesus nasceu em Belém da Judeia, nos dias do rei Herodes.') },
    { text: 'And all the city was gathered together at the door', gloss: T('E toda a cidade estava reunida à porta.') },
    { text: 'She arrived in Rome on Monday at noon.', gloss: T('Ela chegou a Roma na segunda, ao meio-dia.') },
  ],
  tables: [
    { caption: T('in, on, at'), head: [T('Ideia'), T('Tempo'), T('Lugar')], rows: [['in', 'in May, in the morning', 'in the house, in Rome'], ['on', 'on Sunday, on the first day', 'on the table'], ['at', 'at six, at noon, at night', 'at the door']] },
  ],
  exercise: { kind: 'choose', prompt: T('«No domingo às seis» é:'), options: [T('in Sunday at six'), T('on Sunday at six'), T('at Sunday on six')], answer: 1, explanation: T('Dia pede {on}; hora pede {at}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «The book is ___ the table» («O livro está sobre a mesa»).'), answer: 'on', hint: T('Contato com uma superfície, em duas letras.'), explanation: T('{on} indica apoio sobre uma superfície.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('They arrived to Rome.'), T('They arrived in Rome.'), T('They arrived into the Rome.')], answer: 1, explanation: T('{arrive} vai com {in} para cidades e países, não com {to}.') },
    { kind: 'match', prompt: T('Ligue a frase à ideia.'), pairs: [{ a: 'for two days', b: T('duração') }, { a: 'since Monday', b: T('ponto de partida') }, { a: 'into the house', b: T('entrada') }, { a: 'from Rome', b: T('origem') }], answer: [0, 1, 2, 3], explanation: T('Cada preposição responde a uma pergunta: quanto tempo, desde quando, para dentro de onde, de onde.') },
  ],
};
