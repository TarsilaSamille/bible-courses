import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('The future'),
  subtitle: T('ich werde bleiben; morgen komme ich'),
  section: T('Verbs'),
  bibleRef: ['PSA.23.6', 'LUK.23.43', 'REV.21.3'],
  body: C(`The future is formed with {werden} in the present and the infinitive at the end: {Er wird bei ihnen wohnen} "he will dwell with them".

## The present is enough

If a word already shows the time, German keeps the present: {Morgen komme ich} "I am coming tomorrow". {werden} appears more in promises, predictions and solemn texts, and so it is frequent in the Bible.

## A guess

{werden} with {wohl} "probably" can speak of the present: {Er wird wohl schlafen} "he is probably asleep".

## Three uses of werden

On its own it is "to become": {Es wird Nacht}. With an infinitive it is the future: {Es wird regnen} "it will rain". With a participle it is the passive, the subject of the next lesson. Look at the end of the sentence to know which one it is.

## wollen is not the future

{Ich will gehen} is "I want to go", not "I will go": it speaks of wishing, not of time. In the 1912 Bible, though, {ich will} appears in promises, where the speaker's will already guarantees what is to come: {ich will euch erquicken} "I will refresh you".`),
  vocab: [
    V('regnen', 'regnen', 'to rain'),
    V('wohl', 'wohl', 'probably; well'),
    V('erquicken', 'erquicken', 'to refresh'),
    V('das Paradies', 'Paradies', 'paradise'),
    V('immerdar', 'immerdar', 'forevermore (old)'),
    V('das Volk', 'Volk', 'people'),
    V('die Träne', 'Träne', 'tear'),
    V('der Tod', 'Tod', 'death'),
    V('versprechen', 'versprechen', 'to promise'),
  ],
  rules: [
    { n: '1', text: T('Future: {werden} in second place + infinitive at the end.') },
    { n: '2', text: T('With {morgen}, {bald} and such words, the present is usually enough.') },
    { n: '3', text: T('{ich will} is "I want"; {ich werde} forms the future.') },
  ],
  notes: [
    { label: T('mir wird nichts mangeln'), text: T('In Psalm 23:1 the subject is {nichts} "nothing", and {mir} is dative: "nothing will be lacking to me". {wird} agrees with {nichts}.') },
  ],
  examples: [
    { text: 'und ich werde bleiben im Hause des HERRN immerdar', gloss: T('And I will remain in the house of the Lord forever.') },
    { text: 'Heute wirst du mit mir im Paradiese sein.', gloss: T('Today you will be with me in paradise.') },
    { text: 'und er wird bei ihnen wohnen, und sie werden sein Volk sein', gloss: T('And he will dwell with them, and they will be his people.') },
    { text: 'Morgen regnet es.', gloss: T('It is going to rain tomorrow.') },
  ],
  tables: [
    { caption: T('Three uses of werden'), head: [T('With'), T('Example'), T('Meaning')], rows: [[T('noun or adjective'), 'Es wird Nacht.', T('night is falling')], [T('infinitive'), 'Er wird kommen.', T('he will come')], [T('participle'), 'Er wird geliebt.', T('he is loved')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He will come tomorrow" is:'), options: [T('Er wird morgen kommt.'), T('Er werdet morgen kommen.'), T('Er wird morgen kommen.')], answer: 2, explanation: T('{er wird} plus the infinitive {kommen} at the end.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {werden}: "Du ___ mit mir im Paradies sein" ("You will be with me in paradise").'), answer: 'wirst', hint: T('Present with {du}; the vowel changes.'), explanation: T('{du wirst} plus {sein} at the end forms the future.') },
    { kind: 'choose', prompt: T('In present-day German "Ich will gehen" means:'), options: [T('I will go tomorrow'), T('I have to go'), T('I want to go')], answer: 2, explanation: T('{will} comes from {wollen} "to want". The future would be {ich werde gehen}.') },
    { kind: 'match', prompt: T('Match the sentence with what the verb expresses.'), pairs: [{ a: 'Es wird Nacht.', b: T('change') }, { a: 'Es wird regnen.', b: T('future') }, { a: 'Er wird wohl schlafen.', b: T('guess') }, { a: 'Er will schlafen.', b: T('wish') }], answer: [0, 1, 2, 3], explanation: T('{wohl} turns the prediction into a guess about now.') },
  ],
};
