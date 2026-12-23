import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letters and sounds'),
  subtitle: T('niño, llamar, perro, hijo, gente'),
  section: T('Sounds and accents'),
  bibleRef: ['JHN.10.11', 'PSA.23.1'],
  body: C(`Spanish spelling is very regular: when you see a word, you nearly always know how to read it.

## Five clear vowels

{a}, {e}, {i}, {o}, {u} have one short sound each, as in "father", "met", "machine", "more", "rule". The final {o} of {hijo} "son" does not glide into "ow".

## New letters

{ñ} sounds like "ny" in "canyon": {niño} "child". {ll} today sounds the same as {y} almost everywhere: {llamar} "to call". The sound ranges from the "y" of "yes" to a soft "j".

## r and rr

Between vowels, {r} is one light tap, like the "tt" in American "butter": {pero} "but". {rr} is a long trill: {perro} "dog". At the start of a word a single {r} is also trilled: {rey} "king".

## j, g and h

{j} is a strong "h" from the throat: {hijo}. Before {e} and {i}, {g} sounds the same: {gente} "people". The {h} is silent: {hombre} "man".

## b, v, z, c

{b} and {v} share one sound, close to "b": {vida} "life". {z}, and {c} before {e} and {i}, sound like "s" in the Americas and like "th" in "think" in much of Spain: {cielo} "heaven", {corazón} "heart".`),
  vocab: [
    V('niño', 'niño', 'child, boy'),
    V('hijo', 'hijo', 'son'),
    V('hombre', 'hombre', 'man'),
    V('gente', 'gente', 'people'),
    V('rey', 'rey', 'king'),
    V('cielo', 'cielo', 'heaven, sky'),
    V('corazón', 'corazón', 'heart'),
    V('vida', 'vida', 'life'),
    V('perro', 'perro', 'dog'),
    V('llamar', 'llamar', 'to call'),
  ],
  rules: [
    { n: '1', text: T('{b} and {v} sound the same; {h} is silent.') },
    { n: '2', text: T('{r} is trilled at the start of a word; between vowels, only {rr} is trilled.') },
    { n: '3', text: T('{g} before {e} and {i} sounds like {j}.') },
  ],
  notes: [
    { label: T('The silent u'), text: T('In {que}, {qui}, {gue}, {gui} the {u} is silent: {querer} "to want", {guerra} "war". When it must sound, it takes two dots: {vergüenza} "shame".') },
  ],
  examples: [
    { text: 'Yo soy el buen pastor', gloss: T('I am the good shepherd.') },
    { text: 'Jehová es mi pastor', gloss: T('Jehovah is my shepherd.') },
    { text: 'El niño llama al perro.', gloss: T('The boy calls the dog.') },
  ],
  tables: [
    { caption: T('Letters that need attention'), head: [T('Letter'), T('Sound'), T('Example')], rows: [['ñ', T('"ny" in "canyon"'), 'niño'], ['j', T('strong "h" from the throat'), 'hijo'], ['g + e, i', T('same as {j}'), 'gente'], ['h', T('silent'), 'hombre'], ['rr', T('long trill'), 'perro']] },
  ],
  exercise: { kind: 'choose', prompt: T('In which word is the {r} trilled?'), options: [T('pero'), T('rey'), T('cara')], answer: 1, explanation: T('At the start of a word a single {r} is trilled. Between vowels it is a light tap.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "el padre y el ___" ("the father and the son").'), answer: 'hijo', hint: T('The first letter is silent.'), explanation: T('{hijo} starts with a silent {h}, and the {j} is strong and throaty.') },
    { kind: 'choose', prompt: T('In which word does {g} sound like {j}?'), options: [T('gracia'), T('gente'), T('guerra')], answer: 1, explanation: T('{g} sounds like {j} before {e} and {i}. In {guerra} there is a {u} in between, which keeps it hard.') },
    { kind: 'match', prompt: T('Match the word with what it shows.'), pairs: [{ a: 'hombre', b: T('a silent letter') }, { a: 'perro', b: T('a long r') }, { a: 'niño', b: T('the sound "ny"') }, { a: 'cielo', b: T('c that changes sound in Spain') }], answer: [0, 1, 2, 3], explanation: T('{h} is silent, {rr} is trilled, {ñ} is "ny", and {c} before {i} varies by region.') },
  ],
};
