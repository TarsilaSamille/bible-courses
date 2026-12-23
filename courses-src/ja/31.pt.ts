import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: a abertura de Filipenses'),
  subtitle: T('パウロとテモテから (Pauro to Temote kara)'),
  section: T('Leituras'),
  bibleRef: ['PHP.1.1-2', 'ROM.1.7'],
  body: C(`As cartas antigas começam com quem escreve, quem recebe e um desejo de paz. Em Filipenses 1:1-2 as partículas mostram essas três partes.

## Quem escreve

{キリスト・イエスの僕たち、パウロとテモテから} (Kirisuto Iesu no shimobetachi, Pauro to Temote kara). {から} (kara) marca a origem: «de Paulo e Timóteo». {僕たち} (shimobetachi) é «servos», e {と} (to) une os dois nomes.

## Quem recebe

O destinatário termina em {へ} (e) «para». Antes dele há uma lista: {すべての聖徒たち} (subete no seitotachi) «todos os santos», {ならびに} (narabi ni) «e também», {監督たちと執事たちへ} (kantokutachi to shitsujitachi e) «para os bispos e os diáconos».

{ピリピにいる} (Piripi ni iru) «que estão em Filipos» vem antes do nome que descreve.

## O desejo

{恵みと平安とが、あなたがたにあるように} (megumi to heian to ga, anatagata ni aru yō ni) «que haja para vós graça e paz». {ように} (yō ni) no fim faz o desejo.

## Sem verbo principal

O versículo 1 não tem verbo final. {から} e {へ} já dizem tudo, como num envelope.`),
  vocab: [
    V('僕', '僕', 'shimobe, servo'),
    V('聖徒', '聖徒', 'seito, santo, membro do povo de Deus'),
    V('監督', '監督', 'kantoku, bispo, supervisor'),
    V('執事', '執事', 'shitsuji, diácono'),
    V('恵み', '恵み', 'megumi, graça'),
    V('平安', '平安', 'heian, paz'),
    V('ならびに', 'ならびに', 'narabi ni, e também (formal)'),
    V('ように', 'ように', 'yō ni, que (desejo)'),
  ],
  rules: [
    { n: '1', text: T('Quem escreve + {から} (kara).') },
    { n: '2', text: T('Quem recebe + {へ} (e).') },
    { n: '3', text: T('Frase + {ように} (yō ni): desejo.') },
  ],
  notes: [
    { label: T('{父なる神} (Chichi naru Kami)'), text: T('No versículo 2, {なる} (naru) não é «tornar-se». É a forma literária de «que é»: «Deus, que é Pai».') },
  ],
  examples: [
    { text: 'キリスト・イエスの僕たち、パウロとテモテから', translit: 'Kirisuto Iesu no shimobetachi, Pauro to Temote kara.', gloss: T('De Paulo e Timóteo, servos de Cristo Jesus.') },
    { text: 'わたしたちの父なる神と主イエス・キリストから、恵みと平安とが、あなたがたにあるように', translit: 'Watashitachi no Chichi naru Kami to Shu Iesu Kirisuto kara, megumi to heian to ga, anatagata ni aru yō ni.', gloss: T('Que haja para vós graça e paz, da parte de Deus, nosso Pai, e do Senhor Jesus Cristo.') },
    { text: 'ローマにいる、神に愛され、召された聖徒一同へ', translit: 'Rōma ni iru, Kami ni aisare, mesareta seito ichidō e.', gloss: T('A todos os santos que estão em Roma, amados por Deus e chamados.') },
  ],
  tables: [
    { caption: T('A forma da carta'), head: [T('Parte'), T('Marca'), T('Em Filipenses')], rows: [[T('quem escreve'), 'から (kara)', 'パウロとテモテから (Pauro to Temote kara)'], [T('quem recebe'), 'へ (e)', '執事たちへ (shitsujitachi e)'], [T('desejo'), 'ように (yō ni)', 'あるように (aru yō ni)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {パウロとテモテから} (Pauro to Temote kara), o que {から} (kara) mostra?'), options: [T('quem recebe'), T('quem escreve'), T('o motivo')], answer: 1, explanation: T('Depois de um nome, {から} (kara) marca a origem.') },
  exercises: [
    { kind: 'fill', prompt: T('No alto da carta, «para os santos»: {聖徒たち} (seitotachi) ___. Uma letra de hiragana, lida e.'), answer: 'へ', hint: T('Dentro das palavras a mesma letra se lê he.'), explanation: T('A partícula de direção se escreve {へ} e se lê e.') },
    { kind: 'choose', prompt: T('O que faz {ように} (yō ni) no fim do versículo 2?'), options: [T('faz uma pergunta'), T('expressa um desejo'), T('nega a frase')], answer: 1, explanation: T('{あるように} (aru yō ni) é «que haja». O mesmo final está em {御国がきますように} (mikuni ga kimasu yō ni), no Pai-Nosso.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '僕 (shimobe)', b: T('servo') }, { a: '恵み (megumi)', b: T('graça') }, { a: '平安 (heian)', b: T('paz') }, { a: '執事 (shitsuji)', b: T('diácono') }], answer: [0, 1, 2, 3], explanation: T('As quatro estão nos dois primeiros versículos de Filipenses.') },
  ],
};
