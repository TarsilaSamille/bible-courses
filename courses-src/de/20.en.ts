import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Verbs that split'),
  subtitle: T('aufstehen: ich stehe auf'),
  section: T('Verbs'),
  bibleRef: ['REV.3.20', 'PSA.121.1', 'JHN.1.11'],
  body: C(`Many verbs carry a small word in front, such as {auf}, {an}, {aus}, {ein}, {mit}, {vor}, {zu}, {zurück}. It changes the meaning, much like "get" and "get up": {stehen} is "to stand"; {aufstehen}, "to get up".

## In the present it goes to the end

{Ich stehe um sechs Uhr auf} "I get up at six o'clock". The conjugated verb stays second and the particle closes the sentence. So read to the full stop before translating: {Er macht die Tür auf} is "he opens the door"; {Er macht die Tür zu}, "he closes the door".

## When it stays joined

In the infinitive the word is whole: {Ich will aufstehen} "I want to get up". If there is {zu}, it goes in the middle: {aufzustehen}. In a clause with the verb at the end it is whole as well: {dass er aufsteht} "that he gets up".

## How to recognize it

The stress falls on the particle: AUFstehen, ANkommen "to arrive". That is how it differs from the prefixes that do not separate, the subject of the next lesson.`),
  vocab: [
    V('aufstehen', 'aufstehen', 'to get up'),
    V('ankommen', 'ankommen', 'to arrive'),
    V('anklopfen', 'anklopfen', 'to knock'),
    V('aufnehmen', 'aufnehmen', 'to receive, take in'),
    V('aufheben', 'aufheben', 'to lift up'),
    V('einschlafen', 'einschlafen', 'to fall asleep'),
    V('zurückkommen', 'zurückkommen', 'to come back'),
    V('aufmachen', 'aufmachen', 'to open'),
    V('zumachen', 'zumachen', 'to close'),
    V('stehen', 'stehen', 'to stand'),
  ],
  rules: [
    { n: '1', text: T('In the present the particle goes to the end of the clause.') },
    { n: '2', text: T('In the infinitive and with the verb at the end, everything is joined.') },
    { n: '3', text: T('The stress falls on the particle: AUFstehen.') },
  ],
  notes: [
    { label: T('Look up the right word'), text: T('Before looking up the verb, check for a loose particle at the end. In {Er kommt morgen an} the verb to look up is {ankommen}, not {kommen}.') },
  ],
  examples: [
    { text: 'ich stehe vor der Tür und klopfe an', gloss: T('I stand at the door and knock.') },
    { text: 'Ich hebe meine Augen auf zu den Bergen', gloss: T('I lift up my eyes to the mountains.') },
    { text: 'und die Seinen nahmen ihn nicht auf', gloss: T('And his own did not receive him.') },
    { text: 'Das Kind schläft bald ein.', gloss: T('The child soon falls asleep.') },
  ],
  tables: [
    { caption: T('Same base, another particle'), head: [T('Infinitive'), T('Present'), T('Meaning')], rows: [['aufmachen', 'er macht auf', T('he opens')], ['zumachen', 'er macht zu', T('he closes')], ['ankommen', 'er kommt an', T('he arrives')], ['zurückkommen', 'er kommt zurück', T('he comes back')], ['mitkommen', 'er kommt mit', T('he comes along')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"I get up at six" is:'), options: [T('Ich aufstehe um sechs.'), T('Ich auf stehe um sechs.'), T('Ich stehe um sechs auf.')], answer: 2, explanation: T('The verb stays second and {auf} goes to the end.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {aufmachen}: "Er macht die Tür ___" ("He opens the door").'), answer: 'auf', hint: T('The particle of the verb is missing.'), explanation: T('The particle comes loose and closes the sentence.') },
    { kind: 'choose', prompt: T('Which verb do you look up for "Er kommt heute zurück"?'), options: [T('kommen'), T('ankommen'), T('zurückkommen')], answer: 2, explanation: T('{zurück} at the end belongs to the verb: "he is coming back today".') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'aufstehen', b: T('to get up') }, { a: 'ankommen', b: T('to arrive') }, { a: 'einschlafen', b: T('to fall asleep') }, { a: 'zumachen', b: T('to close') }], answer: [0, 1, 2, 3], explanation: T('{ein} in {einschlafen} marks the entry into sleep; {zu} in {zumachen} marks closing.') },
  ],
};
