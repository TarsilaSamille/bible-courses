import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Os verbos dar e poder'),
  subtitle: T('dou, dá, dê, dei; posso, pôde, puder'),
  section: T('O verbo: forma e tempo'),
  bibleRef: ['JHN.10.11', 'JHN.15.5', 'MRK.6.37', 'PHP.4.13'],
  body: C(`Dois verbos curtos, irregulares e cheios de usos.

## dar

Presente: {dou}, {dás}, {dá}, {damos}, {dais}, {dão}. Perfeito: {dei}, {deste}, {deu}, {demos}, {destes}, {deram}. Subjuntivo: {dê}, {deem}. Ordem a {vós}: {dai}.

## O acento distingue

{dá} é verbo, {da} é {de} + {a}. {dê} é verbo, {de} é preposição.

## O que se dá

Quem recebe vem com {a} ou {lhe}: {deu pão aos pobres}, {deu-lhes pão}. Há expressões fixas: {dar fruto} «produzir», {dar graças} «agradecer», {dar à luz} «ter um filho».

## poder

{posso}, {podes}, {pode}, {podemos}, {podeis}, {podem}. Depois vem o infinitivo, sem preposição: {ninguém pode servir a dois senhores}. Diz capacidade ou permissão.

## pode e pôde

{pode} é presente. {pôde}, com som fechado, é passado: «conseguiu». O acento é obrigatório.

## poder e puder

{poder} é o infinitivo. {puder} é futuro do subjuntivo, tirado de {puderam}: {quando eu puder}. Como nome, {o poder} é a força.`),
  vocab: [
    V('dar', 'dar', 'entregar, oferecer'),
    V('poder', 'poder', 'ser capaz; ter permissão'),
    V('pôde', 'poder', 'conseguiu'),
    V('puder', 'poder', 'for capaz (futuro)'),
    V('fruto', 'fruto', 'o que a planta produz; resultado'),
    V('comer', 'comer', 'tomar alimento'),
    V('servir', 'servir', 'trabalhar para alguém'),
    V('senhor', 'senhor', 'dono; quem manda'),
    V('pobre', 'pobre', 'quem tem pouco'),
    V('ouvidos', 'ouvido', 'órgãos que ouvem; atenção'),
  ],
  rules: [
    { n: '1', text: T('{dar} algo {a} alguém: {deu-lhe pão}.') },
    { n: '2', text: T('{poder} + infinitivo, sem preposição.') },
    { n: '3', text: T('{pode} hoje, {pôde} ontem.') },
  ],
  notes: [
    { label: T('Dar ouvidos'), text: T('{dar ouvidos a} é «prestar atenção, crer no que se ouve»: {não deis ouvidos à mentira}. {deis} é «vós» no subjuntivo, usado na proibição.') },
  ],
  examples: [
    { text: 'o bom Pastor dá a sua vida pelas ovelhas', gloss: T('O bom pastor entrega a vida por seu rebanho.') },
    { text: 'sem mim nada podereis fazer', gloss: T('Longe de mim, vocês não conseguirão fazer coisa alguma.') },
    { text: 'Dai-lhes vós de comer.', gloss: T('Vocês mesmos, deem comida a eles.') },
    { text: 'Posso todas as coisas naquele que me fortalece.', gloss: T('Sou capaz de tudo por meio de quem me dá força.') },
  ],
  tables: [
    { caption: T('dar e poder com «ele»'), head: [T('Tempo'), 'dar', 'poder'], rows: [[T('presente'), 'dá', 'pode'], [T('perfeito'), 'deu', 'pôde'], [T('imperfeito'), 'dava', 'podia'], [T('futuro'), 'dará', 'poderá'], [T('presente do subjuntivo'), 'dê', 'possa'], [T('futuro do subjuntivo'), 'der', 'puder'], [T('imperfeito do subjuntivo'), 'desse', 'pudesse']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase fala do passado?'), options: [T('Ele pode ver o rei.'), T('Ele pôde ver o rei.'), T('Ele poderá ver o rei.')], answer: 1, explanation: T('{pôde}, com acento circunflexo, é o perfeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Quando eu ___, irei» (poder).'), answer: 'puder', hint: T('Tempo futuro depois de {quando}.'), explanation: T('É o futuro do subjuntivo, tirado de {puderam}.') },
    { kind: 'choose', prompt: T('Em {Que Deus te dê paz}, {dê} é:'), options: [T('preposição'), T('verbo no subjuntivo'), T('verbo no passado')], answer: 1, explanation: T('O acento e o desejo com {que} mostram o verbo {dar}.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'dar à luz', b: T('ter um filho') }, { a: 'dar graças', b: T('agradecer') }, { a: 'dar fruto', b: T('produzir') }, { a: 'dar ouvidos', b: T('prestar atenção') }], answer: [0, 1, 2, 3], explanation: T('Com esses nomes, {dar} forma um sentido novo, que se aprende inteiro.') },
  ],
};
