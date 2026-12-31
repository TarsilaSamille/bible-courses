import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: Mark 4:35-41'),
  subtitle: T('Cala-te, aquieta-te'),
  section: T('Reading'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`The storm at sea brings together almost everything we have studied.

## The departure

{sendo já tarde} is a gerund: "it being already late". {Passemos} is the subjunctive of "we", an invitation: "let us cross". {o levaram consigo} "they took him with them": {o} is Jesus, and {consigo} is "with them".

## The danger

{levantou-se grande temporal} "a great storm arose": the perfect tells the event, and the subject comes after. {subiam as ondas} "the waves were rising" and {se enchia de água} "was filling with water": the imperfect shows what was going on. {ele estava na popa dormindo} "he was in the stern sleeping": action in progress.

## The plea

{despertaram-no} "they woke him": after a nasal sound {o} becomes {no}. {não te importa que pereçamos?} "do you not care that we are perishing?": {importa que} takes the subjunctive.

## The command

{repreendeu o vento e disse ao mar} "he rebuked the wind and said to the sea": the first verb is direct, the second takes {a}. {Cala-te, aquieta-te} "be silent, be still" are commands to {tu}. {houve grande bonança} "there was a great calm": {haver} "there to be", in the singular.

## The question

{Por que sois tão tímidos?} "why are you so timid?" speaks to {vós}. At the end, {até o vento e o mar lhe obedecem} "even the wind and the sea obey him": {até} shows amazement, the verb is plural, and {lhe} is "to him", because {obedecer} takes {a}.`),
  vocab: [
    V('temporal', 'temporal', 'storm'),
    V('popa', 'popa', 'stern'),
    V('almofada', 'almofada', 'cushion'),
    V('mestre', 'mestre', 'teacher, master'),
    V('repreender', 'repreender', 'to rebuke'),
    V('bonança', 'bonança', 'calm'),
    V('tímidos', 'tímido', 'timid, fearful (plural)'),
    V('temor', 'temor', 'fear, awe'),
    V('passar', 'passar', 'to pass, to cross'),
    V('barco', 'barco', 'boat'),
    V('importar', 'importar', 'to matter'),
  ],
  rules: [
    { n: '1', text: T('{Passemos}: the subjunctive of "we" invites.') },
    { n: '2', text: T('Perfect for events: {levantou-se}; imperfect for the setting: {subiam}.') },
    { n: '3', text: T('After a nasal sound, {o} becomes {no}: {despertaram-no}.') },
  ],
  notes: [
    { label: T('Tímidos and temor'), text: T('Jesus asks why they are {tímidos} "fearful". In the next verse they feel {um grande temor} "a great fear", which here is awe before him.') },
  ],
  examples: [
    { text: 'Passemos para a outra margem.', gloss: T('Let us cross to the other side.') },
    { text: 'Mestre, não te importa que pereçamos?', gloss: T('Teacher, do you not care that we are perishing?') },
    { text: 'E o vento se aquietou, e houve grande bonança.', gloss: T('And the wind grew still, and there was a great calm.') },
    { text: 'quem é este que até o vento e o mar lhe obedecem?', gloss: T('Who is this, that even the wind and the sea obey him?') },
  ],
  tables: [
    { caption: T('The forms of the passage'), head: [T('Verse'), T('Form'), T('What it is')], rows: [['35', 'Passemos', T('invitation to "us"')], ['37', 'subiam', T('imperfect, setting')], ['38', 'dormindo', T('gerund, in progress')], ['38', 'pereçamos', T('subjunctive, "we"')], ['39', 'Cala-te', T('command to {tu}')], ['40', 'sois', T('present, {vós}')]] },
  ],
  exercise: { kind: 'choose', prompt: T('To whom does Jesus say {Cala-te}?'), options: [T('to the disciples'), T('to the sea'), T('to the crowd')], answer: 1, explanation: T('The verse says {disse ao mar}, and {te} is singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Attach the pronoun {o}: "despertaram" + {o} gives "despertaram-___".'), answer: 'no', hint: T('The verb ends in a nasal sound.'), explanation: T('After {-m}, {o} becomes {no}.') },
    { kind: 'choose', prompt: T('Why does the text say {subiam as ondas} and not {subiram}?'), options: [T('to speak of the future'), T('to show the action going on'), T('to give a command')], answer: 1, explanation: T('The imperfect puts the reader inside the scene, while the waves are rising.') },
    { kind: 'match', prompt: T('Match the words with the speaker or speakers.'), pairs: [{ a: 'Não te importa que pereçamos?', b: T('the disciples, in danger') }, { a: 'Ainda não tendes fé?', b: T('Jesus, after the calm') }, { a: 'Quem é este?', b: T('the disciples, to one another') }], answer: [0, 1, 2], explanation: T('{tendes} speaks to {vós}, the disciples; {pereçamos} speaks of "us", those in the boat.') },
  ],
};
