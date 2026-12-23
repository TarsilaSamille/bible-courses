import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The two readings of a kanji'),
  subtitle: T('国 (kuni), 天国 (tengoku)'),
  section: T('Kanji'),
  bibleRef: ['MAT.5.3', 'MAT.6.10', 'GEN.1.1'],
  body: C(`The same kanji can have more than one reading. The word it is in decides.

## Where they come from

Kanji came from China with their sound, adapted to Japanese mouths. That is the {音} (on) reading. Japanese already had its own words and linked each one to the kanji with the same meaning. That is the {訓} (kun) reading.

## Alone, usually kun

{国} (kuni) "country, kingdom", {水} (mizu) "water", {人} (hito) "person". Verbs with a hiragana tail also usually use kun: {食べる} (taberu) "to eat". But {信じる} (shinjiru) "to believe" and {愛する} (aisuru) "to love" have an on reading.

## Together, usually on

Two kanji side by side tend to have the on reading: {天国} (tengoku) "kingdom of heaven, paradise", {聖書} (seisho) "Bible", {食物} (shokumotsu) "food".

## There are exceptions

{羊飼} (hitsujikai) "shepherd" joins two kun readings. {天} (ten) "heaven" appears alone with an on reading.

## How to learn

Learn words, not lists of readings. After {天国} (tengoku) and {国} (kuni), you already know both voices of the same kanji. At the start of another word it sounds koku, as in {国民} (kokumin) "people of a nation".`),
  vocab: [
    V('国', '国', 'kuni, country, kingdom'),
    V('天国', '天国', 'tengoku, kingdom of heaven'),
    V('聖書', '聖書', 'seisho, Bible'),
    V('聖霊', '聖霊', 'seirei, Holy Spirit'),
    V('福音', '福音', 'fukuin, gospel'),
    V('食物', '食物', 'shokumotsu, food'),
    V('羊飼い', '羊飼い', 'hitsujikai, shepherd'),
    V('御国', '御国', 'mikuni, the kingdom (of God)'),
    V('国民', '国民', 'kokumin, people, nation'),
  ],
  rules: [
    { n: '1', text: T('On reading: sound from Chinese, common in words of two kanji.') },
    { n: '2', text: T('Kun reading: Japanese word, common in single kanji and in verbs.') },
    { n: '3', text: T('The word decides the reading.') },
  ],
  notes: [
    { label: T('In the dictionary'), text: T('Kanji dictionaries usually show the on reading in katakana, {コク} (koku), and the kun reading in hiragana, {くに} (kuni).') },
  ],
  examples: [
    { text: '天国は彼らのものである', translit: 'Tengoku wa karera no mono de aru.', gloss: T('The kingdom of heaven is theirs.') },
    { text: '御国がきますように', translit: 'Mikuni ga kimasu yō ni.', gloss: T('May your kingdom come.') },
    { text: '国、天国、国民', translit: 'kuni, tengoku, kokumin', gloss: T('Country, kingdom of heaven, people of a nation.') },
  ],
  tables: [
    { caption: T('One kanji, two readings'), head: ['Kanji', 'kun', 'on'], rows: [[T('人 person'), '人 (hito)', '三人 (sannin)'], [T('山 mountain'), '山 (yama)', '火山 (kazan)'], [T('水 water'), '水 (mizu)', '水曜日 (suiyōbi)'], [T('国 country'), '国 (kuni)', '天国 (tengoku)'], [T('食 eat'), '食べる (taberu)', '食物 (shokumotsu)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {天国} (tengoku), how is {国} read?'), options: [T('kuni'), T('goku'), T('ten')], answer: 1, explanation: T('In this two-kanji word the on reading applies, koku, which here becomes goku.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in hiragana the reading of {人} alone, "person": ___'), answer: 'ひと', hint: T('It is the kun reading, two letters.'), explanation: T('Alone, {人} is read hito. The readings nin and jin appear in compounds.') },
    { kind: 'choose', prompt: T('Which language does the on reading come from?'), options: [T('Portuguese'), T('Chinese'), T('Hebrew')], answer: 1, explanation: T('Kanji arrived from China with their sound, adapted to Japanese.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '聖書 (seisho)', b: T('Bible') }, { a: '聖霊 (seirei)', b: T('Holy Spirit') }, { a: '福音 (fukuin)', b: T('gospel') }, { a: '天国 (tengoku)', b: T('kingdom of heaven') }], answer: [0, 1, 2, 3], explanation: T('All four have on readings. {聖} (sei) means "holy" and appears in the first two.') },
  ],
};
