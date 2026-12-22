import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Conjunctions'),
  subtitle: T('ma, perché, benché, se'),
  section: T('Numbers, conjunctions and gerund'),
  bibleRef: ['JHN.3.16-17', 'JHN.11.25'],
  body: C(`They link words and sentences. Some call for the {congiuntivo}.

## Joining and contrasting

{e} "and", {o} "or", {ma} "but", {però} "however", {quindi} and {dunque} "therefore". Before the same vowel, {e} often becomes {ed}: {ed essi}.

## perché has three uses

Question: {perché piangi?} "why are you crying?". Answer: {perché ho paura} "because I am afraid". And "so that", with the {congiuntivo}: {perché il mondo sia salvato}.

## Those that take the congiuntivo

{benché} and {sebbene} "although", {affinché} "so that", {prima che} "before", {a meno che} "unless": {benché sia tardi} "although it is late".

## Time and cause with the indicative

{quando} "when", {mentre} "while", {dopo che} "after", {poiché} "since", {anche se} "even if, even though".

## If

A real condition: {se vieni, ti vedo}. An imagined one: {se venissi, ti vedrei} "if you came, I would see you", with imperfect {congiuntivo} and {condizionale}.`),
  vocab: [
    V('e', 'e', 'and'),
    V('ma', 'ma', 'but'),
    V('però', 'però', 'however'),
    V('dunque', 'dunque', 'therefore'),
    V('perché', 'perché', 'because; why; so that'),
    V('benché', 'benché', 'although'),
    V('poiché', 'poiché', 'since, for'),
    V('se', 'se', 'if'),
    V('salvare', 'salvare', 'to save'),
    V('giudicare', 'giudicare', 'to judge'),
  ],
  rules: [
    { n: '1', text: T('{benché}, {affinché}, {prima che} + {congiuntivo}.') },
    { n: '2', text: T('{anche se} usually goes with the indicative.') },
    { n: '3', text: T('{perché} + {congiuntivo} = "so that"; + indicative = "because".') },
  ],
  notes: [
    { label: T('The accent of perché'), text: T('{perché}, {poiché} and {né} take an acute accent. {è} and {cioè} take a grave one.') },
  ],
  examples: [
    { text: 'ma perché il mondo sia salvato per mezzo di lui', gloss: T('but so that the world may be saved through him') },
    { text: 'chi crede in me, anche se muore, vivrà', gloss: T('Whoever believes in me, even if he dies, will live.') },
    { text: 'Benché sia stanco, prega.', gloss: T('Although he is tired, he prays.') },
  ],
  tables: [
    { caption: T('Conjunction and mood'), head: [T('Conjunction'), T('Meaning'), T('Mood')], rows: [['benché', T('although'), 'congiuntivo'], ['affinché', T('so that'), 'congiuntivo'], ['anche se', T('even if'), T('indicative')], ['poiché', T('since'), T('indicative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {perché il mondo sia salvato}, {perché} is:'), options: [T('because'), T('why?'), T('so that')], answer: 2, explanation: T('The {congiuntivo} {sia} shows purpose.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Benché ___ tardi, prega" (essere).'), answer: 'sia', hint: T('Present {congiuntivo}.'), explanation: T('{benché} always takes the {congiuntivo}.') },
    { kind: 'choose', prompt: T('"If you came, I would see you" is:'), options: [T('Se vieni, ti vedo'), T('Se verresti, ti vedrei'), T('Se venissi, ti vedrei')], answer: 2, explanation: T('An imagined condition uses the imperfect {congiuntivo} after {se}, never the {condizionale}.') },
    { kind: 'match', prompt: T('Match the conjunction with its meaning.'), pairs: [{ a: 'ma', b: T('but') }, { a: 'dunque', b: T('therefore') }, { a: 'prima che', b: T('before') }, { a: 'mentre', b: T('while') }], answer: [0, 1, 2, 3], explanation: T('Of the four, only {prima che} takes the {congiuntivo}.') },
  ],
};
