import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The imperative'),
  subtitle: T('πίστευε, πίστευσον'),
  section: T('The verb'),
  bibleRef: ['MRK.1.15', 'MRK.5.36', 'LUK.8.50', 'JHN.2.19', 'MRK.4.9'],
  body: C(`The imperative gives orders and advice and makes requests, also to God.

## To one and to several

In the present: {λῦε} (lye) "loose" to one person, {λύετε} (lyete) to several. In the aorist: {λῦσον} (lyson), {λύσατε} (lysate). There is no augment.

## Present and aorist

The present asks for the action as a process or habit; the aorist asks for it as a whole. The choice may be only a point of view. The same words of Jesus to Jairus appear as {πίστευε} (pisteue) in Mark 5:36 and {πίστευσον} (pisteuson) in Luke 8:50.

## The third person

Greek also gives commands in the third person: {ἀκουέτω} (akouetō) "let him hear", {λυσάτω} (lysatō) "let him loose".

## Forbidding

There are two ways: {μή} + present imperative, {μὴ φοβοῦ} (mē phobou) "do not fear"; and {μή} + aorist subjunctive, {μὴ νομίσητε} (mē nomisēte) "do not think".

## The plural looks like the indicative

{πιστεύετε} can be "you believe" or "believe!". The context decides.`),
  vocab: [
    V('μετανοέω', 'μετανοέω', 'to repent'),
    V('φοβέομαι', 'φοβέομαι', 'to fear'),
    V('νομίζω', 'νομίζω', 'to think, to suppose'),
    V('αἰτέω', 'αἰτέω', 'to ask for'),
    V('ἀκολουθέω', 'ἀκολουθέω', 'to follow'),
    V('ἑτοιμάζω', 'ἑτοιμάζω', 'to prepare'),
    V('μόνον', 'μόνον', 'only'),
    V('ναός', 'ναός', 'temple, sanctuary'),
    V('οὖς', 'οὖς', 'ear'),
  ],
  rules: [
    { n: '1', text: T('Aorist: {-σον} to one person, {-σατε} to several.') },
    { n: '2', text: T('Prohibition: {μή} + present imperative or {μή} + aorist subjunctive.') },
    { n: '3', text: T('The ending {-τω} is a third-person command: "let him…".') },
  ],
  notes: [
    { label: T('Not always "stop"'), text: T('{μή} with the present imperative sometimes asks to stop something already begun, sometimes forbids in general. The form alone does not decide; the scene shows it.') },
  ],
  examples: [
    { text: 'μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ', translit: 'metanoeite kai pisteuete en tō euangeliō', gloss: T('Repent and believe in the gospel.') },
    { text: 'μὴ φοβοῦ, μόνον πίστευε', translit: 'mē phobou, monon pisteue', gloss: T('Do not fear, only believe.') },
    { text: 'λύσατε τὸν ναὸν τοῦτον', translit: 'lysate ton naon touton', gloss: T('Destroy this temple.') },
    { text: 'ὃς ἔχει ὦτα ἀκούειν, ἀκουέτω', translit: 'hos echei ōta akouein, akouetō', gloss: T('He who has ears to hear, let him hear.') },
  ],
  tables: [
    { caption: T('The imperative of λύω'), head: [T('Person'), T('Present'), T('Aorist')], rows: [[T('you (one)'), 'λῦε', 'λῦσον'], [T('he, she, it'), 'λυέτω', 'λυσάτω'], [T('you (several)'), 'λύετε', 'λύσατε'], [T('they'), 'λυέτωσαν', 'λυσάτωσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἀκουέτω} means:'), options: [T('hear! (to several)'), T('let him hear'), T('he was hearing')], answer: 1, explanation: T('{-τω} is the third-person imperative ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {πιστεύω} in the aorist imperative, to one person: ___'), answer: 'πίστευσον', hint: T('Compare {λῦσον}.'), explanation: T('Stem + {-σον}, with no augment: "believe!".') },
    { kind: 'choose', prompt: T('Which sentence is a prohibition?'), options: [T('οὐκ ἀκούετε'), T('μὴ νομίσητε'), T('λύσατε')], answer: 1, explanation: T('{μή} with the aorist subjunctive forbids. {οὐκ ἀκούετε} only denies a fact: "you do not hear".') },
    { kind: 'match', prompt: T('Match the present imperative with the aorist.'), pairs: [{ a: 'λῦε', b: 'λῦσον' }, { a: 'λυέτω', b: 'λυσάτω' }, { a: 'λύετε', b: 'λύσατε' }, { a: 'πίστευε', b: 'πίστευσον' }], answer: [0, 1, 2, 3], explanation: T('The aorist adds {σ}; the person stays the same in each pair.') },
  ],
};
