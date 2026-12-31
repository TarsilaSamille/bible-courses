import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('A ordem das palavras'),
  subtitle: T('神爱世人。'),
  section: T('A frase'),
  bibleRef: ['JHN.3.16', 'JHN.14.4', 'JHN.3.2'],
  body: C(`Como as palavras não mudam de forma, a posição mostra quem faz o quê.

## Sujeito, verbo, objeto

A ordem básica é a mesma do português: {神爱世人} (Shén ài shìrén) «Deus ama as pessoas do mundo». {他爱我} (tā ài wǒ) é «ele me ama» e {我爱他} (wǒ ài tā) é «eu o amo». O pronome objeto fica normalmente depois do verbo, e não antes, como o nosso «me».

## Tempo e lugar antes do verbo

Quando e onde a ação acontece vêm antes do verbo: {我今天在家看书} (wǒ jīntiān zài jiā kàn shū) «hoje eu leio em casa». A palavra de tempo pode ficar antes ou depois do sujeito: {今天我…} (jīntiān wǒ …) ou {我今天…} (wǒ jīntiān …). Em português essas palavras vão muitas vezes para o fim; em chinês, não.

Em João 3.2, Nicodemos {夜里来见耶稣} (yèlǐ lái jiàn Yēsū): «de noite», «vem ver», «Jesus».

## O assunto na frente

O chinês gosta de pôr primeiro o assunto, aquilo de que se fala, e depois o comentário. Em João 14.4, {那条路，你们也知道} (nà tiáo lù, nǐmen yě zhīdào) é, ao pé da letra, «aquele caminho, vós também conheceis». O objeto veio para a frente, e a vírgula mostra a pausa.`),
  vocab: [
    V('世人', '世人', 'pessoas do mundo (shìrén)'),
    V('今天', '今天', 'hoje (jīntiān)'),
    V('今日', '今日', 'hoje (literário) (jīnrì)'),
    V('夜里', '夜里', 'de noite (yèlǐ)'),
    V('家', '家', 'casa, família (jiā)'),
    V('看', '看', 'olhar, ler (kàn)'),
    V('见', '见', 'ver, encontrar-se com (jiàn)'),
    V('知道', '知道', 'saber, conhecer (zhīdào)'),
    V('路', '路', 'caminho (lù)'),
    V('和', '和', 'e, com (entre nomes) (hé)'),
  ],
  rules: [
    { n: '1', text: T('Sujeito + tempo + lugar + verbo + objeto.') },
    { n: '2', text: T('O pronome objeto fica depois do verbo.') },
    { n: '3', text: T('O assunto pode vir na frente, seguido de vírgula.') },
  ],
  notes: [
    { label: T('A palavra {和} (hé)'), text: T('{和} (hé) liga nomes: {耶稣和门徒} (Yēsū hé méntú) «Jesus e os discípulos». Entre duas frases não se põe {和} (hé); basta a vírgula.') },
  ],
  examples: [
    { text: '神爱世人', translit: 'Shén ài shìrén', gloss: T('Deus ama as pessoas do mundo.') },
    { text: '我往哪里去，你们知道；那条路，你们也知道', translit: 'Wǒ wǎng nǎlǐ qù, nǐmen zhīdào; nà tiáo lù, nǐmen yě zhīdào', gloss: T('Para onde vou, vós sabeis; aquele caminho, vós também conheceis.') },
    { text: '我认识我的羊，我的羊也认识我', translit: 'Wǒ rènshi wǒ de yáng, wǒ de yáng yě rènshi wǒ', gloss: T('Eu conheço as minhas ovelhas, e as minhas ovelhas me conhecem.') },
    { text: '他今天在家。', translit: 'Tā jīntiān zài jiā.', gloss: T('Hoje ele está em casa.') },
  ],
  tables: [
    { caption: T('A frase em ordem'), head: [T('Sujeito'), T('Tempo'), T('Lugar'), T('Verbo e objeto')], rows: [['我 (wǒ)', '今天 (jīntiān)', '在家 (zài jiā)', '看书 (kàn shū)'], [T('eu'), T('hoje'), T('em casa'), T('leio um livro')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele me ama» é:'), options: [T('我爱他 (wǒ ài tā)'), T('他我爱 (tā wǒ ài)'), T('他爱我 (tā ài wǒ)')], answer: 2, explanation: T('Quem ama vem antes do verbo; quem é amado vem depois.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 3.16 com «pessoas do mundo»: «神爱___»'), answer: '世人', hint: T('Dois caracteres; o último é «pessoa».'), explanation: T('O objeto fica depois do verbo {爱} (ài).') },
    { kind: 'choose', prompt: T('Onde se põe {今天} (jīntiān) em {我看书} (wǒ kàn shū)?'), options: [T('depois de 书 (shū)'), T('entre 看 (kàn) e 书 (shū)'), T('antes de 看 (kàn)')], answer: 2, explanation: T('A palavra de tempo vem antes do verbo: {我今天看书} (wǒ jīntiān kàn shū).') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: '我爱他 (wǒ ài tā)', b: T('eu o amo') }, { a: '他爱我 (tā ài wǒ)', b: T('ele me ama') }, { a: '神爱我们 (Shén ài wǒmen)', b: T('Deus nos ama') }, { a: '我们爱神 (wǒmen ài Shén)', b: T('nós amamos a Deus') }], answer: [0, 1, 2, 3], explanation: T('Só a posição mostra quem ama e quem é amado.') },
  ],
};
