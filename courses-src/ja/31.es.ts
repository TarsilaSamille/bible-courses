import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: el comienzo de Filipenses'),
  subtitle: T('パウロとテモテから (Pauro to Temote kara)'),
  section: T('Lecturas'),
  bibleRef: ['PHP.1.1-2', 'ROM.1.7'],
  body: C(`Las cartas antiguas empiezan con quién escribe, quién recibe y un deseo de paz. En Filipenses 1:1-2 las partículas muestran esas tres partes.

## Quién escribe

{キリスト・イエスの僕たち、パウロとテモテから} (Kirisuto Iesu no shimobetachi, Pauro to Temote kara). {から} (kara) marca el origen: «de Pablo y Timoteo». {僕たち} (shimobetachi) es «siervos», y {と} (to) une los dos nombres.

## Quién recibe

El destinatario termina en {へ} (e) «para». Antes hay una lista: {すべての聖徒たち} (subete no seitotachi) «todos los santos», {ならびに} (narabi ni) «y también», {監督たちと執事たちへ} (kantokutachi to shitsujitachi e) «para los obispos y los diáconos».

{ピリピにいる} (Piripi ni iru) «que están en Filipos» va antes del nombre que describe.

## El deseo

{恵みと平安とが、あなたがたにあるように} (megumi to heian to ga, anatagata ni aru yō ni) «que haya para vosotros gracia y paz». {ように} (yō ni) al final hace el deseo.

## Sin verbo principal

El versículo 1 no tiene verbo final. {から} y {へ} ya lo dicen todo, como en un sobre.`),
  vocab: [
    V('僕', '僕', 'shimobe, siervo'),
    V('聖徒', '聖徒', 'seito, santo, miembro del pueblo de Dios'),
    V('監督', '監督', 'kantoku, obispo, supervisor'),
    V('執事', '執事', 'shitsuji, diácono'),
    V('恵み', '恵み', 'megumi, gracia'),
    V('平安', '平安', 'heian, paz'),
    V('ならびに', 'ならびに', 'narabi ni, y también (formal)'),
    V('ように', 'ように', 'yō ni, que (deseo)'),
  ],
  rules: [
    { n: '1', text: T('Quien escribe + {から} (kara).') },
    { n: '2', text: T('Quien recibe + {へ} (e).') },
    { n: '3', text: T('Frase + {ように} (yō ni): deseo.') },
  ],
  notes: [
    { label: T('{父なる神} (Chichi naru Kami)'), text: T('En el versículo 2, {なる} (naru) no es «llegar a ser». Es la forma literaria de «que es»: «Dios, que es Padre».') },
  ],
  examples: [
    { text: 'キリスト・イエスの僕たち、パウロとテモテから', translit: 'Kirisuto Iesu no shimobetachi, Pauro to Temote kara.', gloss: T('De Pablo y Timoteo, siervos de Cristo Jesús.') },
    { text: 'わたしたちの父なる神と主イエス・キリストから、恵みと平安とが、あなたがたにあるように', translit: 'Watashitachi no Chichi naru Kami to Shu Iesu Kirisuto kara, megumi to heian to ga, anatagata ni aru yō ni.', gloss: T('Que haya para vosotros gracia y paz, de parte de Dios, nuestro Padre, y del Señor Jesucristo.') },
    { text: 'ローマにいる、神に愛され、召された聖徒一同へ', translit: 'Rōma ni iru, Kami ni aisare, mesareta seito ichidō e.', gloss: T('A todos los santos que están en Roma, amados por Dios y llamados.') },
  ],
  tables: [
    { caption: T('La forma de la carta'), head: [T('Parte'), T('Marca'), T('En Filipenses')], rows: [[T('quien escribe'), 'から (kara)', 'パウロとテモテから (Pauro to Temote kara)'], [T('quien recibe'), 'へ (e)', '執事たちへ (shitsujitachi e)'], [T('deseo'), 'ように (yō ni)', 'あるように (aru yō ni)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {パウロとテモテから} (Pauro to Temote kara), ¿qué muestra {から} (kara)?'), options: [T('quien recibe'), T('quien escribe'), T('el motivo')], answer: 1, explanation: T('Después de un nombre, {から} (kara) marca el origen.') },
  exercises: [
    { kind: 'fill', prompt: T('Al comienzo de la carta, «para los santos»: {聖徒たち} (seitotachi) ___. Una letra de hiragana, leída e.'), answer: 'へ', hint: T('Dentro de las palabras la misma letra se lee he.'), explanation: T('La partícula de dirección se escribe {へ} y se lee e.') },
    { kind: 'choose', prompt: T('¿Qué hace {ように} (yō ni) al final del versículo 2?'), options: [T('hace una pregunta'), T('expresa un deseo'), T('niega la frase')], answer: 1, explanation: T('{あるように} (aru yō ni) es «que haya». El mismo final está en {御国がきますように} (mikuni ga kimasu yō ni), en el Padrenuestro.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '僕 (shimobe)', b: T('siervo') }, { a: '恵み (megumi)', b: T('gracia') }, { a: '平安 (heian)', b: T('paz') }, { a: '執事 (shitsuji)', b: T('diácono') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro están en los dos primeros versículos de Filipenses.') },
  ],
};
