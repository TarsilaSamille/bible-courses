import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('The cases: whose, and whom you call'),
  subtitle: T('του κόσμου, της ζωής, Κύριε!'),
  section: T('The cases'),
  bibleRef: ['JHN.8.12'],
  body: C(`Today's Greek has four cases. We have seen two: the nominative, for the one who acts, and the accusative, for the object and after prepositions. Two are left.

## The genitive: whose

The article is {του}, {της}, {του} in the singular and {των} in the plural. Masculines in {-ος} and neuters in {-ο} make {-ου}: {του κόσμου} "of the world", {του βιβλίου} "of the book". Feminines gain {-ς}: {της ζωής} "of life", {της εκκλησίας}. Masculines in {-ας} and {-ης} lose {-ς}: {του πατέρα}, {του μαθητή}. Neuters in {-ί} make {-ιού}: {του παιδιού}.

In the plural the ending is {-ων}: {των μαθητών} "of the disciples", {των παιδιών}.

## The stress moves

In many nouns stressed on the third syllable from the end it moves forward: {ο άνθρωπος}, {του ανθρώπου}, {των ανθρώπων}.

## The vocative: calling

{-ος} usually becomes {-ε}: {Κύριε!} "Lord!", {Πέτρε!}, {φίλε!}. The other masculines just lose {-ς}: {Πατέρα!}. Feminines and neuters do not change: {Μαρία!}

## Giving to someone

"To someone" is {σε} with the accusative: {Δίνω το ψωμί στον Πέτρο} "I give the bread to Peter".`),
  vocab: [
    V('φωνή', 'φωνή', 'voice'),
    V('βασιλεία', 'βασιλεία', 'kingdom'),
    V('πόδι', 'πόδι', 'foot'),
    V('λόγια', 'λόγος', 'words'),
    V('αρνί', 'αρνί', 'lamb'),
    V('Χριστός', 'Χριστός', 'Christ'),
    V('μέλλον', 'μέλλον', 'future'),
    V('δόξα', 'δόξα', 'glory'),
    V('εντάξει', 'εντάξει', 'all right'),
    V('Κύριε', 'κύριος', 'Lord!, when calling'),
  ],
  rules: [
    { n: '1', text: T('Genitive singular: {-ου} for masculines in {-ος} and neuters in {-ο}; an extra {-ς} in the feminine; no {-ς} for {-ας} and {-ης}.') },
    { n: '2', text: T('Genitive plural: {των} + {-ων}.') },
    { n: '3', text: T('For calling: {-ος} usually becomes {-ε}, {Κύριε!}.') },
  ],
  notes: [
    { label: T('What is left of the dative'), text: T('The ancient dative lives on in set phrases: {εντάξει} "all right", literally "in order", and {δόξα τω Θεώ} "glory to God, thank God".') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου', translit: 'eghó imi to fos tu kózmu', gloss: T('Ancient Greek: I am the light of the world.') },
    { text: 'Εγώ είμαι το φως του κόσμου.', translit: 'eghó íme to fos tu kózmu', gloss: T('Today\'s Greek, with the same genitive: I am the light of the world.') },
    { text: 'Κύριε, ακούμε τη φωνή σου.', translit: 'kírie, akúme ti foní su', gloss: T('Lord, we hear your voice.') },
  ],
  tables: [
    { caption: T('The four cases in the singular'), head: [T('Case'), 'φίλος', 'πατέρας', 'ζωή', 'παιδί'], rows: [[T('nominative'), 'ο φίλος', 'ο πατέρας', 'η ζωή', 'το παιδί'], [T('genitive'), 'του φίλου', 'του πατέρα', 'της ζωής', 'του παιδιού'], [T('accusative'), 'τον φίλο', 'τον πατέρα', 'τη ζωή', 'το παιδί'], [T('vocative'), 'φίλε', 'πατέρα', 'ζωή', 'παιδί']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The disciple\'s book" is:'), options: [T('το βιβλίο του μαθητή'), T('το βιβλίο ο μαθητής'), T('το βιβλίο τον μαθητή')], answer: 0, explanation: T('The owner goes into the genitive: {του}, and a noun in {-ης} loses {-ς}.') },
  exercises: [
    { kind: 'fill', prompt: T('Genitive of {η αγάπη}: "ο Θεός της ___" ("the God of love").'), answer: 'αγάπης', hint: T('The feminine gains one letter.'), explanation: T('Feminine genitive: {της} and {-ς} at the end.') },
    { kind: 'choose', prompt: T('To call {ο Παύλος}, you say:'), options: [T('Παύλε!'), T('Παύλος!'), T('Παύλου!')], answer: 0, explanation: T('In the vocative {-ος} becomes {-ε}, and the article disappears.') },
    { kind: 'match', prompt: T('Match the nominative with the genitive.'), pairs: [{ a: 'ο κόσμος', b: 'του κόσμου' }, { a: 'η εκκλησία', b: 'της εκκλησίας' }, { a: 'το παιδί', b: 'του παιδιού' }, { a: 'οι άνθρωποι', b: 'των ανθρώπων' }], answer: [0, 1, 2, 3], explanation: T('The article already tells gender and number: {του}, {της} or {των}.') },
  ],
};
