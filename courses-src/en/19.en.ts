import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('How adverbs are formed'),
  subtitle: T('quick, quickly; good, well; hard, hardly'),
  section: T('The adverb'),
  bibleRef: ['JHN.13.27', 'MAT.26.75', 'MAT.19.23'],
  body: C(`An adjective describes a noun: {a quick answer}. An adverb says how the action happens: {he answered quickly} "in little time".

## The rule: -ly

{quick}, {quickly}; {bitter}, {bitterly} "with great sorrow". Consonant + {y} becomes {-ily}: {happy}, {happily}. The ending consonant + {le} becomes {-ly}: {gentle}, {gently} "softly, with care".

## Without -ly

{fast}, {hard}, {early} and {late} serve as adjectives and as adverbs: {a hard stone}, {he works hard} "with much effort".

The adverb of {good} is {well}: {she sings well}.

## Watch the meaning

{hardly} is not the adverb of {hard}: it means "almost not". {he hardly slept} is "he had almost no sleep". {lately} is "in recent times".

{friendly} and {lovely} end in {-ly}, but they are adjectives: {a friendly man}.

## After be, feel, look

These verbs describe the subject, so they take an adjective: {he is happy}, {she looks sad} "her face shows sorrow", {it feels good}.`),
  vocab: [
    V('quickly', 'quickly', 'in little time'),
    V('bitterly', 'bitterly', 'with great sorrow'),
    V('gently', 'gently', 'softly, with care'),
    V('well', 'well', 'in a good way'),
    V('fast', 'fast', 'at high speed'),
    V('hard', 'hard', 'not soft; with much effort'),
    V('hardly', 'hardly', 'almost not'),
    V('early', 'early', 'before the usual time'),
    V('late', 'late', 'after the usual time'),
    V('friendly', 'friendly', 'kind, like a friend'),
    V('quick', 'quick', 'done in little time'),
  ],
  rules: [
    { n: '1', text: T('Adjective + {-ly}; consonant + {y} becomes {-ily}.') },
    { n: '2', text: T('{good} has the adverb {well}; {fast}, {hard}, {early}, {late} do not change.') },
    { n: '3', text: T('After {be}, {look} and {feel}, an adjective.') },
  ],
  notes: [
    { label: T('hardly in the KJV'), text: T('In Matthew 19:23, {hardly} has its older meaning, "with difficulty": {a rich man shall hardly enter}. In today\'s conversation, {hardly} is understood as "almost not".') },
  ],
  examples: [
    { text: 'That thou doest, do quickly', gloss: T('Do at once what you are going to do.') },
    { text: 'And he went out, and wept bitterly', gloss: T('He went outside and cried with great sorrow.') },
    { text: 'a rich man shall hardly enter into the kingdom of heaven', gloss: T('it will be difficult for a rich man to enter the kingdom of heaven') },
    { text: 'She sings well and speaks gently.', gloss: T('Her singing is good and her voice is soft.') },
  ],
  tables: [
    { caption: T('From adjective to adverb'), head: [T('Adjective'), T('Adverb'), T('Change')], rows: [['quick', 'quickly', '+ ly'], ['happy', 'happily', 'y → ily'], ['gentle', 'gently', 'le → ly'], ['fast', 'fast', T('none')], ['good', 'well', T('another word')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{He hardly slept} means that he:'), options: [T('slept deeply'), T('had almost no sleep'), T('slept on the hard floor')], answer: 1, explanation: T('{hardly} is "almost not" and does not have the meaning of {hard}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the adverb of {good}: "She teaches ___".'), answer: 'well', hint: T('It is irregular, with no -ly.'), explanation: T('{good} describes a noun; for the action use {well}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('She looks happily.'), T('She looks happy.'), T('She looks happiness.')], answer: 1, explanation: T('{look}, meaning "seem", describes the subject and takes an adjective.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'hard', b: T('with much effort') }, { a: 'hardly', b: T('almost not') }, { a: 'late', b: T('after the usual time') }, { a: 'lately', b: T('in recent times') }], answer: [0, 1, 2, 3], explanation: T('With {hard} and {late}, {-ly} creates another meaning.') },
  ],
};
