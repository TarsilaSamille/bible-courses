import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Reporting what someone said'),
  subtitle: T('berkata bahwa, bertanya apakah, menyuruh'),
  section: T('The sentence'),
  bibleRef: ['ROM.8.28', 'GEN.1.4', 'JHN.19.30'],
  body: C(`{bahwa} is the "that" of "say that, know that": {dia berkata bahwa dia lapar} "he said that he is hungry". Do not swap it with {yang}, which describes a noun.

## The tense does not change

In English, "am" becomes "was" when reported later. In Indonesian nothing changes: the reported clause stays as it was said. Only the pronouns adjust.

## Questions

A yes-or-no question comes in with {apakah}: {dia bertanya apakah saya percaya} "he asked whether I believe". The others use the question word itself: {siapa} "who", {apa} "what", {di mana} "where", {kapan} "when", {mengapa} "why", {bagaimana} "how".

## Orders

{menyuruh} "order" takes the person and the verb: {dia menyuruh saya pergi} "he told me to go".`),
  vocab: [
    V('bahwa', 'bahwa', 'that (say that)'),
    V('lapar', 'lapar', 'hungry'),
    V('bertanya', 'tanya', 'to ask'),
    V('menjawab', 'jawab', 'to answer'),
    V('menyuruh', 'suruh', 'to order, to tell'),
    V('siapa', 'siapa', 'who'),
    V('apa', 'apa', 'what'),
    V('mengapa', 'mengapa', 'why'),
    V('kapan', 'kapan', 'when?'),
    V('bagaimana', 'bagaimana', 'how'),
  ],
  rules: [
    { n: '1', text: T('{bahwa} after say, know, see, believe.') },
    { n: '2', text: T('Indirect yes-or-no question: {apakah}.') },
    { n: '3', text: T('The reported verb does not change tense.') },
  ],
  notes: [
    { label: T('Kata Yesus'), text: T('In the Gospels direct speech comes with {kata Yesus} "Jesus said" or {jawab Yesus} "Jesus answered", using just the root.') },
  ],
  examples: [
    { text: 'Kita tahu sekarang, bahwa Allah turut bekerja dalam segala sesuatu', gloss: T('We know now that God works in all things.') },
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('God saw that the light was good.') },
    { text: 'Dia bertanya siapa Yesus.', gloss: T('He asked who Jesus is.') },
  ],
  tables: [
    { caption: T('From direct to indirect'), head: [T('Type'), T('Link'), T('Example')], rows: [[T('statement'), 'bahwa', 'dia berkata bahwa…'], [T('yes or no'), 'apakah', 'dia bertanya apakah…'], [T('other question'), 'siapa, apa, mengapa', 'dia bertanya mengapa…'], [T('order'), 'menyuruh', 'dia menyuruh saya…']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I know that he is coming" is:'), options: [T('Saya tahu bahwa dia datang'), T('Saya tahu yang dia datang'), T('Saya tahu apakah dia datang')], answer: 0, explanation: T('After "know", "that" is {bahwa}. With {apakah} it would be "I know whether".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dia bertanya ___ saya lapar" ("he asked whether I am hungry").'), answer: 'apakah', hint: T('A yes-or-no question.'), explanation: T('{apakah} opens both direct and indirect questions.') },
    { kind: 'choose', prompt: T('"Kata Yesus" means:'), options: [T('Jesus said'), T('the Word is Jesus'), T('Jesus asked')], answer: 0, explanation: T('Before a quotation, {kata} is "said".') },
    { kind: 'match', prompt: T('Match the question word with its meaning.'), pairs: [{ a: 'siapa', b: T('who') }, { a: 'mengapa', b: T('why') }, { a: 'kapan', b: T('when') }, { a: 'bagaimana', b: T('how') }], answer: [0, 1, 2, 3], explanation: T('{kapan} asks; {ketika} joins clauses.') },
  ],
};
