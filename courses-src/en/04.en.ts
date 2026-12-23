import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('The past simple'),
  subtitle: T('he said, he came, he did not go'),
  section: T('The verb'),
  bibleRef: ['GEN.1.1', 'JHN.11.35', 'JHN.1.11'],
  body: C(`The past simple tells what happened and is over: {God created}, {he came}. The form is the same for every person, except in {be}.

## Regular verbs: -ed

{call}, {called}. If the verb ends in {e}, just add {-d}: {love}, {loved}. Consonant + {y} becomes {-ied}: {cry}, {cried}.

A short verb that ends in one vowel + one consonant doubles the consonant: {stop}, {stopped}. In longer verbs this happens when the stress falls at the end: {permit}, {permitted}. In {visit} the stress is at the start, so we write {visited}. The letters {w}, {x} and {y} do not double.

## Irregular verbs

Many common verbs have a form of their own: {go}, {went}; {see}, {saw}; {say}, {said}; {give}, {gave}. Learn them little by little.

## was and were

{be} has two forms: {was} with {I}, {he}, {she}, {it}; {were} with {you}, {we}, {they}.

## Saying no and asking

Use {did} + base form: {he did not go}, {Did he go?}. The past is already in {did}. {be} does without {did}: {he was not here}.`),
  vocab: [
    V('create', 'create', 'to bring into being'),
    V('call', 'call', 'to name; to ask to come'),
    V('love', 'love', 'to care deeply for'),
    V('said', 'say', 'spoke words'),
    V('went', 'go', 'moved away'),
    V('came', 'come', 'moved towards here'),
    V('saw', 'see', 'noticed with the eyes'),
    V('gave', 'give', 'handed over'),
    V('wept', 'weep', 'shed tears'),
    V('receive', 'receive', 'to accept, to be given'),
  ],
  rules: [
    { n: '1', text: T('Regular: verb + {-ed}, the same for every person.') },
    { n: '2', text: T('Negative and question: {did} + base form, with irregular verbs too.') },
    { n: '3', text: T('{was}: {I, he, she, it}. {were}: {you, we, they}.') },
  ],
  notes: [
    { label: T('The past in the KJV'), text: T('Some forms have changed: {spake} is today {spoke} "talked", and {brake} is {broke} "split into pieces". Negatives appear without {did}: {his own received him not} is {his own did not receive him}.') },
  ],
  examples: [
    { text: 'In the beginning God created the heaven and the earth', gloss: T('At the very start, God made the sky and the world.') },
    { text: 'Jesus wept', gloss: T('Jesus shed tears.') },
    { text: 'He came unto his own, and his own received him not', gloss: T('He came to his own people, but they did not accept him.') },
    { text: 'They did not see the star.', gloss: T('The star was not noticed by them.') },
  ],
  tables: [
    { caption: T('Common irregular pasts'), head: ['Base', T('Past'), T('Meaning')], rows: [['go', 'went', T('move away')], ['come', 'came', T('move towards here')], ['see', 'saw', T('notice with the eyes')], ['say', 'said', T('speak words')], ['give', 'gave', T('hand over')], ['take', 'took', T('get hold of, carry')], ['know', 'knew', T('be familiar with')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which negative is right?'), options: [T('He did not went.'), T('He did not go.'), T('He not went.')], answer: 1, explanation: T('{did} already carries the past, and the main verb goes back to the base form.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {give} in the past simple: "God ___ his Son".'), answer: 'gave', hint: T('It is irregular: the vowel changes.'), explanation: T('{give} does not take {-ed}: its past is {gave}.') },
    { kind: 'choose', prompt: T('Which past form is spelled correctly?'), options: [T('stoped'), T('stopped'), T('visitted')], answer: 1, explanation: T('{stop} is short and doubles the {p}. {visit} is stressed at the start and does not double: {visited}.') },
    { kind: 'match', prompt: T('Match the base with the past.'), pairs: [{ a: 'say', b: 'said' }, { a: 'see', b: 'saw' }, { a: 'take', b: 'took' }, { a: 'cry', b: 'cried' }], answer: [0, 1, 2, 3], explanation: T('The first three are irregular; {cry} is regular and changes {y} to {-ied}.') },
  ],
};
