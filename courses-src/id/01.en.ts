import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Pronunciation and pronouns'),
  subtitle: T('saya, aku, kamu, Anda, dia'),
  section: T('Sounds and pronouns'),
  bibleRef: ['JHN.14.6'],
  body: C(`Indonesian uses the Latin alphabet and is written almost exactly as it sounds. There are no accent marks. The stress usually falls on the second-to-last syllable: {membaca} sounds like mem-BA-cha.

## Letters with a different sound

{c} is always "ch", as in {cinta} "love". {j} is the "j" of "jam", as in {jalan} "road". {g} is always hard, as in "go". {ng} is a single sound, the one in "sing": {dengan} "with". {ny} is like the "ny" of "canyon": {nyanyi} "sing". {h} is pronounced and {r} is rolled.

## Pronouns

The verb does not change for person, so the pronoun tells you who acts. For "I", {saya} is neutral and polite; {aku} is intimate, and it is the only "I" in the Bible, even when someone speaks to God. For "you", {kamu} is informal and {Anda} is formal. {dia} covers both "he" and "she".

There are two words for "we": {kita} includes the person you are talking to, {kami} leaves that person out. Someone praying to God says {kami}.`),
  vocab: [
    V('saya', 'saya', 'I (neutral, polite)'),
    V('aku', 'aku', 'I (intimate)'),
    V('kamu', 'kamu', 'you (informal)'),
    V('Anda', 'anda', 'you (formal)'),
    V('dia', 'dia', 'he, she'),
    V('kami', 'kami', 'we (not you)'),
    V('kita', 'kita', 'we (you included)'),
    V('mereka', 'mereka', 'they'),
    V('cinta', 'cinta', 'love'),
    V('jalan', 'jalan', 'road, way'),
    V('dengan', 'dengan', 'with'),
    V('membaca', 'baca', 'to read'),
  ],
  rules: [
    { n: '1', text: T('{saya} never changes form: it is "I", "me" and, after a noun, "my".') },
    { n: '2', text: T('{kita} includes the listener; {kami} excludes the listener.') },
    { n: '3', text: T('{dia} does not distinguish man from woman.') },
  ],
  notes: [
    { label: T('Ia and dia'), text: T('{ia} is a variant of {dia} used as a subject. In the Bible, capitalized {Ia} and {Dia} refer to God or Jesus.') },
  ],
  examples: [
    { text: 'Akulah jalan dan kebenaran dan hidup.', gloss: T('I am the way, the truth and the life.') },
    { text: 'Saya membaca Alkitab.', gloss: T('I read the Bible.') },
    { text: 'Kita bernyanyi bersama.', gloss: T('We sing together (you too).') },
  ],
  tables: [
    { caption: T('Personal pronouns'), head: [T('Person'), T('Form'), T('Use')], rows: [[T('I'), 'saya, aku', T('neutral, intimate')], [T('you'), 'kamu, Anda', 'informal, formal'], [T('he, she'), 'dia, ia', T('no gender')], [T('we'), 'kita, kami', T('with you, without you')], [T('they'), 'mereka', T('people only')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In a prayer addressed to God, which "we" is right?'), options: [T('kita'), T('kami'), T('mereka')], answer: 1, explanation: T('God is the listener, and {kami} leaves the listener out. {kita} would include God in the group.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the neutral, polite "I": "___ membaca Alkitab".'), answer: 'Saya', hint: T('It is not the intimate pronoun.'), explanation: T('{saya} works in any situation; {aku} is for intimacy.') },
    { kind: 'choose', prompt: T('How does the c of {cinta} sound?'), options: [T('like "k"'), T('like "ch" in "church"'), T('like "s"')], answer: 1, explanation: T('In Indonesian the letter c has only one sound, in any position.') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning.'), pairs: [{ a: 'dia', b: T('he, she') }, { a: 'mereka', b: T('they') }, { a: 'Anda', b: T('you (formal)') }, { a: 'aku', b: T('I (intimate)') }], answer: [0, 1, 2, 3], explanation: T('The verb stays the same with any of them.') },
  ],
};
