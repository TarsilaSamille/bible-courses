import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('A pontuação'),
  subtitle: T('Pai, pequei. Disse: Cala-te.'),
  section: T('O período'),
  bibleRef: ['LUK.15.21', 'JHN.14.6', 'MRK.4.39'],
  body: C(`A pontuação mostra como a frase está montada. A vírgula não marca simplesmente a pausa da respiração: ela separa termos.

## Onde não entra a vírgula

Não se separa o sujeito do verbo, nem o verbo do seu objeto. {Os discípulos seguiram Jesus} vai sem vírgula.

## Onde entra

Ela isola o vocativo, {Pai, pequei}; isola o aposto, {Davi, o rei, cantou}; separa itens de uma lista, {fé, esperança e amor}; marca o adjunto adverbial longo posto no começo, {naquele dia de festa, ele voltou}; e vem antes de {mas}.

## Os outros sinais

O ponto e vírgula separa partes maiores: {Eu sou a porta; quem entra vive}. Os dois-pontos anunciam uma fala, uma lista ou uma explicação. As aspas ou o travessão marcam a fala. Na Almeida, a fala vem só depois de dois-pontos, com maiúscula: {Disse-lhe Jesus: Vem}.`),
  vocab: [
    V('pontuação', 'pontuação', 'uso dos sinais na escrita'),
    V('ponto', 'ponto', 'sinal que fecha o período'),
    V('aspas', 'aspas', 'sinais que marcam citação ou fala'),
    V('travessão', 'travessão', 'traço que marca a fala'),
    V('pausa', 'pausa', 'parada breve'),
    V('céu', 'céu', 'morada de Deus; firmamento'),
    V('cala-te', 'calar', 'fica em silêncio'),
    V('aquieta-te', 'aquietar', 'fica quieto'),
  ],
  rules: [
    { n: '1', text: T('Não ponha vírgula entre sujeito e verbo nem entre verbo e objeto.') },
    { n: '2', text: T('Vocativo e aposto explicativo ficam isolados por vírgulas.') },
    { n: '3', text: T('Os dois-pontos anunciam o que vem: fala, lista ou explicação.') },
  ],
  notes: [
    { label: T('A vírgula muda o sentido'), text: T('Em {Pedro, chama João}, falo com Pedro e dou uma ordem: {Pedro} é vocativo. Em {Pedro chama João}, falo de Pedro: ele é o sujeito.') },
  ],
  examples: [
    { text: 'Pai, pequei contra o céu e perante ti', gloss: T('A vírgula isola o vocativo «Pai».') },
    { text: 'Eu sou o caminho, e a verdade, e a vida', gloss: T('A vírgula antes de cada «e» acompanha a repetição e dá peso a cada nome.') },
    { text: 'disse ao mar: Cala-te, aquieta-te', gloss: T('Os dois-pontos anunciam a fala; a vírgula separa duas ordens.') },
  ],
  tables: [
    { caption: T('Usos da vírgula'), head: [T('Uso'), T('Exemplo')], rows: [[T('vocativo'), 'Maria, não temas.'], [T('aposto'), 'João, o profeta, veio.'], [T('lista'), 'Viu a luz, o céu e a terra.'], [T('adjunto antecipado'), 'No fim da longa noite, veio a luz.'], [T('oposição'), 'Chamou, mas ninguém ouviu.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Alguém fala com Maria e lhe pede que não tema. Qual é a pontuação certa?'), options: [T('Maria não temas.'), T('Maria, não temas.'), T('Maria não, temas.')], answer: 1, explanation: T('{Maria} é vocativo e fica isolado por vírgula.') },
  exercises: [
    { kind: 'fill', prompt: T('O sinal que isola {Pai} em {Pai, pequei} se chama, em português, ___.'), answer: 'vírgula', hint: T('Palavra feminina e proparoxítona, com acento.'), explanation: T('É o sinal que separa o vocativo do resto da frase.') },
    { kind: 'choose', prompt: T('Em qual frase a vírgula está errada?'), options: [T('Pedro, o pescador, seguiu Jesus.'), T('Os discípulos, seguiram Jesus.'), T('Ele chamou, mas ninguém veio.')], answer: 1, explanation: T('Ela separa o sujeito do verbo. Nas outras, isola um aposto e marca uma oposição.') },
    { kind: 'match', prompt: T('Por que há vírgula?'), pairs: [{ a: 'Pedro, vem!', b: T('vocativo') }, { a: 'Paulo, o apóstolo, escreveu.', b: T('aposto') }, { a: 'Trouxe pão, água e sal.', b: T('lista') }, { a: 'No fim daquele longo dia, ele voltou.', b: T('adjunto adverbial no começo') }], answer: [0, 1, 2, 3], explanation: T('Pergunte se o termo chama, explica, soma ou dá a circunstância.') },
  ],
};
