import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Articles and plural'),
  subtitle: T('a word, an hour, the words'),
  section: T('Noun and article'),
  bibleRef: ['GEN.1.4', 'JHN.1.6', 'LUK.15.4'],
  body: C(`English nouns have no grammatical gender. {the} serves for everything: {the book}, {the house}, {the books}.

## a or an

For one thing that is not yet known, use {a} or {an}. Use {a} before a consonant sound: {a word}. Use {an} before a vowel sound: {an angel}.

What counts is the sound, not the letter. The {h} of {hour} is silent, so we say {an hour}. {university} starts with the sound of {you}, so we say {a university}.

## Known or new

{a} and {an} introduce something new: {a man came} "some man, not yet known". {the} speaks of what is already known: {the man spoke} "that same man".

## The plural

As a rule, add {-s}: {word}, {words}. After {s}, {x}, {z}, {ch} and {sh}, add {-es}: {church}, {churches}. Consonant + {y} becomes {-ies}: {city}, {cities}. Vowel + {y} just takes {-s}: {day}, {days}.

{a} and {an} do not go with a plural. For a few books not yet known, say {some books}.`),
  vocab: [
    V('word', 'word', 'unit of speech or writing'),
    V('book', 'book', 'written pages bound together'),
    V('house', 'house', 'building where people live'),
    V('man', 'man', 'adult male person'),
    V('light', 'light', 'what lets us see'),
    V('day', 'day', '24 hours, or the time of light'),
    V('hour', 'hour', 'sixty minutes'),
    V('city', 'city', 'large town'),
    V('church', 'church', 'Christian community or its building'),
    V('angel', 'angel', 'messenger of God'),
  ],
  rules: [
    { n: '1', text: T('{the} does not change: it serves singular and plural.') },
    { n: '2', text: T('{a} before a consonant sound, {an} before a vowel sound, and only in the singular.') },
    { n: '3', text: T('Plural: {-s}; {-es} after {s}, {x}, {z}, {ch}, {sh}; consonant + {y} becomes {-ies}.') },
  ],
  notes: [
    { label: T('The older English of the KJV'), text: T('In the King James Bible (KJV), of 1611, you will find {an hundred} and {an house}. Today we say {a hundred} "100" and {a house} "a home", because this {h} is pronounced.') },
  ],
  examples: [
    { text: 'And God saw the light, that it was good', gloss: T('God looked at the light and saw that it was good.') },
    { text: 'There was a man sent from God, whose name was John', gloss: T('God sent a man called John.') },
    { text: 'having an hundred sheep', gloss: T('who has a hundred sheep') },
    { text: 'The books are in the house.', gloss: T('The books we know about are inside the house.') },
  ],
  tables: [
    { caption: T('The regular plural'), head: [T('Ending'), 'Singular', 'Plural'], rows: [[T('general'), 'word', 'words'], ['s, x, z, ch, sh', 'church', 'churches'], [T('consonant + y'), 'city', 'cities'], [T('vowel + y'), 'day', 'days']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which one is right?'), options: [T('a hour'), T('an hour'), T('an university')], answer: 1, explanation: T('The {h} of {hour} is silent, so the word starts with a vowel sound. {university} starts with a consonant sound and takes {a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {city} in the plural: "two ___".'), answer: 'cities', hint: T('It ends in consonant + y.'), explanation: T('Consonant + {y} becomes {-ies}: {city}, {cities}.') },
    { kind: 'choose', prompt: T('Which sentence speaks of a man not yet introduced?'), options: [T('The man came.'), T('A man came.'), T('The men came.')], answer: 1, explanation: T('{a} introduces something new; {the} points to what is already known.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'church', b: 'churches' }, { a: 'body', b: 'bodies' }, { a: 'day', b: 'days' }, { a: 'box', b: 'boxes' }], answer: [0, 1, 2, 3], explanation: T('{ch} and {x} take {-es}, {body} changes {y} to {-ies}, and {day} has a vowel before the {y}.') },
  ],
};
