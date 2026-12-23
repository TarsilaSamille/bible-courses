import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: the opening of Philippians'),
  subtitle: T('パウロとテモテから (Pauro to Temote kara)'),
  section: T('Readings'),
  bibleRef: ['PHP.1.1-2', 'ROM.1.7'],
  body: C(`Ancient letters begin with who writes, who receives, and a wish for peace. In Philippians 1:1-2 the particles show these three parts.

## Who writes

{キリスト・イエスの僕たち、パウロとテモテから} (Kirisuto Iesu no shimobetachi, Pauro to Temote kara). {から} (kara) marks the origin: "from Paul and Timothy". {僕たち} (shimobetachi) is "servants", and {と} (to) joins the two names.

## Who receives

The address ends in {へ} (e) "to". Before it there is a list: {すべての聖徒たち} (subete no seitotachi) "all the saints", {ならびに} (narabi ni) "and also", {監督たちと執事たちへ} (kantokutachi to shitsujitachi e) "to the overseers and the deacons".

{ピリピにいる} (Piripi ni iru) "who are in Philippi" comes before the noun it describes.

## The wish

{恵みと平安とが、あなたがたにあるように} (megumi to heian to ga, anatagata ni aru yō ni) "may there be grace and peace for you". {ように} (yō ni) at the end makes the wish.

## No main verb

Verse 1 has no final verb. {から} and {へ} already say everything, as on an envelope.`),
  vocab: [
    V('僕', '僕', 'shimobe, servant'),
    V('聖徒', '聖徒', 'seito, saint, one of God\'s people'),
    V('監督', '監督', 'kantoku, overseer, bishop'),
    V('執事', '執事', 'shitsuji, deacon'),
    V('恵み', '恵み', 'megumi, grace'),
    V('平安', '平安', 'heian, peace'),
    V('ならびに', 'ならびに', 'narabi ni, and also (formal)'),
    V('ように', 'ように', 'yō ni, may (wish)'),
  ],
  rules: [
    { n: '1', text: T('Who writes + {から} (kara).') },
    { n: '2', text: T('Who receives + {へ} (e).') },
    { n: '3', text: T('Sentence + {ように} (yō ni): a wish.') },
  ],
  notes: [
    { label: T('{父なる神} (Chichi naru Kami)'), text: T('In verse 2, {なる} (naru) is not "to become". It is the literary form of "who is": "God, who is Father".') },
  ],
  examples: [
    { text: 'キリスト・イエスの僕たち、パウロとテモテから', translit: 'Kirisuto Iesu no shimobetachi, Pauro to Temote kara.', gloss: T('From Paul and Timothy, servants of Christ Jesus.') },
    { text: 'わたしたちの父なる神と主イエス・キリストから、恵みと平安とが、あなたがたにあるように', translit: 'Watashitachi no Chichi naru Kami to Shu Iesu Kirisuto kara, megumi to heian to ga, anatagata ni aru yō ni.', gloss: T('May there be grace and peace for you from God our Father and the Lord Jesus Christ.') },
    { text: 'ローマにいる、神に愛され、召された聖徒一同へ', translit: 'Rōma ni iru, Kami ni aisare, mesareta seito ichidō e.', gloss: T('To all the saints in Rome, loved by God and called.') },
  ],
  tables: [
    { caption: T('The shape of the letter'), head: [T('Part'), T('Mark'), T('In Philippians')], rows: [[T('who writes'), 'から (kara)', 'パウロとテモテから (Pauro to Temote kara)'], [T('who receives'), 'へ (e)', '執事たちへ (shitsujitachi e)'], [T('wish'), 'ように (yō ni)', 'あるように (aru yō ni)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {パウロとテモテから} (Pauro to Temote kara), what does {から} (kara) show?'), options: [T('who receives'), T('who writes'), T('the reason')], answer: 1, explanation: T('After a noun, {から} (kara) marks the origin.') },
  exercises: [
    { kind: 'fill', prompt: T('At the head of the letter, "to the saints": {聖徒たち} (seitotachi) ___. One hiragana letter, read e.'), answer: 'へ', hint: T('Inside words the same letter is read he.'), explanation: T('The particle of direction is written {へ} and read e.') },
    { kind: 'choose', prompt: T('What does {ように} (yō ni) do at the end of verse 2?'), options: [T('it asks a question'), T('it expresses a wish'), T('it negates the sentence')], answer: 1, explanation: T('{あるように} (aru yō ni) is "may there be". The same ending is in {御国がきますように} (mikuni ga kimasu yō ni), in the Lord\'s Prayer.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '僕 (shimobe)', b: T('servant') }, { a: '恵み (megumi)', b: T('grace') }, { a: '平安 (heian)', b: T('peace') }, { a: '執事 (shitsuji)', b: T('deacon') }], answer: [0, 1, 2, 3], explanation: T('All four are in the first two verses of Philippians.') },
  ],
};
