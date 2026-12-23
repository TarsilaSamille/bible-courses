import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letters and sounds'),
  subtitle: T('jour, roi, eau, paix'),
  section: T('Sounds and spelling'),
  bibleRef: ['GEN.1.5', 'PSA.23.1'],
  body: C(`French uses the same 26 letters as English. What changes is the sound, and several letters at the end of a word are not read.

## The end of the word

As a rule the last consonant is silent: {nuit} "night" ends in the sound of {i}. But {c}, {f}, {l} and {r} are often heard: {avec} "with", {ciel} "heaven", {mer} "sea".

A final {-e} without an accent is silent too, but it makes the consonant before it heard: in {grand} "big" the {d} is silent; in the feminine {grande} it is heard.

## Groups of vowels

{ou} sounds like "oo" in "food": {jour} "day". {oi} sounds like "wa": {roi} "king". {eau} and {au} sound like "oh": {eau} "water". {ai} usually sounds like the "e" of "bet": {paix} "peace".

{u} on its own is new: say "ee" with your lips rounded as for "oo", as in {lune} "moon".

## Nasal vowels

A vowel + {n} or {m} at the end of a syllable also comes out through the nose, and the {n} is not said separately: {bon} "good", {enfant} "child". Before a vowel or {nn}, the vowel is an ordinary one: {bonne} "good" in the feminine.

## The r and the stress

The {r} is made at the back of the throat, not with the tip of the tongue. The stress falls at the end of the word or of the group of words.`),
  vocab: [
    V('jour', 'jour', 'day'),
    V('nuit', 'nuit', 'night'),
    V('roi', 'roi', 'king'),
    V('eau', 'eau', 'water'),
    V('paix', 'paix', 'peace'),
    V('ciel', 'ciel', 'heaven, sky'),
    V('mer', 'mer', 'sea'),
    V('lune', 'lune', 'moon'),
    V('enfant', 'enfant', 'child'),
    V('bon', 'bon', 'good'),
    V('avec', 'avec', 'with'),
  ],
  rules: [
    { n: '1', text: T('Final consonant: usually silent. {c}, {f}, {l} and {r} are often heard.') },
    { n: '2', text: T('{ou}, {oi}, {eau} and {ai} are fixed groups: read the whole group.') },
    { n: '3', text: T('Vowel + {n} or {m} at the end of a syllable: nasal vowel.') },
  ],
  notes: [
    { label: T('A special word'), text: T('In {fils} "son" the opposite of what you expect happens: the {l} is silent and the final {s} is heard.') },
  ],
  examples: [
    { text: 'Dieu appela la lumière jour', gloss: T('God called the light day.') },
    { text: 'L’Éternel est mon berger', gloss: T('The Eternal is my shepherd.') },
    { text: 'Le roi est bon.', gloss: T('The king is good.') },
  ],
  tables: [
    { caption: T('Groups of vowels'), head: [T('Spelling'), T('Sound'), T('Example')], rows: [['ou', T('"oo" in "food"'), 'jour'], ['oi', T('"wa"'), 'roi'], ['eau, au', T('"oh"'), 'eau'], ['ai', T('"e" in "bet"'), 'paix'], ['u', T('"ee" with rounded lips'), 'lune']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which letter of {nuit} is silent?'), options: [T('the n'), T('the t'), T('the i')], answer: 1, explanation: T('The last consonant is usually silent, and {t} is one of those that most often disappear in speech.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Le ___ est bon" ("the king is good").'), answer: 'roi', hint: T('The vowel sounds like "wa".'), explanation: T('The sound "wa" is written {oi}.') },
    { kind: 'choose', prompt: T('Which of these words has a nasal vowel?'), options: [T('bonne'), T('bon'), T('lune')], answer: 1, explanation: T('In {bon}, the {n} closes the syllable. In {bonne} and {lune}, the {n} is pronounced and the vowel is ordinary.') },
    { kind: 'match', prompt: T('Match the spelling with the sound.'), pairs: [{ a: 'ou', b: T('"oo" in "food"') }, { a: 'oi', b: T('"wa"') }, { a: 'eau', b: T('"oh"') }, { a: 'ai', b: T('"e" in "bet"') }], answer: [0, 1, 2, 3], explanation: T('Each group of letters is read as one, as in {jour}, {roi}, {eau} and {paix}.') },
  ],
};
