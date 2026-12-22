import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Final reading: Mark 4:35-41'),
  subtitle: T('Taci, càlmati!'),
  section: T('Readings and review'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`The calming of the storm gathers what the course has taught. Open the text in the Nuova Riveduta and follow along.

## The invitation

{Passiamo all’altra riva} "let us go across to the other side": imperative with "we", and {all’} is {a} + {l’}.

## The storm

{gettava le onde} "was hurling the waves", {si riempiva} "was filling up": imperfect, the scene in progress. {Egli stava dormendo}: {stare} + gerund, the contrast in the picture.

## The command

{Taci} comes from {tacere} "be silent"; {càlmati} is {calma} + {ti}. They are "tu" commands, spoken to the sea. The accent on {càlmati} only helps reading: the stress does not move when the pronoun attaches.

## The result

{Il vento cessò e si fece gran bonaccia}: {passato remoto}, two bare facts. {si fece} comes from {farsi} "become".

## The question

{Chi è dunque costui} "who then is this": {costui} is "this man", and {al quale} "whom" uses {il quale} with {a}.`),
  vocab: [
    V('riva', 'riva', 'shore'),
    V('barca', 'barca', 'boat'),
    V('onda', 'onda', 'wave'),
    V('gettare', 'gettare', 'to throw'),
    V('riempire', 'riempire', 'to fill'),
    V('maestro', 'maestro', 'teacher, master'),
    V('calmare', 'calmare', 'to calm'),
    V('cessare', 'cessare', 'to cease'),
    V('timore', 'timore', 'awe, fear'),
    V('ubbidire', 'ubbidire', 'to obey'),
  ],
  rules: [
    { n: '1', text: T('The imperfect paints the scene; the {passato remoto} moves the story on.') },
    { n: '2', text: T('"Tu" command + attached pronoun: {càlmati}.') },
    { n: '3', text: T('{ubbidire a}: hence {al quale}.') },
  ],
  notes: [
    { label: T('Keep reading'), text: T('The next step is to read a whole Gospel in Italian. Mark is the shortest and uses direct sentences.') },
  ],
  examples: [
    { text: 'Passiamo all’altra riva', gloss: T('Let us go across to the other side.') },
    { text: 'Il vento cessò e si fece gran bonaccia', gloss: T('The wind ceased and there was a great calm.') },
    { text: 'persino il vento e il mare ubbidiscono', gloss: T('Even the wind and the sea obey.') },
  ],
  tables: [
    { caption: T('Tenses in the story'), head: [T('Form'), T('Tense'), T('Function')], rows: [['si riempiva', 'imperfetto', T('scene')], ['stava dormendo', T('stare + gerund'), T('in progress')], ['sgridò, cessò', 'passato remoto', T('event')], ['taci, càlmati', T('imperative'), T('command')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Who receives the command {càlmati}?'), options: [T('the disciples'), T('the sea'), T('the crowd')], answer: 1, explanation: T('The text says {disse al mare}, and {ti} is a single "you".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Egli ___ dormendo" (stare, imperfetto).'), answer: 'stava', hint: T('Action in progress in the past, with "he".'), explanation: T('{stare} in the {imperfetto} + gerund: {stava dormendo} "he was sleeping".') },
    { kind: 'choose', prompt: T('Why {si riempiva} and not {si riempì}?'), options: [T('because it was over in an instant'), T('because the boat was filling'), T('because it is future')], answer: 1, explanation: T('The imperfect shows the action in progress, with no end in view.') },
    { kind: 'match', prompt: T('Match the Italian with its meaning.'), pairs: [{ a: 'onde', b: T('waves') }, { a: 'barca', b: T('boat') }, { a: 'riva', b: T('shore') }, { a: 'timore', b: T('awe') }], answer: [0, 1, 2, 3], explanation: T('{onde} is the plural of {onda}, a feminine in {-a}.') },
  ],
};
