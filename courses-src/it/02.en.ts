import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('The present tense'),
  subtitle: T('parlare, leggere, finire'),
  section: T('Noun and verb'),
  bibleRef: ['JHN.11.25', 'MAT.7.8'],
  body: C(`Italian has three families of verbs: {-are}, {-ere} and {-ire}. Take that ending off and add the ending of the person.

## Each person has its ending

"I" ends in {-o}: {parlo} "I speak", {leggo} "I read", {dormo} "I sleep". "You" ends in {-i}: {parli}, {leggi}, {dormi}. "We" is always {-iamo}: {parliamo}, {leggiamo}, {dormiamo}.

## The pronoun is optional

Since the ending already says who it is, {io} and {tu} appear only for emphasis: {credo} "I believe", {io credo} "I do believe, it is I who believe".

## Verbs with -isc-

Many verbs in {-ire} gain {-isc-} in every person except "we" and plural "you": {finisco}, {finisci}, {finisce}, {finiamo}, {finite}, {finiscono}. The same happens with {capire} "understand".

## The stress

In infinitives in {-are} and {-ire} the stress falls on the {a} and the {i}: parlÀre, finÌre. In "they", it stays back: PÀRlano.`),
  vocab: [
    V('parlare', 'parlare', 'to speak'),
    V('leggere', 'leggere', 'to read'),
    V('dormire', 'dormire', 'to sleep'),
    V('finire', 'finire', 'to finish'),
    V('capire', 'capire', 'to understand'),
    V('credere', 'credere', 'to believe'),
    V('amare', 'amare', 'to love'),
    V('ascoltare', 'ascoltare', 'to listen'),
    V('seguire', 'seguire', 'to follow'),
    V('chiedere', 'chiedere', 'to ask for'),
  ],
  rules: [
    { n: '1', text: T('"I" in {-o}, "you" in {-i}, "we" in {-iamo}, in all three families.') },
    { n: '2', text: T('"He, she": {-a} for {-are}, {-e} for the other two.') },
    { n: '3', text: T('Verbs like {finire} insert {-isc-} in I, you, he and they.') },
  ],
  notes: [
    { label: T('The sound of c and g'), text: T('Before {i} and {e}, the {g} of {leggi} sounds like "j"; before {o}, as in {leggo}, it is hard. The spelling does not change.') },
  ],
  examples: [
    { text: 'chi crede in me, anche se muore, vivrà', gloss: T('Whoever believes in me, even if he dies, will live.') },
    { text: 'perché chiunque chiede riceve', gloss: T('For everyone who asks receives.') },
    { text: 'Leggiamo la Bibbia ogni giorno.', gloss: T('We read the Bible every day.') },
  ],
  tables: [
    { caption: T('Present of the three families'), head: [T('Person'), 'parlare', 'leggere', 'dormire', 'finire'], rows: [['io', 'parlo', 'leggo', 'dormo', 'finisco'], ['tu', 'parli', 'leggi', 'dormi', 'finisci'], ['lui, lei', 'parla', 'legge', 'dorme', 'finisce'], ['noi', 'parliamo', 'leggiamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'leggete', 'dormite', 'finite'], ['loro', 'parlano', 'leggono', 'dormono', 'finiscono']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We read" is:'), options: [T('leggete'), T('leggono'), T('leggiamo')], answer: 2, explanation: T('In the present, {-iamo} is the "we" ending in all verbs.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dio ___ il mondo" (amare, present).'), answer: 'ama', hint: T('"He", verb in -are.'), explanation: T('In {-are} verbs the third person ends in {-a}.') },
    { kind: 'choose', prompt: T('Which form of {capire} is right?'), options: [T('io capo'), T('noi capisciamo'), T('io capisco')], answer: 2, explanation: T('{capire} follows {finire}: {-isc-} in "I", but not in "we" ({capiamo}).') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'credo', b: 'io' }, { a: 'credi', b: 'tu' }, { a: 'crede', b: 'lui, lei' }, { a: 'credono', b: 'loro' }], answer: [0, 1, 2, 3], explanation: T('The verb ending already says who acts, so the pronoun can be left out.') },
  ],
};
