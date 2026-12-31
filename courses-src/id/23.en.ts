import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Joining sentences: conjunctions'),
  subtitle: T('dan, tetapi, karena, kalau, supaya, walaupun'),
  section: T('The sentence'),
  bibleRef: ['JHN.3.16', 'JHN.11.25', 'MAT.5.3'],
  body: C(`The everyday ones are {dan} "and", {atau} "or", {tetapi} "but", {karena} and {sebab} "because".

## Two kinds of "but"

{tetapi} is the plain "but": {tidak kaya, tetapi baik} "not rich, but good". {melainkan} follows {bukan} or {tidak} when the second part corrects the first: {tidak binasa, melainkan beroleh hidup} "not perish but have life". It is "but rather".

## Condition and purpose

{kalau} and {jika} are "if"; {jika} is more formal. {supaya} and {agar} are "so that": {supaya setiap orang percaya}.

## Although

{walaupun}, {meskipun} and {sekalipun} mean "although, even though". In current standard usage the second part has no {tetapi}, though you will still hear it in speech and find it in the Bible.

## Time

{ketika} "when", {sebelum} "before", {sesudah} and {setelah} "after", {sampai} "until".`),
  vocab: [
    V('dan', 'dan', 'and'),
    V('atau', 'atau', 'or'),
    V('tetapi', 'tetapi', 'but'),
    V('melainkan', 'melainkan', 'but rather'),
    V('karena', 'karena', 'because'),
    V('sebab', 'sebab', 'for, because'),
    V('jika', 'jika', 'if'),
    V('supaya', 'supaya', 'so that'),
    V('walaupun', 'walaupun', 'although'),
    V('ketika', 'ketika', 'when'),
    V('sesudah', 'sesudah', 'after'),
    V('sampai', 'sampai', 'until'),
  ],
  rules: [
    { n: '1', text: T('{tetapi} contrasts; {melainkan} corrects what was denied.') },
    { n: '2', text: T('{supaya} and {agar} lead to the purpose.') },
    { n: '3', text: T('Word order does not change after a conjunction.') },
  ],
  notes: [
    { label: T('Maka'), text: T('{maka} opens the consequence: "then". It is very frequent in Bible narrative and often goes untranslated.') },
  ],
  examples: [
    { text: 'tidak binasa, melainkan beroleh hidup yang kekal', gloss: T('not perish but have eternal life') },
    { text: 'ia akan hidup walaupun ia sudah mati', gloss: T('He will live, even though he has died.') },
    { text: 'karena mereka akan melihat Allah', gloss: T('For they will see God.') },
  ],
  tables: [
    { caption: T('Conjunctions by function'), head: [T('Function'), T('Words'), T('Meaning')], rows: [[T('cause'), 'karena, sebab', T('because')], [T('purpose'), 'supaya, agar', T('so that')], [T('condition'), 'jika, kalau', T('if')], [T('concession'), 'walaupun, meskipun', T('although')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Not the body but the spirit": "Bukan tubuh, ___ roh".'), options: [T('karena'), T('supaya'), T('melainkan')], answer: 2, explanation: T('The second part corrects the denial in the first, and that is {melainkan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dia menangis ___ sahabatnya meninggal" ("he wept because his friend died").'), answer: 'karena', hint: T('Cause; it begins with k (not sebab).'), explanation: T('{karena} gives the reason.') },
    { kind: 'choose', prompt: T('{sebelum makan} means:'), options: [T('after eating'), T('until eating'), T('before eating')], answer: 2, explanation: T('{sebelum} contains {belum} "not yet": when it has not happened yet.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'walaupun', b: T('although') }, { a: 'jika', b: T('if') }, { a: 'ketika', b: T('when') }, { a: 'atau', b: T('or') }], answer: [0, 1, 2, 3], explanation: T('{jika} is about condition; {ketika}, about time.') },
  ],
};
