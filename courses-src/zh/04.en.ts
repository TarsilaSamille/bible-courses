import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('No spaces between words'),
  subtitle: T('起初，神创造天地。'),
  section: T('Writing and sounds'),
  bibleRef: ['GEN.1.1', 'JHN.14.6'],
  body: C(`Chinese does not separate words with spaces: {神创造天地} (Shén chuàngzào tiāndì) "God creates heaven and earth". The reader has to find where each word ends.

## One or two syllables

Very common words often have one character: {神} (Shén) "God", {爱} (ài) "to love", {道} (dào) "way, Word". Many others have two: {生命} (shēngmìng) "life", {创造} (chuàngzào) "to create", {门徒} (méntú) "disciple".

## Joining meanings

In two-character words the meaning of the parts helps. {天使} (tiānshǐ) "angel" is {天} (tiān) "heaven" plus {使} (shǐ) "envoy". {道路} (dàolù) "way" joins two characters of close meaning.

## Proper names

In foreign names the characters count only for their sound: {耶稣} (Yēsū) "Jesus", {约翰} (Yuēhàn) "John". Do not look for a meaning in each part. Pinyin uses a capital letter; the character does not change.

## Punctuation helps

The comma {，} separates parts of a sentence. The list comma {、} separates things in the same list: {道路、真理、生命} (dàolù, zhēnlǐ, shēngmìng). The full stop is a small circle: {。}.`),
  vocab: [
    V('神', '神', 'God (Shén)'),
    V('爱', '爱', 'to love, love (ài)'),
    V('道', '道', 'way, Word (dào)'),
    V('起初', '起初', 'in the beginning (qǐchū)'),
    V('创造', '创造', 'to create (chuàngzào)'),
    V('天地', '天地', 'heaven and earth (tiāndì)'),
    V('天使', '天使', 'angel (tiānshǐ)'),
    V('门徒', '门徒', 'disciple (méntú)'),
    V('生命', '生命', 'life (shēngmìng)'),
    V('真理', '真理', 'truth (zhēnlǐ)'),
    V('耶稣', '耶稣', 'Jesus (Yēsū)'),
  ],
  rules: [
    { n: '1', text: T('There is no space between words; most have one or two characters.') },
    { n: '2', text: T('In foreign names the characters show the sound.') },
    { n: '3', text: T('{、} separates items in a list; {，} separates parts of the sentence.') },
  ],
  notes: [
    { label: T('How to find the break'), text: T('Mark first what you already know, such as {神} (Shén) and {耶稣} (Yēsū). What is left between two known words is often a two-character word.') },
  ],
  examples: [
    { text: '起初，神创造天地。', translit: 'Qǐchū, Shén chuàngzào tiāndì.', gloss: T('In the beginning God created heaven and earth.') },
    { text: '太初有道，道与神同在，道就是神。', translit: 'Tàichū yǒu Dào, Dào yǔ Shén tóng zài, Dào jiù shì Shén.', gloss: T('In the beginning was the Word; the Word was with God; the Word was God.') },
    { text: '有一个人，是从神那里差来的，名叫约翰。', translit: 'Yǒu yī gè rén, shì cóng Shén nàlǐ chāi lái de, míng jiào Yuēhàn.', gloss: T('There was a man sent from God, named John.') },
  ],
  tables: [
    { caption: T('Genesis 1:1, word by word'), head: [T('Word'), 'Pinyin', T('Meaning')], rows: [['起初', 'qǐchū', T('in the beginning')], ['神', 'Shén', T('God')], ['创造', 'chuàngzào', T('to create')], ['天地', 'tiāndì', T('heaven and earth')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the right way to divide {耶稣爱门徒} (Yēsū ài méntú) "Jesus loves the disciples"?'), options: [T('耶 / 稣爱 / 门徒'), T('耶稣 / 爱 / 门徒'), T('耶稣 / 爱门 / 徒')], answer: 1, explanation: T('{耶稣} (Yēsū) and {门徒} (méntú) have two characters each; {爱} (ài) is a word by itself.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Genesis 1:1 with "to create": "起初，神___天地。"'), answer: ['创造', '創造'], hint: T('It is a two-character word.'), explanation: T('{创造} (chuàngzào) stands between the one who acts, {神} (Shén), and what is made, {天地} (tiāndì).') },
    { kind: 'choose', prompt: T('What does the mark {、} separate in {道路、真理、生命} (dàolù, zhēnlǐ, shēngmìng)?'), options: [T('two complete sentences'), T('items in a list'), T('the syllables of a word')], answer: 1, explanation: T('They are three nouns in a row in the same list.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: '天使 (tiānshǐ)', b: T('angel') }, { a: '门徒 (méntú)', b: T('disciple') }, { a: '真理 (zhēnlǐ)', b: T('truth') }, { a: '生命 (shēngmìng)', b: T('life') }], answer: [0, 1, 2, 3], explanation: T('All four have two characters and work as a single word.') },
  ],
};
