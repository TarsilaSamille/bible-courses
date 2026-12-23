import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('This, that, who, which'),
  subtitle: T('αυτός ο άνθρωπος, ποιος;, που'),
  section: T('Pronouns'),
  bibleRef: ['ROM.8.31'],
  body: C(`Here are the words that point, that ask, and that link a sentence to a noun.

## Pointing

{αυτός}, {αυτή}, {αυτό} "this" and {εκείνος}, {εκείνη}, {εκείνο} "that". The noun keeps its article: {αυτός ο άνθρωπος} "this man", {εκείνη η μέρα} "that day". On its own, {αυτός} is also "he".

## Asking

{ποιος}, {ποια}, {ποιο} "who, which": {Ποιος είναι;} "Who is it?", {Ποια πόλη;} "Which city?". {τι} "what" does not change. {πού} "where", {πότε} "when", {πώς} "how", {γιατί} "why", {πόσος} "how much".

{ποιος} also has cases: {Ποιον βλέπεις;} "Whom do you see?".

## Linking

{που} "who, which, that" serves for people and things, and never changes its form: {ο άνθρωπος που ήρθε} "the man who came", {το βιβλίο που διαβάζω} "the book that I am reading".

## An accent decides

{πού}, with an accent, asks "where"; {που}, without one, is "who, that". In the same way {πώς} is "how", and {πως} is "that", after "say" or "know".`),
  vocab: [
    V('αυτός', 'αυτός', 'this; he'),
    V('εκείνος', 'εκείνος', 'that'),
    V('ποιος', 'ποιος', 'who, which'),
    V('τι', 'τι', 'what'),
    V('πού', 'πού', 'where?'),
    V('που', 'που', 'who, which, that'),
    V('πότε', 'πότε', 'when?'),
    V('πώς', 'πώς', 'how?'),
    V('γιατί', 'γιατί', 'why?; because'),
    V('πόσος', 'πόσος', 'how much'),
    V('εναντίον', 'εναντίον', 'against'),
  ],
  rules: [
    { n: '1', text: T('Demonstrative + article + noun: {αυτό το βιβλίο}.') },
    { n: '2', text: T('{ποιος} changes; {τι} and {που} do not.') },
    { n: '3', text: T('{πού} "where?", {που} "who, that".') },
  ],
  notes: [
    { label: T('From τίς to ποιος'), text: T('Ancient Greek asked "who?" with {τίς}. The neuter {τί} "what?" lives on in {τι}; for people one uses {ποιος}.') },
  ],
  examples: [
    { text: 'εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν', translit: 'i o theós ipér imón, tis kath imón', gloss: T('Ancient Greek: If God is for us, who is against us?') },
    { text: 'Ποιος είναι εναντίον μας;', translit: 'pyos íne enandíon mas', gloss: T('Who is against us?') },
    { text: 'Αυτή είναι η γυναίκα που βρήκε το νερό.', translit: 'aftí íne i yinéka pu vríke to neró', gloss: T('This is the woman who found the water.') },
  ],
  tables: [
    { caption: T('Questions'), head: [T('Word'), T('Meaning'), T('Example')], rows: [['ποιος', T('who'), 'Ποιος ήρθε;'], ['τι', T('what'), 'Τι θέλεις;'], ['πού', T('where'), 'Πού μένεις;'], ['πότε', T('when'), 'Πότε θα έρθεις;'], ['πώς', T('how'), 'Πώς σε λένε;'], ['γιατί', T('why'), 'Γιατί φοβάσαι;']] },
  ],
  exercise: { kind: 'choose', prompt: T('"This book" is:'), options: [T('αυτό το βιβλίο'), T('αυτό βιβλίο'), T('αυτός το βιβλίο')], answer: 0, explanation: T('The demonstrative agrees with the noun, and the article stays.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with one word: "Ο φίλος ___ ήρθε χθες είναι εδώ" ("the friend who came yesterday is here").'), answer: 'που', hint: T('Without an accent.'), explanation: T('{που} links the sentence to the noun and does not change.') },
    { kind: 'choose', prompt: T('{Πού είναι ο Πέτρος;} asks:'), options: [T('the place'), T('the reason'), T('the time')], answer: 0, explanation: T('{πού}, with an accent, is "where".') },
    { kind: 'match', prompt: T('Match the question with the answer.'), pairs: [{ a: 'Ποιος ήρθε;', b: 'Ο Παύλος.' }, { a: 'Πού μένεις;', b: 'Στην πόλη.' }, { a: 'Πότε ήρθε;', b: 'Χθες.' }, { a: 'Τι θέλεις;', b: 'Νερό.' }], answer: [0, 1, 2, 3], explanation: T('Each word asks for a kind of answer: person, place, time, thing.') },
  ],
};
