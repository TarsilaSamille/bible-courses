import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The progressive and the future'),
  subtitle: T('he is teaching, he will come, we are going to pray'),
  section: T('The verb'),
  bibleRef: ['LUK.13.10', 'JHN.14.3', 'JHN.1.38', 'JHN.11.23'],
  body: C(`The progressive shows an action in progress. It is formed with {be} + verb in {-ing}.

## Now

{he is teaching} "at this moment". Compare the present simple: {he teaches} "that is what he does in general". So for this very moment we ask {What are you looking for?} rather than "What do you look for?".

## In the past

{was} or {were} + {-ing} sets the scene: {he was praying when they came} "they came in the middle of his prayer".

## Verbs that stay simple

Verbs of state, such as {know}, {believe}, {love} and {need}, do not usually go into the progressive: {I know him}, not {I am knowing him}.

## The future

{will} + base form is for a promise, a prediction and a decision made on the spot: {I will come again} "I promise to return". Short form: {I'll}. Negative: {will not}, {won't}.

{be going to} + base form speaks of a plan or of something that already gives signs: {we are going to pray} "that is our plan".

The progressive also serves for what is already arranged: {they are coming tomorrow}.`),
  vocab: [
    V('look for', 'look for', 'to try to find'),
    V('seek', 'seek', 'to look for'),
    V('need', 'need', 'to require'),
    V('again', 'again', 'one more time'),
    V('tomorrow', 'tomorrow', 'the day after today'),
    V('now', 'now', 'at this moment'),
    V('prepare', 'prepare', 'to make ready'),
    V('place', 'place', 'spot, position'),
    V('promise', 'promise', 'word given that one will do something'),
    V('rise', 'rise', 'to get up; to come back to life'),
  ],
  rules: [
    { n: '1', text: T('In progress: {be} + {-ing}.') },
    { n: '2', text: T('Promise or decision on the spot: {will}. Plan: {be going to}.') },
    { n: '3', text: T('Verbs of state ({know}, {believe}) usually stay in the simple form.') },
  ],
  notes: [
    { label: T('The present simple in the KJV'), text: T('In 1611 the progressive was less used. {What seek ye?} (John 1:38) would be today {What are you looking for?}. {ye} is "you" for several people.') },
  ],
  examples: [
    { text: 'I will come again, and receive you unto myself', gloss: T('I promise to return and take you to be with me.') },
    { text: 'And he was teaching in one of the synagogues on the sabbath', gloss: T('On the day of rest he was giving a lesson in a synagogue.') },
    { text: 'Thy brother shall rise again', gloss: T('Your brother will live again.') },
    { text: 'We are going to read the Psalm tonight.', gloss: T('Our plan is to read the Psalm this evening.') },
  ],
  tables: [
    { caption: T('Simple and progressive'), head: [T('Tense'), T('Simple'), T('Progressive')], rows: [[T('present'), 'he prays', 'he is praying'], [T('past'), 'he prayed', 'he was praying'], [T('future'), 'he will pray', 'he will be praying']] },
  ],
  exercise: { kind: 'choose', prompt: T('What do you say of someone who prays at this moment?'), options: [T('He is praying.'), T('He prays every day.'), T('He praying now.')], answer: 0, explanation: T('An action in progress takes {be} + {-ing}, and {be} cannot be left out.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the right form of {teach}: "He was ___ when we came" (action in progress).'), answer: 'teaching', hint: T('An action in progress in the past.'), explanation: T('{was} + {-ing} shows the action that was already going on.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('I know the truth.'), T('I am knowing the truth.'), T('I am know the truth.')], answer: 0, explanation: T('{know} is a verb of state and stays in the simple form.') },
    { kind: 'match', prompt: T('Match the sentence with the idea.'), pairs: [{ a: 'I will help you, I promise.', b: T('promise') }, { a: 'He is going to buy a house next year.', b: T('plan') }, { a: 'He was sleeping.', b: T('past action in progress') }, { a: 'He sleeps here every night.', b: T('habit') }], answer: [0, 1, 2, 3], explanation: T('{will} promises, {going to} plans, {was} + {-ing} describes, and the present simple speaks of what is repeated.') },
  ],
};
