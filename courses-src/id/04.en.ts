import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Time and negation'),
  subtitle: T('sudah, sedang, akan, belum; tidak, bukan'),
  section: T('The verb'),
  bibleRef: ['JHN.1.14', 'MAT.5.8', 'JHN.19.30'],
  body: C(`Four words placed before the verb show at what point the action is.

{sudah} says it has already happened: {dia sudah datang} "he has already come". {telah} is the same in written and biblical style. {sedang} says it is happening: {dia sedang berdoa} "he is praying". {akan} points to the future: {dia akan datang} "he will come".

## Saying no

{tidak} negates verbs and adjectives: {dia tidak datang} "he did not come", {tidak baik} "not good". {bukan} negates nouns: {dia bukan nabi} "he is not a prophet". Swapping the two is the most common beginner's mistake.

## Not yet

The opposite of {sudah} is {belum} "not yet": {dia belum datang} "he has not come yet". {belum} already contains the negation, so {tidak} is not combined with {sudah}. To the question "have you eaten?" you answer {sudah} or {belum}.`),
  vocab: [
    V('sudah', 'sudah', 'already'),
    V('telah', 'telah', 'already (written, biblical)'),
    V('sedang', 'sedang', 'to be doing'),
    V('akan', 'akan', 'will'),
    V('belum', 'belum', 'not yet'),
    V('tidak', 'tidak', 'not (verb, adjective)'),
    V('bukan', 'bukan', 'not (noun)'),
    V('berdoa', 'doa', 'to pray'),
    V('nabi', 'nabi', 'prophet'),
    V('selesai', 'selesai', 'finished'),
  ],
  rules: [
    { n: '1', text: T('Verb or adjective: {tidak}. Noun or pronoun: {bukan}.') },
    { n: '2', text: T('"Not yet" is {belum}, on its own.') },
    { n: '3', text: T('Time markers come right before the verb.') },
  ],
  notes: [
    { label: T('Only when needed'), text: T('If the context already gives the time, the marker is unnecessary: {kemarin dia datang} "yesterday he came".') },
  ],
  examples: [
    { text: 'Firman itu telah menjadi manusia', gloss: T('The Word became man.') },
    { text: 'mereka akan melihat Allah', gloss: T('They will see God.') },
    { text: 'Sudah selesai.', gloss: T('It is finished.') },
    { text: 'Dia belum percaya.', gloss: T('He does not believe yet.') },
  ],
  tables: [
    { caption: T('Before the verb'), head: [T('Word'), T('Meaning'), T('Example')], rows: [['sudah', T('already'), 'dia sudah datang'], ['sedang', T('in progress'), 'dia sedang datang'], ['akan', T('future'), 'dia akan datang'], ['belum', T('not yet'), 'dia belum datang']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "he is not a prophet"?'), options: [T('Dia tidak nabi'), T('Dia bukan nabi'), T('Dia belum tidak nabi')], answer: 1, explanation: T('{nabi} is a noun, and nouns are negated with {bukan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dia ___ berdoa" ("he is praying").'), answer: 'sedang', hint: T('It marks an action in progress.'), explanation: T('{sedang} shows that the action is taking place at that moment.') },
    { kind: 'choose', prompt: T('Which is the right way to say "he has not arrived yet"?'), options: [T('Dia tidak sudah datang'), T('Dia belum datang'), T('Dia bukan datang')], answer: 1, explanation: T('{belum} already means "not yet". The combination of {tidak} with {sudah} is not used.') },
    { kind: 'match', prompt: T('Match the marker with its meaning.'), pairs: [{ a: 'sudah', b: T('already') }, { a: 'akan', b: T('future') }, { a: 'belum', b: T('not yet') }, { a: 'sedang', b: T('in progress') }], answer: [0, 1, 2, 3], explanation: T('All of them go before the verb, which does not change.') },
  ],
};
