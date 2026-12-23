import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Where the adverb goes'),
  subtitle: T('he always prays, he is always here'),
  section: T('The adverb'),
  bibleRef: ['JHN.11.42', '1CO.13.8', 'PHP.4.4'],
  body: C(`The place of the adverb is fairly fixed. Think first about its type.

## Frequency: in the middle

{always}, {often}, {sometimes} and {never} say how frequently something happens. They go before the main verb: {he always prays}.

With {be}, they go after it: {he is always here}. If there is a helping verb, they go after the first one: {I have always wanted it}, {he will never leave}.

## never is already negative

{never} takes a positive verb: {he never sleeps}. Standard English uses one negative, not two, so we do not say {he doesn't never sleep}.

## Manner, place and time: at the end

{he spoke gently}. When there are several, the usual order is manner, place, time: {he taught well there yesterday}. Time can also open the sentence: {Yesterday he taught there}.

## Do not separate verb and object

{She speaks English well}, and not {She speaks well English}.

## still, already, yet

{still} says that something continues: {he is still here}. {already} says that it has happened, perhaps sooner than expected: {he has already come}. {yet}, at the end, goes in negatives and questions: {he has not come yet} "up to now he has not come".`),
  vocab: [
    V('always', 'always', 'at all times'),
    V('often', 'often', 'many times'),
    V('sometimes', 'sometimes', 'now and then'),
    V('never', 'never', 'at no time'),
    V('still', 'still', 'even now, without a stop'),
    V('already', 'already', 'before now'),
    V('yet', 'yet', 'up to now'),
    V('leave', 'leave', 'to go away from'),
    V('fail', 'fail', 'to come to nothing'),
    V('rejoice', 'rejoice', 'to be full of joy'),
  ],
  rules: [
    { n: '1', text: T('Frequency: before the main verb, after {be} and after the first helping verb.') },
    { n: '2', text: T('{never} goes with a positive verb.') },
    { n: '3', text: T('Nothing between verb and object: {She speaks English well}.') },
  ],
  notes: [
    { label: T('alway'), text: T('In Philippians 4:4 the KJV writes {alway}, an older form of {always}. The KJV also puts the adverb in other places: {thou hearest me always} is today {you always hear me}.') },
  ],
  examples: [
    { text: 'And I knew that thou hearest me always', gloss: T('I knew that you hear me every time.') },
    { text: 'Charity never faileth', gloss: T('Love does not come to an end.') },
    { text: 'Rejoice in the Lord alway', gloss: T('Be full of joy in the Lord at all times.') },
    { text: 'He is still here, but he has not eaten yet.', gloss: T('He has not left, and up to now he has had no food.') },
  ],
  tables: [
    { caption: T('The place of always'), head: [T('Verb'), T('Example')], rows: [[T('main verb'), 'he always prays'], ['be', 'he is always here'], [T('one helping verb'), 'he will always pray'], [T('two helping verbs'), 'he has always been loved']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('He always is been here.'), T('He is here never.'), T('He is always here.')], answer: 2, explanation: T('With {be}, the adverb of frequency comes right after the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with one word: "He has not come ___" (up to now he has not come).'), answer: 'yet', hint: T('It goes at the end of a negative.'), explanation: T('In a negative, "not up to now" is {not … yet}; {still} would come before the helping verb.') },
    { kind: 'choose', prompt: T('Where does {often} go in {She reads the Psalms}?'), options: [T('She reads often the Psalms.'), T('She reads the often Psalms.'), T('She often reads the Psalms.')], answer: 2, explanation: T('It goes before the main verb and does not separate {reads} from {the Psalms}.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'always', b: T('at all times') }, { a: 'often', b: T('many times') }, { a: 'sometimes', b: T('now and then') }, { a: 'never', b: T('at no time') }], answer: [0, 1, 2, 3], explanation: T('They go from the most frequent to what does not happen.') },
  ],
};
