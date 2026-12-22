import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Reading: John 1:1-5'),
  subtitle: T('Nel principio era la Parola'),
  section: T('The past and reading'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Five verses with verbs you have met or nearly met.

## Verse 1

{Nel principio} "in the beginning": {nel} is {in} + {il}. {era} "was" is the past of duration of {essere}: it does not report an event, it describes what already existed. {la Parola} is feminine and, in these verses, so is everything that refers to it.

## Verse 3

{Ogni cosa è stata fatta per mezzo di lei}: {ogni cosa} "every thing" is feminine singular, hence {stata fatta}. {per mezzo di lei} "through her" looks back to {la Parola}. {lei} is literally "her", where English says "him" or "it".

## Verse 5

{splende} "shines" is in the present: the light keeps shining. {l’hanno sopraffatta} "have overcome it": the {l’} is {la}, the light, and the participle agrees with it in {-a}.`),
  vocab: [
    V('principio', 'principio', 'beginning'),
    V('ogni', 'ogni', 'every'),
    V('cosa', 'cosa', 'thing'),
    V('mezzo', 'mezzo', 'means'),
    V('senza', 'senza', 'without'),
    V('neppure', 'neppure', 'not even'),
    V('splendere', 'splendere', 'to shine'),
    V('tenebre', 'tenebra', 'darkness'),
    V('uomini', 'uomo', 'men'),
  ],
  rules: [
    { n: '1', text: T('{nel} = {in} + {il}; {nelle} = {in} + {le}.') },
    { n: '2', text: T('{era} describes a state that was going on.') },
    { n: '3', text: T('The pronoun follows the gender of the word: {la Parola}, {lei}.') },
  ],
  notes: [
    { label: T('Ogni'), text: T('{ogni} always takes the singular: {ogni cosa}, {ogni giorno}, {ogni uomo}.') },
  ],
  examples: [
    { text: 'Nel principio era la Parola', gloss: T('In the beginning was the Word.') },
    { text: 'In lei era la vita, e la vita era la luce degli uomini.', gloss: T('In it was life, and the life was the light of men.') },
    { text: 'e le tenebre non l’hanno sopraffatta', gloss: T('And the darkness has not overcome it.') },
  ],
  tables: [
    { caption: T('What is feminine in the text'), head: [T('Word'), T('What shows it')], rows: [['la Parola', 'in lei, per mezzo di lei'], ['ogni cosa', 'è stata fatta'], ['la luce', 'l’hanno sopraffatta']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why {fatta} and not {fatto} in {ogni cosa è stata fatta}?'), options: [T('it agrees with {cosa}, feminine'), T('it agrees with {Dio}'), T('it is plural')], answer: 0, explanation: T('With {essere}, the participle follows the subject.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "La luce splende ___ tenebre".'), answer: 'nelle', hint: T('in + le'), explanation: T('{tenebre} is feminine plural, so {in} + {le} = {nelle}.') },
    { kind: 'choose', prompt: T('{era} in John 1:1 shows:'), options: [T('something that already existed'), T('something that happened once'), T('something that will exist')], answer: 0, explanation: T('It is the imperfect, the tense of what was going on.') },
    { kind: 'match', prompt: T('Match the Italian with its meaning.'), pairs: [{ a: 'senza', b: T('without') }, { a: 'neppure', b: T('not even') }, { a: 'per mezzo di', b: T('through') }, { a: 'ogni', b: T('every') }], answer: [0, 1, 2, 3], explanation: T('With these four, the whole of verse 3 opens up.') },
  ],
};
