import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Alphabet and pronunciation'),
  subtitle: T('lux, pax, cælum, agnus'),
  section: T('Alphabet and pronunciation'),
  bibleRef: ['GEN.1.3', 'LUK.2.14'],
  body: C(`Latin is written with our alphabet. This edition of the Vulgate, the Latin Bible, joins {ae} into {æ} and {oe} into {œ}, and writes {j} where other books put {i}: {Jesus} or {Iesus}.

## Two ways of reading

There is the Church pronunciation, close to Italian, and the classical one, reconstructed by scholars. Here we follow the Church one.

## The vowels

{a}, {e}, {i}, {o}, {u} are pure, as in "father, bed, machine, more, rule". {æ} and {œ} sound like the "e" of "bed": {cælum} "heaven".

## The consonants

Before {e}, {i}, {æ} and {œ}, {c} sounds like "ch", as in {pacem} "peace", and {g} like the "g" of "gem", as in {regina} "queen". Elsewhere they are hard: {corpus} "body". {gn} is like "ny" in "canyon": {agnus} "lamb". {ti} before a vowel is usually "tsee": {gratia} "grace". {j} sounds like "y" in "yes", and {h} is usually silent.

## The stressed syllable

A word of two syllables is stressed on the first: TER-ra. In longer words the stress falls on the last but one if it is long, as in pec-CA-tum, or else on the one before, as in A-ni-ma.`),
  vocab: [
    V('lux', 'lux', 'light (f., gen. lucis)'),
    V('pax', 'pax', 'peace (f., gen. pacis)'),
    V('cælum', 'cælum', 'heaven, sky (n.)'),
    V('terra', 'terra', 'earth, land (f.)'),
    V('agnus', 'agnus', 'lamb (m.)'),
    V('gratia', 'gratia', 'grace (f.)'),
    V('regina', 'regina', 'queen (f.)'),
    V('corpus', 'corpus', 'body (n., gen. corporis)'),
    V('anima', 'anima', 'soul (f.)'),
    V('peccatum', 'peccatum', 'sin (n.)'),
  ],
  rules: [
    { n: '1', text: T('{æ} and {œ} sound like the "e" of "bed".') },
    { n: '2', text: T('{c} and {g} change their sound before {e}, {i}, {æ} and {œ}.') },
    { n: '3', text: T('With two syllables, the stress falls on the first.') },
  ],
  notes: [
    { label: T('The classical pronunciation'), text: T('In it {c} and {g} are hard in every position, {v} sounds like "w", and {æ} like the "i" of "fine". So {cælum} is "KY-loom".') },
  ],
  examples: [
    { text: 'Fiat lux.', gloss: T('Let there be light.') },
    { text: 'in terra pax hominibus', gloss: T('On earth peace to people.') },
    { text: 'Ecce agnus Dei', gloss: T('Behold the lamb of God.') },
  ],
  tables: [
    { caption: T('Sounds of the Church pronunciation'), head: [T('Letter'), T('Sound'), T('Example')], rows: [['æ, œ', T('e, as in bed'), 'cælum'], ['c + e, i, æ, œ', T('ch, as in church'), 'pacem'], ['g + e, i, æ, œ', T('g, as in gem'), 'regina'], ['gn', T('ny, as in canyon'), 'agnus'], [T('ti + vowel'), T('tsee'), 'gratia'], ['sc + e, i', T('sh, as in ship'), 'scio'], ['ch', T('k'), 'Christus']] },
  ],
  exercise: { kind: 'choose', prompt: T('In the Church pronunciation, the {c} of {pacem} sounds like:'), options: [T('k'), T('ch, as in church'), T('s')], answer: 1, explanation: T('{e} follows the {c}, and there it becomes "ch".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "light" in Latin: "Fiat ___".'), answer: 'lux', hint: T('It has three letters and ends in a "ks" sound.'), explanation: T('{lux} is "light". Latin {x} sounds like "ks".') },
    { kind: 'choose', prompt: T('Where does the stress fall in {terra}?'), options: [T('on the last syllable'), T('on the first syllable'), T('on both equally')], answer: 1, explanation: T('Words of two syllables are stressed on the first.') },
    { kind: 'match', prompt: T('Match the word with its Church pronunciation.'), pairs: [{ a: 'cælum', b: T('CHEH-loom') }, { a: 'agnus', b: T('AH-nyoos') }, { a: 'gratia', b: T('GRAH-tsee-ah') }, { a: 'corpus', b: T('KOR-poos') }], answer: [0, 1, 2, 3], explanation: T('{c} is "ch" before {æ} but hard before {o}; {gn} and {ti} + vowel have their own sound.') },
  ],
};
