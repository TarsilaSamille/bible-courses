import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Changing the order for emphasis'),
  subtitle: T('Akulah jalan; menangislah Yesus; -nya, pun'),
  section: T('The sentence'),
  bibleRef: ['JHN.8.12', 'JHN.11.35', 'GEN.1.3'],
  body: C(`Subject, verb, object is the neutral order. But Indonesian moves to the front whatever it wants to highlight.

## The predicate first

In narrative the verb may come before the subject, with {-lah}: {menangislah Yesus} "Jesus wept", {berfirmanlah Allah} "God said". It is storytelling style.

## -lah on the pronoun

{Akulah} is "it is I who": {Akulah terang dunia} is not just "I am a light", but "I am the one who is the light of the world". The images in John, such as "I am the bread, the light, the door, the way", use this form.

## The topic first

You can announce the topic and then speak about it with {-nya}: {orang itu, namanya Yohanes} "that man, his name is John".

## Also

{juga} "also" comes after the word: {saya juga} "me too". {pun} is similar, in written style: {Ia pun bangun} "then he got up".`),
  vocab: [
    V('menangislah', 'tangis', 'wept (highlighted)'),
    V('berfirmanlah', 'firman', 'said (God)'),
    V('Akulah', 'aku', 'it is I who'),
    V('dunia', 'dunia', 'world'),
    V('juga', 'juga', 'also'),
    V('pun', 'pun', 'too; then'),
    V('bangun', 'bangun', 'to get up, to wake'),
    V('orang itu', 'orang', 'that person'),
  ],
  rules: [
    { n: '1', text: T('Neutral order: subject, verb, object.') },
    { n: '2', text: T('What comes first with {-lah} is what is highlighted.') },
    { n: '3', text: T('{juga} and {pun} follow the word they refer to.') },
  ],
  notes: [
    { label: T('Ingin'), text: T('Not every ending is a suffix. {ingin} "wish" is a whole word, and {dan}, {makan}, {jalan} do not contain {-an}.') },
  ],
  examples: [
    { text: 'Akulah terang dunia', gloss: T('I am the light of the world.') },
    { text: 'Maka menangislah Yesus.', gloss: T('And Jesus wept.') },
    { text: 'Berfirmanlah Allah: “Jadilah terang.”', gloss: T('God said, "Let there be light".') },
  ],
  tables: [
    { caption: T('Neutral and highlighted'), head: [T('Neutral'), T('Highlighted')], rows: [['Yesus menangis', 'menangislah Yesus'], ['Allah berfirman', 'berfirmanlah Allah'], ['Aku adalah terang', 'Akulah terang']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Akulah terang dunia}, the emphasis falls on:'), options: [T('"light"'), T('"I"'), T('"world"')], answer: 1, explanation: T('{-lah} attaches to the highlighted word, here {Aku}.') },
  exercises: [
    { kind: 'fill', prompt: T('Highlight the verb: "Maka ___ Yesus" ("and Jesus wept", from menangis).'), answer: 'menangislah', hint: T('Attach -lah to the verb.'), explanation: T('The verb moves to the front and takes {-lah}. It is John 11:35.') },
    { kind: 'choose', prompt: T('"Me too" is:'), options: [T('juga saya itu'), T('saya juga'), T('saya dan')], answer: 1, explanation: T('{juga} comes after the word it goes with.') },
    { kind: 'match', prompt: T('Match the neutral sentence with the highlighted one.'), pairs: [{ a: 'Yesus menangis', b: 'menangislah Yesus' }, { a: 'Allah berfirman', b: 'berfirmanlah Allah' }, { a: 'hari datang', b: 'datanglah hari' }], answer: [0, 1, 2], explanation: T('In all three the verb moved to the front with {-lah}.') },
  ],
};
