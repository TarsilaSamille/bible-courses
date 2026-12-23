import { C, T, V } from '../shared.mts';

export default {
  id: 38,
  title: T('Final reading: Mark 4:35-41'),
  subtitle: T('Und der Wind legte sich'),
  section: T('Readings'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`A short story in the {Präteritum}. Read it in one go; the new words are in the vocabulary.

## Setting out

{des Abends} "in the evening" is a genitive of time. {Laßt uns hinüberfahren} is the command that includes the speaker: "let us cross over". {wie er im Schiff war} sends the verb to the end.

## The storm

{es erhob sich ein großer Windwirbel} "a great whirlwind arose": {es} opens the sentence, but the subject is {Windwirbel}, as in English "there arose". {warf Wellen in das Schiff} is accusative, destination. {schlief auf einem Kissen} is dative, place. {voll ward} is {voll wurde}: "became full".

## The word of Jesus

{Und er stand auf}: {aufstehen}, with the particle at the end. {Schweig und verstumme!} are two imperatives with {du}: he speaks to the sea as to a person. {der Wind legte sich}: literally "lay down", that is, it died down.

## The questions

{daß ihr keinen Glauben habt}: {keinen}, because {der Glaube} is masculine and the direct object. {sind ihm gehorsam} "are obedient to him": the adjective {gehorsam} takes the dative.`),
  vocab: [
    V('hinüberfahren', 'hinüberfahren', 'to cross over'),
    V('das Schiff', 'Schiff', 'ship, boat'),
    V('der Wind', 'Wind', 'wind'),
    V('die Welle', 'Welle', 'wave'),
    V('das Kissen', 'Kissen', 'cushion'),
    V('aufwecken', 'aufwecken', 'to wake up'),
    V('bedrohen', 'bedrohen', 'to threaten'),
    V('schweigen', 'schweigen', 'to be silent'),
    V('verstummen', 'verstummen', 'to fall silent'),
    V('die Stille', 'Stille', 'stillness'),
    V('furchtsam', 'furchtsam', 'fearful'),
    V('gehorsam', 'gehorsam', 'obedient'),
  ],
  rules: [
    { n: '1', text: T('{in das Schiff} is destination, accusative; {im Schiff} is place, dative.') },
    { n: '2', text: T('An opening {es} may just hold the place; the subject comes later.') },
    { n: '3', text: T('Strong pasts in the text: {sprach}, {nahmen}, {warf}, {schlief}, {stand}.') },
  ],
  notes: [
    { label: T('Old and present-day'), text: T('{also daß} is now {sodass} "so that". {fragst du nichts darnach} is "do you not care?"; today one would say {kümmert es dich nicht}. {verderben} here is "to perish"; today people say {umkommen}.') },
  ],
  examples: [
    { text: 'Und er war hinten auf dem Schiff und schlief auf einem Kissen.', gloss: T('And he was at the back of the boat, asleep on a cushion.') },
    { text: 'Und er stand auf und bedrohte den Wind', gloss: T('And he got up and threatened the wind.') },
    { text: 'Und der Wind legte sich, und es ward eine große Stille.', gloss: T('And the wind died down, and there was a great stillness.') },
    { text: 'Wer ist der? denn Wind und Meer sind ihm gehorsam.', gloss: T('Who is this? For wind and sea obey him.') },
  ],
  tables: [
    { caption: T('From the past to the infinitive'), head: [T('In the text'), T('Infinitive'), T('Type')], rows: [['sprach', 'sprechen', T('strong')], ['ließen', 'lassen', T('strong')], ['erhob sich', 'sich erheben', T('strong')], ['warf', 'werfen', T('strong')], ['weckten auf', 'aufwecken', T('weak, separable')], ['bedrohte', 'bedrohen', T('weak')], ['legte sich', 'sich legen', T('weak')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why is {auf einem Kissen} dative?'), options: [T('It says where he was going'), T('{auf} takes the dative in any sentence'), T('It says where he was sleeping')], answer: 2, explanation: T('With {auf}, place takes the dative and destination the accusative.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {kein}: "Wie, daß ihr ___ Glauben habt?" ("How is it that you have no faith?").'), answer: 'keinen', hint: T('{der Glaube} is masculine and here the direct object.'), explanation: T('The masculine accusative takes {-en}, and {Glaube} also gains {-n}.') },
    { kind: 'choose', prompt: T('To whom does Jesus say {Schweig und verstumme!}?'), options: [T('to the disciples'), T('to the crowd'), T('to the sea')], answer: 2, explanation: T('The text says {sprach zu dem Meer}, and the imperative is singular.') },
    { kind: 'match', prompt: T('Match the past with the infinitive.'), pairs: [{ a: 'er schlief', b: 'schlafen' }, { a: 'er warf', b: 'werfen' }, { a: 'er sprach', b: 'sprechen' }, { a: 'er stand auf', b: 'aufstehen' }], answer: [0, 1, 2, 3], explanation: T('Knowing the three base forms lets you find each of them in the dictionary.') },
  ],
};
