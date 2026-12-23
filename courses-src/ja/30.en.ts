import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: John 3:16'),
  subtitle: T('この世を愛して下さった (kono yo o aishite kudasatta)'),
  section: T('Readings'),
  bibleRef: ['JHN.3.16'],
  body: C(`In this translation the verse has two sentences. Let us go piece by piece.

## First piece

{神はそのひとり子を賜わったほどに} (Kami wa sono hitoriko o tamawatta hodo ni). {神は} gives the topic. {ひとり子} (hitoriko) is "only child", with {を} (o). {賜わった} (tamawatta) is "gave", a word of honor. {ほどに} (hodo ni) measures the degree: "to the point of giving".

## Second piece

{この世を愛して下さった} (kono yo o aishite kudasatta). {この世} (kono yo) is "this world". {愛する} (aisuru) "to love" is in the {て} (te) form, with {下さった} (kudasatta), which says: he did us this favor.

## Third piece

{それは} (sore wa) "that" takes up everything said so far. Then comes the receiver: {御子を信じる者が} (miko o shinjiru mono ga) "the one who believes in the Son".

## The end

{ひとりも滅びないで} (hitori mo horobinaide) "without even one perishing". {永遠の命を得るためである} (eien no inochi o eru tame de aru) "it is so that they may have eternal life". {ため} (tame) tells the purpose.`),
  vocab: [
    V('ひとり子', 'ひとり子', 'hitoriko, only child'),
    V('賜わる', '賜わる', 'tamawaru, to give (with honor)'),
    V('ほど', 'ほど', 'hodo, to the extent, degree'),
    V('この世', 'この世', 'kono yo, this world'),
    V('滅びる', '滅びる', 'horobiru, to perish'),
    V('永遠', '永遠', 'eien, eternity'),
    V('得る', '得る', 'eru, to gain, to have'),
    V('ため', 'ため', 'tame, purpose'),
  ],
  rules: [
    { n: '1', text: T('{ほどに} (hodo ni): "to the point of".') },
    { n: '2', text: T('Verb + {ため} (tame): purpose.') },
    { n: '3', text: T('{ひとりも} (hitori mo) + negative: "not even one".') },
  ],
  notes: [
    { label: T('How to read {ひとり子}'), text: T('This edition prints {こ} (ko) for the kanji: hitoriko. Today you will also hear {ひとりご} (hitorigo). The meaning is the same.') },
  ],
  examples: [
    { text: '神はそのひとり子を賜わったほどに、この世を愛して下さった', translit: 'Kami wa sono hitoriko o tamawatta hodo ni, kono yo o aishite kudasatta.', gloss: T('God loved this world to the point of giving his only Son.') },
    { text: 'それは御子を信じる者がひとりも滅びないで', translit: 'Sore wa miko o shinjiru mono ga hitori mo horobinaide.', gloss: T('This is so that not even one of those who believe in the Son should perish.') },
    { text: '永遠の命を得るためである', translit: 'Eien no inochi o eru tame de aru.', gloss: T('It is so that they may have eternal life.') },
  ],
  tables: [
    { caption: T('Piece by piece'), head: [T('Japanese'), T('Reading'), T('Role')], rows: [['神は', 'Kami wa', T('topic')], ['ひとり子を', 'hitoriko o', T('what is given')], ['この世を', 'kono yo o', T('what is loved')], ['信じる者が', 'shinjiru mono ga', T('who does not perish')], ['命を', 'inochi o', T('what is received')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does {ためである} (tame de aru) show at the end of the verse?'), options: [T('the purpose'), T('the place'), T('a question')], answer: 0, explanation: T('{ため} (tame) after the verb {得る} (eru) says what God did this for.') },
  exercises: [
    { kind: 'fill', prompt: T('"The one who believes in the Son": {御子} (miko) ___ {信じる者} (shinjiru mono). One hiragana letter.'), answer: 'を', hint: T('In Japanese the Son is the direct object of "believe".'), explanation: T('English says "believe in"; here {信じる} (shinjiru) takes {を} (o).') },
    { kind: 'choose', prompt: T('Who does not perish, according to the verse?'), options: [T('御子を信じる者 (miko o shinjiru mono)'), T('ひとり子 (hitoriko)'), T('この世 (kono yo)')], answer: 0, explanation: T('It is the noun with {が} (ga) before {滅びないで} (horobinaide).') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'ひとり子 (hitoriko)', b: T('only child') }, { a: 'この世 (kono yo)', b: T('this world') }, { a: '永遠の命 (eien no inochi)', b: T('eternal life') }, { a: 'ひとりも…ない (hitori mo … nai)', b: T('not even one') }], answer: [0, 1, 2, 3], explanation: T('With these four pieces you already have the skeleton of the verse.') },
  ],
};
