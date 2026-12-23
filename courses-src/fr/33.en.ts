import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Asking questions'),
  subtitle: T('Qui cherches-tu? Où est cet homme?'),
  section: T('Indefinites and questions'),
  bibleRef: ['JHN.20.15', 'JHN.9.12', 'MAT.16.15', 'JHN.21.16'],
  body: C(`French has three ways of asking, from the simplest to the most careful.

## Three ways

With the voice alone, in conversation: {tu viens?} "are you coming?". With {est-ce que} in front and no other change: {est-ce que tu viens?}. With inversion, in writing and careful speech: {viens-tu?}. The Segond uses inversion a great deal.

## Inversion

The pronoun goes after the verb, with a hyphen. Between two vowels a {-t-} is inserted: {parle-t-il?}, {a-t-elle?}. If the subject is a noun, it stays in front and a pronoun repeats it: {Pierre vient-il?}. After words like {où}, the noun itself can follow the verb, with no hyphen: {où est cet homme?}.

## The words

{qui} "who", {que} "what", {où} "where", {quand} "when", {comment} "how", {pourquoi} "why", {combien} "how much, how many". After them comes {est-ce que} or inversion: {où est-ce que tu vas?}, {où vas-tu?}. If {qui} is the subject, the verb follows at once: {qui parle?} "who is speaking?".

After a preposition, {que} becomes {quoi}: {de quoi parles-tu?} "what are you talking about?".

## Which

{quel} agrees: {quel livre}, {quelle voix}, {quels}, {quelles}. It also goes with {être}: {quel est ton nom?} "what is your name?".`),
  vocab: [
    V('comment', 'comment', 'how'),
    V('pourquoi', 'pourquoi', 'why'),
    V('combien', 'combien', 'how much, how many'),
    V('quoi', 'quoi', 'what'),
    V('quel', 'quel', 'which, what'),
    V('parce que', 'parce que', 'because'),
    V('question', 'question', 'question'),
    V('réponse', 'réponse', 'answer'),
    V('oui', 'oui', 'yes'),
    V('non', 'non', 'no'),
  ],
  rules: [
    { n: '1', text: T('Voice, {est-ce que} or inversion: one at a time.') },
    { n: '2', text: T('Verb ending in a vowel + {il}, {elle}, {on}: add {-t-}.') },
    { n: '3', text: T('{quel} agrees with the noun; {quoi} comes after a preposition.') },
  ],
  notes: [
    { label: T('Yes after a no'), text: T('To answer "yes" to a negative question, use {si}, not {oui}: {tu ne viens pas?}, {si, je viens}.') },
  ],
  examples: [
    { text: 'Femme, pourquoi pleures-tu? Qui cherches-tu?', gloss: T('Woman, why are you weeping? Whom are you looking for?') },
    { text: 'Où est cet homme?', gloss: T('Where is that man?') },
    { text: 'qui dites-vous que je suis?', gloss: T('Who do you say that I am?') },
    { text: 'Simon, fils de Jonas, m’aimes-tu?', gloss: T('Simon, son of Jonah, do you love me?') },
  ],
  tables: [
    { caption: T('The same question'), head: [T('Way'), T('Yes or no'), T('With a word')], rows: [[T('voice'), 'Tu viens?', 'Tu vas où?'], ['est-ce que', 'Est-ce que tu viens?', 'Où est-ce que tu vas?'], [T('inversion'), 'Viens-tu?', 'Où vas-tu?']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which question is well formed?'), options: [T('Où est-ce que tu vas?'), T('Où est-ce que vas-tu?'), T('Où tu vas-tu?')], answer: 0, explanation: T('With {est-ce que}, the order stays normal. It is not combined with inversion.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Marie, ___ pleures-tu?" ("Mary, why are you weeping?").'), answer: 'pourquoi', hint: T('It asks for the cause.'), explanation: T('{pourquoi} asks for the cause, and the answer often begins with {parce que}.') },
    { kind: 'choose', prompt: T('"Does he speak?", with inversion, is:'), options: [T('Parle-t-il?'), T('Parle-il?'), T('Parles-il?')], answer: 0, explanation: T('The verb ends in a vowel and the pronoun begins with one: {-t-} is inserted.') },
    { kind: 'match', prompt: T('Match the question with the answer.'), pairs: [{ a: 'Où est-il?', b: 'À Jérusalem' }, { a: 'Quand vient-il?', b: 'Demain' }, { a: 'Qui parle?', b: 'Pierre' }, { a: 'Combien de fils a-t-il?', b: 'Deux' }], answer: [0, 1, 2, 3], explanation: T('{où} asks for a place, {quand} a time, {qui} a person and {combien} a number.') },
  ],
};
