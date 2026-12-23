import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Perfect middle-passive and future passive'),
  subtitle: T('λέλυται, κέκριται; δοθήσεται'),
  section: T('The verb'),
  bibleRef: ['MAT.7.7', 'MAT.5.7', 'JHN.3.18', '1CO.15.4'],
  body: C(`Two pieces of the voice system are still missing.

## The perfect middle-passive

It has reduplication but no {κ}, and the endings join directly to the stem: {λέλυμαι}, {λέλυσαι}, {λέλυται}, {λελύμεθα}, {λέλυσθε}, {λέλυνται}. {κέκριται} is "has been judged, stands judged", from {κρίνω}.

If the stem ends in a consonant, it adapts to the ending: {γράφω} has {γέγραμμαι}, but {γέγραπται} "it is written".

## The future passive

It joins the {-θη-} of the aorist passive, the {σ} of the future and the middle endings: {λυθήσομαι}, {λυθήσῃ}, {λυθήσεται}. There is no augment: {ἐλύθην} "I was loosed", {λυθήσομαι} "I will be loosed".

{δίδωμι} gives {δοθήσεται} "it will be given"; {σώζω} gives {σωθήσεται} "he will be saved"; {ἐλεέω} "have mercy" gives {ἐλεηθήσονται} "they will receive mercy".

## Middle or passive?

In the present, the imperfect and the perfect, the two voices share one form. {λύεται} can be "he is loosed" or "he looses for himself". The context decides. In the aorist and the future they separate.`),
  vocab: [
    V('ἐλεέω', 'ἐλεέω', 'to have mercy'),
    V('κρούω', 'κρούω', 'to knock'),
    V('ἀνοίγω', 'ἀνοίγω', 'to open'),
    V('ἤδη', 'ἤδη', 'already'),
    V('τρίτος', 'τρίτος', 'third'),
    V('δοθήσεται', 'δίδωμι', 'it will be given'),
    V('κέκριται', 'κρίνω', 'he stands judged'),
    V('ἐγήγερται', 'ἐγείρω', 'he has been raised'),
    V('σωθήσεται', 'σώζω', 'he will be saved'),
  ],
  rules: [
    { n: '1', text: T('Perfect middle-passive: reduplication + stem + {-μαι}, {-σαι}, {-ται}.') },
    { n: '2', text: T('Future passive: stem + {-θησ-} + {-ομαι}, no augment.') },
    { n: '3', text: T('Middle and passive have separate forms only in the aorist and the future.') },
  ],
  notes: [
    { label: T('Passive without an agent'), text: T('In Matthew 7:7, {δοθήσεται ὑμῖν} does not say who will give. Many readers understand God, and verse 11 speaks of the Father who gives. The grammar only shows that the action is received.') },
  ],
  examples: [
    { text: 'Αἰτεῖτε, καὶ δοθήσεται ὑμῖν', translit: 'aiteite, kai dothēsetai hymin', gloss: T('Ask, and it will be given to you.') },
    { text: 'αὐτοὶ ἐλεηθήσονται', translit: 'autoi eleēthēsontai', gloss: T('They will receive mercy.') },
    { text: 'ὁ μὴ πιστεύων ἤδη κέκριται', translit: 'ho mē pisteuōn ēdē kekritai', gloss: T('The one who does not believe has already been judged.') },
    { text: 'ἐγήγερται τῇ ἡμέρᾳ τῇ τρίτῃ', translit: 'egēgertai tē hēmera tē tritē', gloss: T('He has been raised on the third day.') },
  ],
  tables: [
    { caption: T('Two passive forms of λύω'), head: [T('Person'), T('Perfect middle-passive'), T('Future passive')], rows: [[T('I'), 'λέλυμαι', 'λυθήσομαι'], [T('you (one)'), 'λέλυσαι', 'λυθήσῃ'], [T('he, she, it'), 'λέλυται', 'λυθήσεται'], [T('we'), 'λελύμεθα', 'λυθησόμεθα'], [T('you (several)'), 'λέλυσθε', 'λυθήσεσθε'], [T('they'), 'λέλυνται', 'λυθήσονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{σωθήσεται} means:'), options: [T('he will be saved'), T('he was saved'), T('he will save')], answer: 0, explanation: T('{-θησ-} is the sign of the future passive. "He was saved" is {ἐσώθη}, and "he will save" is {σώσει}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {λύω} in the perfect middle-passive, "he": ___'), answer: 'λέλυται', hint: T('Reduplication, stem and an ending with {τ}, no {κ}.'), explanation: T('{λε} + {λυ} + {ται}: "he has been loosed".') },
    { kind: 'choose', prompt: T('Which form can be middle or passive?'), options: [T('λύεται'), T('λυθήσεται'), T('λύσεται')], answer: 0, explanation: T('In the present the two voices are the same. {λύσεται} is future middle and {λυθήσεται} is future passive.') },
    { kind: 'match', prompt: T('Match the form with its description.'), pairs: [{ a: 'ἐλύθη', b: T('aorist passive') }, { a: 'λυθήσεται', b: T('future passive') }, { a: 'λέλυται', b: T('perfect middle-passive') }, { a: 'λέλυκεν', b: T('perfect active') }], answer: [0, 1, 2, 3], explanation: T('The augment marks the aorist, {-θησ-} the future passive, reduplication both perfects, and {κ} the active.') },
  ],
};
