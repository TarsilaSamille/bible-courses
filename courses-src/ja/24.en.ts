import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Bibles in Japanese'),
  subtitle: T('聖書 (seisho), 旧約 (kyūyaku), 新約 (shin\'yaku)'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1', '1JN.4.7'],
  body: C(`Whoever opens a Japanese Bible finds one of several translations. Knowing which one it is helps you understand the style.

## The oldest one still read

The Bible in {文語} (bungo), the literary language, brings together the Old Testament of 1887 and the New Testament revised in 1917. Its tone is solemn.

## The colloquial one

The {口語訳} (Kōgoyaku), "colloquial translation", came out complete in 1955. Colloquial here means modern language, not slang. The style is that of a written text, with {である} (de aru).

## The more recent ones

The {新改訳} (Shinkaiyaku), "new revised translation", is from 1970, is much used among evangelicals, and was thoroughly revised in 2017. The {新共同訳} (Shin Kyōdōyaku), "new joint translation", from 1987, was made by Catholics and Protestants. Its successor came out in 2018.

## Finding a verse

{章} (shō) is "chapter" and {節} (setsu) is "verse": {三章十六節} (sanshō jūrokusetsu) "chapter 3, verse 16". The Gospel of John is called {ヨハネによる福音書} (Yohane ni yoru fukuinsho) "gospel according to John".`),
  vocab: [
    V('聖書', '聖書', 'seisho, Bible'),
    V('旧約', '旧約', 'kyūyaku, Old Testament'),
    V('新約', '新約', 'shin\'yaku, New Testament'),
    V('訳', '訳', 'yaku, translation'),
    V('口語', '口語', 'kōgo, spoken, modern language'),
    V('章', '章', 'shō, chapter'),
    V('節', '節', 'setsu, verse'),
    V('福音書', '福音書', 'fukuinsho, gospel (book)'),
    V('詩篇', '詩篇', 'shihen, Psalms'),
  ],
  rules: [
    { n: '1', text: T('{旧} (kyū) is "old", {新} (shin) is "new", {約} (yaku) is "covenant".') },
    { n: '2', text: T('{訳} (yaku) at the end of a title means "translation".') },
    { n: '3', text: T('Number + {章} (shō), number + {節} (setsu).') },
  ],
  notes: [
    { label: T('A kanji read in another way'), text: T('In John 1:1 the kanji {言} comes with the reading {ことば} (kotoba) "word". The usual spelling is {言葉} (kotoba).') },
  ],
  examples: [
    { text: '初めに言があった。言は神と共にあった', translit: 'Hajime ni kotoba ga atta. Kotoba wa Kami to tomo ni atta.', gloss: T('In the beginning there was the Word. The Word was with God.') },
    { text: '愛は、神から出たものなのである', translit: 'Ai wa, Kami kara deta mono na no de aru.', gloss: T('Love is something that comes from God.') },
    { text: 'ヨハネによる福音書三章十六節', translit: 'Yohane ni yoru fukuinsho sanshō jūrokusetsu', gloss: T('Gospel according to John, chapter 3, verse 16.') },
  ],
  tables: [
    { caption: T('Four translations'), head: [T('Name'), T('Reading'), T('Year'), T('Feature')], rows: [['文語訳', 'Bungoyaku', '1887, 1917', T('literary language')], ['口語訳', 'Kōgoyaku', '1955', T('modern language, written style')], ['新改訳', 'Shinkaiyaku', '1970, 2017', T('common among evangelicals')], ['新共同訳', 'Shin Kyōdōyaku', '1987', T('Catholics and Protestants')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {口語訳} (Kōgoyaku) mean?'), options: [T('colloquial translation'), T('old literary translation'), T('New Testament')], answer: 0, explanation: T('{口語} (kōgo) is the modern language and {訳} (yaku) is "translation".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "Bible" in two kanji, read seisho: ___'), answer: ['聖書', 'せいしょ'], hint: T('In kanji: first "holy", then "writing".'), explanation: T('{聖} (sei) is "holy" and {書} (sho) is "writing": {聖書} (seisho).') },
    { kind: 'choose', prompt: T('{三章十六節} (sanshō jūrokusetsu) is:'), options: [T('chapter 3, verse 16'), T('chapter 16, verse 3'), T('chapter 3, verse 6')], answer: 0, explanation: T('{章} (shō) marks the chapter and {節} (setsu) the verse. {十六} (jūroku) is ten and six.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '旧約 (kyūyaku)', b: T('Old Testament') }, { a: '新約 (shin\'yaku)', b: T('New Testament') }, { a: '章 (shō)', b: T('chapter') }, { a: '節 (setsu)', b: T('verse') }], answer: [0, 1, 2, 3], explanation: T('The first kanji tells the testaments apart: {旧} (kyū) "old" and {新} (shin) "new".') },
  ],
};
