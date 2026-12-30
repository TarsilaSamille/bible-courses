import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Commands, requests and prohibitions'),
  subtitle: T('datanglah, tolong, jangan, janganlah'),
  section: T('The verb'),
  bibleRef: ['LUK.2.10', 'MAT.11.28', 'MAT.7.7', 'ROM.12.2'],
  body: C(`To give an order the verb is enough. Verbs with {meN-} lose the prefix when they have an object: {membaca} becomes {baca buku ini!} "read this book!". Verbs with {ber-} stay whole: {berdoalah!} "pray!".

## Asking politely

{tolong} "please" asks for help: {tolong buka pintu} "please open the door". {silakan} invites: {silakan duduk} "please have a seat". {mari} calls people to do something together: {mari kita berdoa} "let us pray".

## Forbidding

{jangan} before the verb is "do not": {jangan takut} "do not be afraid". In solemn style {-lah} attaches to {jangan}, not to the verb: {janganlah gelisah}.

## tidak or jangan

{tidak} informs: {dia tidak takut} "he is not afraid". {jangan} commands: {jangan takut!} "do not fear!".

## Should

{hendaklah} is "let it be done, should", common in the New Testament letters.`),
  vocab: [
    V('jangan', 'jangan', 'do not'),
    V('takut', 'takut', 'to be afraid'),
    V('tolong', 'tolong', 'please (help)'),
    V('silakan', 'silakan', 'please (invitation)'),
    V('mari', 'mari', 'let us'),
    V('buka', 'buka', 'to open'),
    V('hendaklah', 'hendak', 'should, let it be'),
    V('mintalah', 'minta', 'ask!'),
    V('carilah', 'cari', 'seek!'),
  ],
  rules: [
    { n: '1', text: T('Command: plain verb, with or without {-lah}.') },
    { n: '2', text: T('Prohibition: {jangan} + verb; solemn, {janganlah} + verb.') },
    { n: '3', text: T('{tolong} asks for help; {silakan} offers or invites.') },
  ],
  notes: [
    { label: T('Marilah'), text: T('{marilah} is the Bible\'s {mari}: "come". With {kita} after it, it is "let us".') },
  ],
  examples: [
    { text: 'Jangan takut', gloss: T('Do not be afraid.') },
    { text: 'Marilah kepada-Ku', gloss: T('Come to me.') },
    { text: 'Janganlah kamu menjadi serupa dengan dunia ini', gloss: T('Do not be conformed to this world.') },
    { text: 'Tolong buka pintu.', gloss: T('Please open the door.') },
  ],
  tables: [
    { caption: T('Command, ask, forbid'), head: [T('Function'), T('Word'), T('Example')], rows: [[T('command'), '-lah', 'datanglah!'], [T('request'), 'tolong', 'tolong baca ini'], [T('invitation'), 'silakan', 'silakan masuk'], [T('prohibition'), 'jangan', 'jangan pergi!']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Do not be afraid!" is:'), options: [T('Tidak takut!'), T('Bukan takut!'), T('Jangan takut!')], answer: 2, explanation: T('It is a prohibition, and that calls for {jangan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Make it solemn: "___ gelisah" ("do not be troubled").'), answer: 'Janganlah', hint: T('The word that forbids, with the solemn particle.'), explanation: T('{-lah} attaches to the word that forbids, not to the verb.') },
    { kind: 'choose', prompt: T('You are offering a chair. You say:'), options: [T('Tolong duduk'), T('Jangan duduk'), T('Silakan duduk')], answer: 2, explanation: T('{silakan} invites. {tolong} would sound like asking a favor.') },
    { kind: 'match', prompt: T('Match the command with its meaning.'), pairs: [{ a: 'Mintalah!', b: T('Ask!') }, { a: 'Carilah!', b: T('Seek!') }, { a: 'Pergilah!', b: T('Go!') }, { a: 'Datanglah!', b: T('Come!') }], answer: [0, 1, 2, 3], explanation: T('The first two are in Matthew 7:7.') },
  ],
};
