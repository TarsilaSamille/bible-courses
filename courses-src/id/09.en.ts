import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Register and forms of address'),
  subtitle: T('engkau, Anda, Bapak, Ibu, beliau'),
  section: T('Sounds and pronouns'),
  bibleRef: ['JHN.21.15', 'MAT.6.13'],
  body: C(`Choosing the right "you" is part of the grammar, because it shows respect.

## In the street

With adults the safest choice is not a pronoun but {Bapak} "sir, father" or {Ibu} "madam, mother": {Ibu mau minum?} "would you like a drink, ma'am?". To call or greet the person, use the short form: {Pak}, {Bu}. {Anda} is formal and a little cold: it appears in adverts and forms. {kamu} is for friends and children.

## In the Bible

The Terjemahan Baru uses {engkau} for singular "you", even when speaking to God, and {kamu} for plural "you". Capitalized {Engkau} and {Aku} refer to God or Jesus.

## Speaking about someone with respect

{beliau} is the respectful "he, she", for a pastor, a teacher or an authority. For God the Bible uses {Ia} and {Dia}, not {beliau}.

## Brothers and sisters

{saudara} is "brother, sister" and is a form of address in church: {saudara-saudara} "brothers and sisters".`),
  vocab: [
    V('engkau', 'engkau', 'you, singular (biblical)'),
    V('Bapak', 'bapak', 'sir, father'),
    V('Ibu', 'ibu', 'madam, mother'),
    V('beliau', 'beliau', 'he, she (respectful)'),
    V('saudara', 'saudara', 'brother, sister'),
    V('guru', 'guru', 'teacher'),
    V('apakah', 'apakah', 'question word (is it that?)'),
    V('mengasihi', 'kasih', 'to love'),
  ],
  rules: [
    { n: '1', text: T('With adults, prefer {Bapak} or {Ibu} to a pronoun.') },
    { n: '2', text: T('In the TB, {engkau} is singular and {kamu} is plural.') },
    { n: '3', text: T('{beliau} is for respected people; for God, {Ia} or {Dia}.') },
  ],
  notes: [
    { label: T('Asking with apakah'), text: T('{apakah} at the start makes a yes-or-no question; the word order does not change.') },
  ],
  examples: [
    { text: 'apakah engkau mengasihi Aku', gloss: T('Do you love me?') },
    { text: 'Engkau tahu, bahwa aku mengasihi Engkau', gloss: T('You know that I love you.') },
    { text: 'Selamat pagi, Pak.', gloss: T('Good morning, sir.') },
  ],
  tables: [
    { caption: T('Which "you" to use'), head: [T('Form'), T('With whom')], rows: [['kamu', T('friends, children; plural in the Bible')], ['Anda', T('formal text, adverts')], ['Bapak, Ibu', T('adults, authorities')], ['engkau', T('God, poetry, Bible')]] },
  ],
  exercise: { kind: 'choose', prompt: T('You are talking to a lady you do not know. The best choice is:'), options: [T('Ibu'), T('kamu'), T('engkau')], answer: 0, explanation: T('{Ibu} shows respect. {kamu} would sound too familiar.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Jesus\' question: "Apakah ___ mengasihi Aku?"'), answer: 'engkau', hint: T('The Bible\'s singular "you".'), explanation: T('Jesus speaks to Peter alone, and the TB singular is {engkau}.') },
    { kind: 'choose', prompt: T('To speak about a pastor with respect, use:'), options: [T('beliau'), T('kamu'), T('mereka')], answer: 0, explanation: T('{beliau} is the respectful third person singular.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'guru', b: T('teacher') }, { a: 'saudara', b: T('brother') }, { a: 'Bapak', b: T('sir') }, { a: 'Ibu', b: T('madam') }], answer: [0, 1, 2, 3], explanation: T('All four can also be used to address the person.') },
  ],
};
