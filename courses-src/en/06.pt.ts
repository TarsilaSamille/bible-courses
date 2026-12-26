import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Modais e voz passiva'),
  subtitle: T('must, may, can; it was made'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.30', 'JHN.3.7', 'EXO.20.13'],
  body: C(`Modais são verbos auxiliares curtos que dizem se algo é possível, permitido ou necessário.

## Os mais usados

{can} «poder, saber fazer», {may} «poder» de permissão ou possibilidade, {must} «ter de», {should} «deveria», {will} para o futuro.

## Como funcionam

Eles não ganham {-s}, e o verbo seguinte fica na forma base, sem {to}: {he must increase} «é necessário que ele cresça». Negam com {not}, sem {do}: {we cannot see} «não podemos ver». Na pergunta, vêm antes do sujeito: {Can you hear?} «Você consegue ouvir?».

{must not} proíbe: {you must not go} «você não pode ir». Já {do not have to} diz que não é preciso: {you do not have to go} «você não precisa ir».

## A voz passiva

Na passiva, o sujeito recebe a ação. Forma-se com {be} + particípio, a forma do verbo que equivale a «feito, escrito». Nos regulares ele é igual ao passado: {called}. Nos irregulares, aprende-se: {make}, {made}; {write}, {written}; {give}, {given}.

{God made the world} «Deus fez o mundo» vira {the world was made by God} «o mundo foi feito por Deus».

## Juntos

Modal + {be} + particípio: {it must be done} «isso tem de ser feito».`),
  vocab: [
    V('can', 'can', 'poder, conseguir'),
    V('may', 'may', 'poder (permissão, possibilidade)'),
    V('must', 'must', 'ter de, dever'),
    V('should', 'should', 'deveria'),
    V('written', 'write', 'escrito'),
    V('given', 'give', 'dado'),
    V('born', 'born', 'nascido'),
    V('kill', 'kill', 'matar'),
    V('increase', 'increase', 'crescer, aumentar'),
    V('decrease', 'decrease', 'diminuir'),
  ],
  rules: [
    { n: '1', text: T('Modal + forma base, sem {to} e sem {-s}.') },
    { n: '2', text: T('Passiva: {be} + particípio; {by} mostra quem age.') },
    { n: '3', text: T('{must not} proíbe; {do not have to} dispensa.') },
  ],
  notes: [
    { label: T('shall e shalt'), text: T('Na KJV, {shall} é muito comum: {thou shalt not kill} «não matarás» é uma ordem. No inglês de hoje, a ordem seria {do not kill} ou {you must not kill}. {shall} vive em convites: {Shall we pray?} «Vamos orar?».') },
  ],
  examples: [
    { text: 'He must increase, but I must decrease', gloss: T('É necessário que ele cresça e que eu diminua.') },
    { text: 'Ye must be born again', gloss: T('É necessário que nasçais de novo.') },
    { text: 'Thou shalt not kill', gloss: T('Não matarás.') },
    { text: 'The letter was written by Paul.', gloss: T('A carta foi escrita por Paulo.') },
  ],
  tables: [
    { caption: T('Da ativa à passiva'), head: [T('Tempo'), T('Ativa'), T('Passiva')], rows: [[T('presente'), 'they call him', 'he is called'], [T('passado'), 'they called him', 'he was called'], [T('com modal'), 'they must call him', 'he must be called']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('She can hear.'), T('She cans hear.'), T('She can to hear.')], answer: 0, explanation: T('O modal não ganha {-s}, e o verbo seguinte vem sem {to}.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para a passiva: «God gave the law»: «The law was ___ by God».'), answer: 'given', hint: T('Use o particípio do mesmo verbo.'), explanation: T('A passiva é {be} + particípio, e o particípio de {give} é {given} (e não {gave}).') },
    { kind: 'choose', prompt: T('{You do not have to go} quer dizer:'), options: [T('você não precisa ir'), T('você está proibido de ir'), T('você não foi')], answer: 0, explanation: T('{do not have to} tira a obrigação; quem proíbe é {must not}.') },
    { kind: 'match', prompt: T('Ligue o modal à ideia.'), pairs: [{ a: 'can', b: T('capacidade') }, { a: 'must', b: T('obrigação') }, { a: 'should', b: T('conselho') }, { a: 'will', b: T('futuro') }], answer: [0, 1, 2, 3], explanation: T('Cada modal acrescenta uma ideia ao verbo que vem depois.') },
  ],
};
