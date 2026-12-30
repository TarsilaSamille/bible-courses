import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Contar o que alguém disse'),
  subtitle: T('berkata bahwa, bertanya apakah, menyuruh'),
  section: T('A frase'),
  bibleRef: ['ROM.8.28', 'GEN.1.4', 'JHN.19.30'],
  body: C(`{bahwa} é o «que» de «dizer que, saber que»: {dia berkata bahwa dia lapar} «ele disse que está com fome». Não troque com {yang}, que descreve um nome.

## O tempo não muda

Em português, «estou» vira «estava» quando se conta depois. Em indonésio nada muda: a frase citada fica como foi dita. Só os pronomes se ajustam.

## Perguntas

A pergunta de sim ou não entra com {apakah}: {dia bertanya apakah saya percaya} «perguntou se eu creio». As outras usam a própria palavra de pergunta: {siapa} «quem», {apa} «o quê», {di mana} «onde», {kapan} «quando», {mengapa} «por quê», {bagaimana} «como».

## Ordens

{menyuruh} «mandar» leva a pessoa e o verbo: {dia menyuruh saya pergi} «ele me mandou ir».`),
  vocab: [
    V('bahwa', 'bahwa', 'que (dizer que)'),
    V('lapar', 'lapar', 'com fome'),
    V('bertanya', 'tanya', 'perguntar'),
    V('menjawab', 'jawab', 'responder'),
    V('menyuruh', 'suruh', 'mandar'),
    V('siapa', 'siapa', 'quem'),
    V('apa', 'apa', 'o quê'),
    V('mengapa', 'mengapa', 'por quê'),
    V('kapan', 'kapan', 'quando?'),
    V('bagaimana', 'bagaimana', 'como'),
  ],
  rules: [
    { n: '1', text: T('{bahwa} depois de dizer, saber, ver, crer.') },
    { n: '2', text: T('Pergunta indireta de sim ou não: {apakah}.') },
    { n: '3', text: T('O verbo citado não muda de tempo.') },
  ],
  notes: [
    { label: T('Kata Yesus'), text: T('Nos Evangelhos a fala direta vem com {kata Yesus} «disse Jesus» ou {jawab Yesus} «respondeu Jesus», só com a raiz.') },
  ],
  examples: [
    { text: 'Kita tahu sekarang, bahwa Allah turut bekerja dalam segala sesuatu', gloss: T('Sabemos agora que Deus age em todas as coisas.') },
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('Deus viu que a luz era boa.') },
    { text: 'Dia bertanya siapa Yesus.', gloss: T('Ele perguntou quem é Jesus.') },
  ],
  tables: [
    { caption: T('Do direto ao indireto'), head: [T('Tipo'), T('Ligação'), T('Exemplo')], rows: [[T('afirmação'), 'bahwa', 'dia berkata bahwa…'], [T('sim ou não'), 'apakah', 'dia bertanya apakah…'], [T('outra pergunta'), 'siapa, apa, mengapa', 'dia bertanya mengapa…'], [T('ordem'), 'menyuruh', 'dia menyuruh saya…']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu sei que ele vem» é:'), options: [T('Saya tahu bahwa dia datang'), T('Saya tahu yang dia datang'), T('Saya tahu apakah dia datang')], answer: 0, explanation: T('Depois de «saber», o «que» é {bahwa}. Com {apakah} seria «sei se ele vem».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dia bertanya ___ saya lapar» («perguntou se estou com fome»).'), answer: 'apakah', hint: T('Pergunta de sim ou não.'), explanation: T('{apakah} abre tanto a pergunta direta quanto a indireta.') },
    { kind: 'choose', prompt: T('«Kata Yesus» quer dizer:'), options: [T('disse Jesus'), T('a Palavra é Jesus'), T('Jesus perguntou')], answer: 0, explanation: T('Diante de uma fala, {kata} é «disse».') },
    { kind: 'match', prompt: T('Ligue a pergunta ao sentido.'), pairs: [{ a: 'siapa', b: T('quem') }, { a: 'mengapa', b: T('por quê') }, { a: 'kapan', b: T('quando') }, { a: 'bagaimana', b: T('como') }], answer: [0, 1, 2, 3], explanation: T('{kapan} pergunta; {ketika} liga frases.') },
  ],
};
