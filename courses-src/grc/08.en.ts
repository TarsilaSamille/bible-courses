import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The past: imperfect and aorist'),
  subtitle: T('ἔλυον, ἔλυσα'),
  section: T('The verb'),
  bibleRef: ['JHN.3.16', 'MRK.2.13', 'LUK.17.27', 'ROM.4.3'],
  body: C(`Greek has two very common past tenses. Both carry a sign at the front, the augment.

## The augment

Before a consonant it is {ε-}: {λύω} (lyō) "I loose", {ἔλυον} (elyon) "I was loosing". If the verb begins with a vowel, the vowel lengthens: {ἀκούω}, {ἤκουον} (ēkouon) "I was hearing".

## The imperfect

It uses the present stem: {ἔλυον}, {ἔλυες}, {ἔλυεν}. It shows an action in progress or repeated in the past: {ἐδίδασκεν} (edidasken) "he was teaching, used to teach".

## The aorist

It adds {σ} and endings with {α}: {ἔλυσα}, {ἔλυσας}, {ἔλυσεν}. It presents the action as a whole, without looking inside it: {ἐπίστευσεν} (episteusen) "he believed". It does not say whether it was quick or long, single or repeated.

## {σ} and the consonants

{π}, {β}, {φ} + {σ} give {ψ}: {γράφω}, {ἔγραψα} (egrapsa). {κ}, {γ}, {χ} + {σ} give {ξ}: {διώκω}, {ἐδίωξα} (ediōxa). {τ}, {δ}, {θ} and often {ζ} drop out: {βαπτίζω}, {ἐβάπτισα} (ebaptisa).

## Contract verbs

The vowel lengthens before {σ}: {ἀγαπάω}, {ἠγάπησα} (ēgapēsa); {ποιέω}, {ἐποίησα} (epoiēsa).`),
  vocab: [
    V('λύω', 'λύω', 'to loose, to untie'),
    V('διδάσκω', 'διδάσκω', 'to teach'),
    V('διώκω', 'διώκω', 'to pursue, to persecute'),
    V('βαπτίζω', 'βαπτίζω', 'to baptize'),
    V('ἐσθίω', 'ἐσθίω', 'to eat'),
    V('πίνω', 'πίνω', 'to drink'),
    V('κηρύσσω', 'κηρύσσω', 'to proclaim'),
    V('ὄχλος', 'ὄχλος', 'crowd'),
    V('γάρ', 'γάρ', 'for'),
    V('δέ', 'δέ', 'but, and'),
  ],
  rules: [
    { n: '1', text: T('Imperfect: augment + present stem. Action in progress or repeated.') },
    { n: '2', text: T('Aorist: augment + {σ} + endings with {α}. Action seen as a whole.') },
    { n: '3', text: T('A verb beginning with {α} or {ε} mostly has {η} as its augment: {ἀγαπάω}, {ἠγάπησα}.') },
  ],
  notes: [
    { label: T('{Ἔλυον} has two subjects'), text: T('In the imperfect, "I" and "they" share one form: {ἔλυον}. In the aorist they differ: {ἔλυσα} "I loosed", {ἔλυσαν} "they loosed".') },
  ],
  examples: [
    { text: 'ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'ēgapēsen ho theos ton kosmon', gloss: T('God loved the world.') },
    { text: 'καὶ ἐδίδασκεν αὐτούς', translit: 'kai edidasken autous', gloss: T('And he was teaching them.') },
    { text: 'ἤσθιον, ἔπινον', translit: 'ēsthion, epinon', gloss: T('They were eating, they were drinking.') },
    { text: 'ἐπίστευσεν δὲ Ἀβραὰμ τῷ θεῷ', translit: 'episteusen de Abraam tō theō', gloss: T('And Abraham believed God.') },
  ],
  tables: [
    { caption: T('λύω in the past'), head: [T('Person'), T('Imperfect'), T('Aorist')], rows: [[T('I'), 'ἔλυον', 'ἔλυσα'], [T('you (one)'), 'ἔλυες', 'ἔλυσας'], [T('he, she, it'), 'ἔλυε(ν)', 'ἔλυσε(ν)'], [T('we'), 'ἐλύομεν', 'ἐλύσαμεν'], [T('you (several)'), 'ἐλύετε', 'ἐλύσατε'], [T('they'), 'ἔλυον', 'ἔλυσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('What does the aorist say about the action?'), options: [T('That it was quick.'), T('That it is not finished yet.'), T('It presents it as a whole.')], answer: 2, explanation: T('Length and repetition come from the context; the aorist does not tell them.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {βαπτίζω} in the aorist, "I": ___'), answer: 'ἐβάπτισα', hint: T('Augment at the front; {ζ} drops before {σ}.'), explanation: T('Augment {ἐ-}, loss of {ζ} and ending {-σα}: "I baptized".') },
    { kind: 'choose', prompt: T('{ἐλύομεν} is:'), options: [T('aorist, "we"'), T('present, "we"'), T('imperfect, "we"')], answer: 2, explanation: T('It has an augment, so it is not present; it has no {σα}, so it is not aorist.') },
    { kind: 'match', prompt: T('Match the present with the aorist.'), pairs: [{ a: 'γράφω', b: 'ἔγραψα' }, { a: 'ἀκούω', b: 'ἤκουσα' }, { a: 'διώκω', b: 'ἐδίωξα' }, { a: 'ποιέω', b: 'ἐποίησα' }], answer: [0, 1, 2, 3], explanation: T('{φσ} gives {ψ}, {κσ} gives {ξ}, and the vowel of the contract verb lengthens.') },
  ],
};
