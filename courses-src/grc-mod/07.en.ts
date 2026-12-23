import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The object: the accusative'),
  subtitle: T('βλέπω τον κόσμο'),
  section: T('Noun and article'),
  bibleRef: ['JHN.3.16'],
  body: C(`A Greek noun changes its form according to its role in the sentence. Each form is called a case. So far we have used the nominative, the case of the one who acts. The one that receives the action goes into the accusative.

## The article

{ο} becomes {τον} (ton), {η} becomes {την} (tin), {το} does not change. In the plural: {τους} (tus), {τις} (tis), {τα}.

## Masculine nouns

In the singular they lose {-ς}: {ο κόσμος}, {τον κόσμο} (ton kózmo) "the world"; {ο πατέρας}, {τον πατέρα} (ton patéra). In the plural, {-οι} becomes {-ους}: {τους φίλους} (tus fílus) "the friends".

## Feminine and neuter

The noun does not change; in the feminine only the article tells you: {βλέπω τη μητέρα} (vlépo ti mitéra) "I see the mother", {βλέπω τις μητέρες}.

## Who loves whom

{Ο Πέτρος αγαπάει τον Παύλο} (o pétros aghapái ton pávlo) "Peter loves Paul". The endings show the roles, even if the order changes.

## After a preposition

The common prepositions take the accusative. {σε} (se) "in, at, to" joins the article: {στον κόσμο} (ston kózmo) "in the world", {στο σπίτι} (sto spíti) "at home".`),
  vocab: [
    V('κόσμος', 'κόσμος', 'world (kózmos)'),
    V('γιος', 'γιος', 'son (yos)'),
    V('κόρη', 'κόρη', 'daughter (kóri)'),
    V('νερό', 'νερό', 'water (neró)'),
    V('εκκλησία', 'εκκλησία', 'church (eklisía)'),
    V('καρδιά', 'καρδιά', 'heart (kardhyá)'),
    V('σε', 'σε', 'in, at, to (se)'),
    V('δίνω', 'δίνω', 'to give (dhíno)'),
    V('βρίσκω', 'βρίσκω', 'to find (vrísko)'),
    V('ψάχνω', 'ψάχνω', 'to look for (psákhno)'),
  ],
  rules: [
    { n: '1', text: T('Accusative articles: {τον}, {την}, {το}; {τους}, {τις}, {τα}.') },
    { n: '2', text: T('A masculine singular loses {-ς}: {ο φίλος}, {τον φίλο}.') },
    { n: '3', text: T('{σε} joins the article: {στον}, {στην}, {στο}, {στους}, {στις}, {στα}.') },
  ],
  notes: [
    { label: T('The ν that comes and goes'), text: T('{την} loses its {ν} before many consonants: {τη μητέρα}, {τη ζωή}. It stays before a vowel and before {κ}, {π}, {τ}, {ξ}, {ψ}: {την αγάπη}, {την καρδιά}. In {τον} current spelling usually keeps the {ν}.') },
  ],
  examples: [
    { text: 'Ο Θεός αγαπάει τον κόσμο.', translit: 'o theós aghapái ton kózmo', gloss: T('God loves the world.') },
    { text: 'ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'ighápisen o theós ton kózmon', gloss: T('Ancient Greek, with ν at the end of the noun: God loved the world.') },
    { text: 'Η γυναίκα βρίσκει τους μαθητές στο σπίτι.', translit: 'i yinéka vríski tus mathités sto spíti', gloss: T('The woman finds the disciples at home.') },
  ],
  tables: [
    { caption: T('Who acts and who receives'), head: [T('Noun'), T('Nominative'), T('Accusative')], rows: [[T('friend'), 'ο φίλος', 'τον φίλο'], [T('father'), 'ο πατέρας', 'τον πατέρα'], [T('sister'), 'η αδελφή', 'την αδελφή'], [T('book'), 'το βιβλίο', 'το βιβλίο'], [T('friends'), 'οι φίλοι', 'τους φίλους'], [T('fathers'), 'οι πατέρες', 'τους πατέρες'], [T('sisters'), 'οι αδελφές', 'τις αδελφές']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I see the brother" is:'), options: [T('Βλέπω ο αδελφός.'), T('Βλέπω τον αδελφό.'), T('Βλέπω τον αδελφός.')], answer: 1, explanation: T('The one who is seen goes into the accusative: {ο} becomes {τον} and {-ς} drops.') },
  exercises: [
    { kind: 'fill', prompt: T('Join {σε} + {τον}: "___ ουρανό" ("in heaven").'), answer: 'στον', hint: T('A single word of four letters.'), explanation: T('{σε} loses its {ε} and attaches to the article.') },
    { kind: 'choose', prompt: T('In {Τον Πέτρο αγαπάει ο Παύλος}, who loves?'), options: [T('Peter'), T('Paul'), T('both')], answer: 1, explanation: T('{ο Παύλος} is nominative and {τον Πέτρο} accusative. The order does not change the roles.') },
    { kind: 'match', prompt: T('Match the nominative with the accusative.'), pairs: [{ a: 'ο γιος', b: 'τον γιο' }, { a: 'οι φίλοι', b: 'τους φίλους' }, { a: 'η κόρη', b: 'την κόρη' }, { a: 'οι μητέρες', b: 'τις μητέρες' }], answer: [0, 1, 2, 3], explanation: T('The article changes in all of these, and the masculine noun changes too.') },
  ],
};
