import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('What the cases are for'),
  subtitle: T('wer? wen? wem? wessen?'),
  section: T('The cases'),
  bibleRef: ['LUK.1.32', 'JHN.3.16'],
  body: C(`A case is the form the article takes to show the role of the noun in the sentence. German has four.

## One sentence with all four

{Der Vater gibt dem Sohn das Brot des Bruders}: "the father gives the son the brother's bread". Who gives? {der Vater}, nominative. What does he give? {das Brot}, accusative. To whom? {dem Sohn}, dative. Whose bread is it? {des Bruders}, genitive.

## The questions

Each case answers a question, much like English "who, whom, whose": {wer?} "who?" asks for the nominative; {wen?} "whom?" for the accusative; {wem?} "to whom?" for the dative; {wessen?} "whose?" for the genitive. For things, {was?} "what?" serves both nominative and accusative.

## The order is freer

Since the article shows the role, the sentence can begin with another element: {Dem Sohn gibt der Vater das Brot}. The one who gives is still the father. In English a change of order can change the meaning; in German, look at the article first.`),
  vocab: [
    V('wer', 'wer', 'who'),
    V('wen', 'wer', 'whom'),
    V('wem', 'wer', 'to whom'),
    V('wessen', 'wer', 'whose'),
    V('was', 'was', 'what'),
    V('geben', 'geben', 'to give'),
    V('der Stuhl', 'Stuhl', 'chair; throne (1912 Bible)'),
    V('die Welt', 'Welt', 'world'),
    V('suchen', 'suchen', 'to look for'),
  ],
  rules: [
    { n: '1', text: T('Nominative: {wer?} Accusative: {wen?} Dative: {wem?} Genitive: {wessen?}') },
    { n: '2', text: T('The case shows mainly in the article.') },
    { n: '3', text: T('The order may change; the article says who does what.') },
  ],
  notes: [
    { label: T('A clue in the letters'), text: T('{wer}, {wen}, {wem} end like the masculine article: {der}, {den}, {dem}. The question already carries the letter of the answer: {Wem?} {Dem Sohn}.') },
  ],
  examples: [
    { text: 'und Gott der HERR wird ihm den Stuhl seines Vaters David geben', gloss: T('And God the Lord will give him the throne of his father David.') },
    { text: 'Also hat Gott die Welt geliebt', gloss: T('Thus God loved the world.') },
    { text: 'Der Mutter gibt das Kind ein Brot.', gloss: T('To the mother the child gives a loaf.') },
  ],
  tables: [
    { caption: T('The four cases'), head: [T('Case'), T('Question'), 'Masc.', T('Role')], rows: [[T('nominative'), 'wer?', 'der Vater', T('who acts')], [T('accusative'), 'wen?', 'den Vater', T('who receives the action')], [T('dative'), 'wem?', 'dem Vater', T('to whom')], [T('genitive'), 'wessen?', 'des Vaters', T('whose')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In "Dem Sohn gibt der Vater das Brot", who gives?'), options: [T('the father'), T('the son'), T('the bread')], answer: 0, explanation: T('{der Vater} is nominative. {dem Sohn} is dative: the son receives.') },
  exercises: [
    { kind: 'fill', prompt: T('Ask the question for {den Vater}: "___ suchst du?" ("Whom are you looking for?").'), answer: 'Wen', hint: T('It has the same last letter as the article {den}.'), explanation: T('The one being looked for is the direct object, accusative.') },
    { kind: 'choose', prompt: T('In {das Haus des Vaters} "the father\'s house", which case is {des Vaters}?'), options: [T('genitive'), T('dative'), T('accusative')], answer: 0, explanation: T('It says whose house it is and answers {wessen?}.') },
    { kind: 'match', prompt: T('Match the question with the case.'), pairs: [{ a: 'wer?', b: T('nominative') }, { a: 'wen?', b: T('accusative') }, { a: 'wem?', b: T('dative') }, { a: 'wessen?', b: T('genitive') }], answer: [0, 1, 2, 3], explanation: T('Asking the right question is a good way to find the case.') },
  ],
};
