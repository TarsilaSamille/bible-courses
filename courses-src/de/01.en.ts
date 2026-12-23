import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letters and sounds'),
  subtitle: T('das Licht, die Liebe, schön'),
  section: T('First steps'),
  bibleRef: ['JHN.8.12', 'JHN.1.1'],
  body: C(`German uses our alphabet plus four letters: {ä}, {ö}, {ü} and {ß}. Spelling is quite regular: once you know the sounds, you can read almost anything aloud.

## Misleading consonants

{w} sounds like "v": {Wort} "word". {v} usually sounds like "f": {Vater} "father". {z} sounds like "ts": {Zeit} "time". {j} sounds like the "y" of "yes": {ja} "yes". Before a vowel, {s} sounds like "z": {Sohn} "son".

## Vowel pairs

{ei} sounds like "eye": {mein} "my". {ie} is a long "ee": {Liebe} "love". {eu} and {äu} sound like "oy": {neu} "new".

## Vowels with two dots

{ä} is like the "e" of "bed". For the {ö} of {schön} "beautiful", say "ay" with rounded lips. For the {ü} of {Tür} "door", say "ee" with rounded lips.

## ch, sch, st, sp

After {a}, {o}, {u}, the {ch} scrapes at the back of the throat: {Nacht} "night". After {e} and {i} it is soft, at the front of the mouth: {ich} "I", {Licht} "light". {sch} sounds like "sh". At the start of a word {st} and {sp} sound like "sht" and "shp": {Stern} "star".`),
  vocab: [
    V('das Wort', 'Wort', 'word'),
    V('der Vater', 'Vater', 'father'),
    V('die Zeit', 'Zeit', 'time'),
    V('der Sohn', 'Sohn', 'son'),
    V('die Liebe', 'Liebe', 'love'),
    V('das Licht', 'Licht', 'light'),
    V('die Nacht', 'Nacht', 'night'),
    V('die Tür', 'Tür', 'door'),
    V('der Stern', 'Stern', 'star'),
    V('schön', 'schön', 'beautiful'),
    V('neu', 'neu', 'new'),
  ],
  rules: [
    { n: '1', text: T('{w} sounds like "v", {v} usually like "f", {z} like "ts".') },
    { n: '2', text: T('{ei} sounds like "eye" and {ie} like a long "ee".') },
    { n: '3', text: T('At the end of a word {b}, {d}, {g} sound like "p", "t", "k": {und} "and", {Tag} "day". Exceptions: in {-ng} no "k" is heard, and {-ig} usually sounds as in {ich}.') },
  ],
  notes: [
    { label: T('Where the stress falls'), text: T('In simple German words the stress usually falls on the first syllable: VAter, HIMmel "heaven". Words taken from other languages may differ: MuSIK "music".') },
  ],
  examples: [
    { text: 'Ich bin das Licht der Welt', gloss: T('I am the light of the world.') },
    { text: 'Im Anfang war das Wort', gloss: T('In the beginning was the Word.') },
    { text: 'Die Nacht ist schön.', gloss: T('The night is beautiful.') },
  ],
  tables: [
    { caption: T('Letters and sounds'), head: [T('Spelling'), T('Approximate sound'), T('Example')], rows: [['w', T('v'), 'Wort'], ['v', 'f', 'Vater'], ['z', 'ts', 'Zeit'], ['ei', T('as in "my"'), 'mein'], ['ie', T('long "ee"'), 'Liebe'], ['eu, äu', T('oy'), 'neu'], ['sch', T('sh'), 'schön'], ['ß', T('s of "sun"'), 'groß']] },
  ],
  exercise: { kind: 'choose', prompt: T('What sound does the {w} of {Wort} have?'), options: [T('w of "water"'), T('v of "very"'), T('f of "faith"')], answer: 1, explanation: T('German {w} sounds like "v". The letter that usually sounds like "f" is {v}, as in {Vater}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ich bin das ___ der Welt" ("I am the light of the world").'), answer: 'Licht', hint: T('It has the soft {ch}, as in {ich}.'), explanation: T('{Licht} is "light". The {ch} comes after {i}, so it is soft.') },
    { kind: 'choose', prompt: T('In which word does {ch} scrape at the back of the throat?'), options: [T('Licht'), T('Nacht'), T('ich')], answer: 1, explanation: T('After {a}, {o}, {u} the {ch} comes from the throat; after {i} it is soft.') },
    { kind: 'match', prompt: T('Match the spelling with the sound.'), pairs: [{ a: 'ei', b: T('"y" of "my"') }, { a: 'ie', b: T('long "ee"') }, { a: 'eu', b: T('"oy" of "boy"') }, { a: 'z', b: T('"ts"') }], answer: [0, 1, 2, 3], explanation: T('For {ei} and {ie}, use the English name of the second letter: {ei} sounds like "I", {ie} sounds like "E".') },
  ],
};
