import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('The passive voice'),
  subtitle: T('wird geliebt, wurde gebaut'),
  section: T('Verbs'),
  bibleRef: ['MAT.7.7', 'JHN.1.3', 'LUK.15.24'],
  body: C(`In the passive the subject receives the action. German uses {werden} and the participle at the end: {Das Haus wird gebaut} "the house is being built".

## The tenses

Just change {werden}: {wird gebaut} "is being built", {wurde gebaut} "was built", {wird gebaut werden} "will be built". In the {Perfekt} the participle of {werden} loses its {ge-} and becomes {worden}: {ist gebaut worden}.

## Who did it

The agent takes {von} and the dative: {Er wird von Gott geliebt} "he is loved by God". The means takes {durch} and the accusative: {durch das Wort} "through the word".

## Action or state

{Die Tür wird geschlossen} "the door is being closed": someone is doing it. {Die Tür ist geschlossen} "the door is closed": that is the result. English "is closed" can cover both; German separates them.

## man

German often prefers {man} "one, people": {Man baut ein Haus} "they are building a house". The verb is singular.

## In the 1912 Bible

Sometimes {worden} is missing: {Alle Dinge sind durch dasselbe gemacht}. Today one would say {sind … gemacht worden}.`),
  vocab: [
    V('bauen', 'bauen', 'to build'),
    V('schließen', 'schließen', 'to close'),
    V('man', 'man', 'one, people'),
    V('bitten', 'bitten', 'to ask, request'),
    V('auftun', 'auftun', 'to open (old)'),
    V('verloren', 'verlieren', 'lost'),
    V('gefunden', 'finden', 'found'),
    V('trösten', 'trösten', 'to comfort'),
    V('dasselbe', 'dasselbe', 'the same; it (the Word)'),
  ],
  rules: [
    { n: '1', text: T('Passive: {werden} + participle at the end.') },
    { n: '2', text: T('Agent: {von} + dative. Means: {durch} + accusative.') },
    { n: '3', text: T('{wird geschlossen} is an action; {ist geschlossen} is a state.') },
  ],
  notes: [
    { label: T('worden and geworden'), text: T('In the passive it is {worden}: {Er ist gefunden worden} "he has been found". When {werden} means "to become", the participle is {geworden}: {Er ist alt geworden} "he has grown old".') },
  ],
  examples: [
    { text: 'Bittet, so wird euch gegeben', gloss: T('Ask, and it will be given to you.') },
    { text: 'Alle Dinge sind durch dasselbe gemacht', gloss: T('All things were made through it (the Word).') },
    { text: 'er war verloren und ist gefunden worden', gloss: T('He was lost and has been found.') },
    { text: 'Die Kinder werden von der Mutter gerufen.', gloss: T('The children are called by the mother.') },
  ],
  tables: [
    { caption: T('The passive in the tenses'), head: [T('Tense'), T('German'), T('Meaning')], rows: [[T('present'), 'Es wird gebaut.', T('it is being built')], ['Präteritum', 'Es wurde gebaut.', T('it was built')], ['Perfekt', 'Es ist gebaut worden.', T('it has been built')], [T('future'), 'Es wird gebaut werden.', T('it will be built')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"The house was built" is:'), options: [T('Das Haus wurde gebaut.'), T('Das Haus wurde bauen.'), T('Das Haus hat gebaut.')], answer: 0, explanation: T('The past of {werden} plus the participle {gebaut}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Er wird ___ Gott geliebt" ("He is loved by God").'), answer: 'von', hint: T('Preposition of the agent, with the dative.'), explanation: T('The one who acts in a passive takes {von}; {durch} shows the means.') },
    { kind: 'choose', prompt: T('"Die Tür ist geschlossen" expresses:'), options: [T('a state'), T('an action in progress'), T('a future action')], answer: 0, explanation: T('{sein} with a participle shows the result; the action in progress uses {werden}.') },
    { kind: 'match', prompt: T('Match the German with its meaning.'), pairs: [{ a: 'wird gerufen', b: T('is being called') }, { a: 'wurde gerufen', b: T('was called') }, { a: 'wird gerufen werden', b: T('will be called') }, { a: 'hat gerufen', b: T('has called') }], answer: [0, 1, 2, 3], explanation: T('Only {hat gerufen} is active: there the subject does the calling.') },
  ],
};
