import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Reading: Psalm 23'),
  subtitle: T('Der HERR ist mein Hirte'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Read the whole psalm aloud and then return to each part.

## Verses 1 to 3

{mir wird nichts mangeln}: future with {wird}; the subject is {nichts}, and {mir} is dative. In {er weidet mich} "he pastures me", {mich} is accusative. {auf grüner Aue} "in a green meadow" is dative: there is no article, and the adjective takes the ending of {der}. {um seines Namens willen} "for his name's sake" is genitive: {um … willen} embraces the noun, just as English "for … sake" does.

## Verse 4

{ob ich schon wanderte} "even though I walked": today one would say {auch wenn}. {im finstern Tal} "in the dark valley" answers {wo?}, dative. In {fürchte ich} the verb comes before the subject, because the dependent clause opened the sentence.

## Verse 5

{vor mir} is "before me", and {einen Tisch} is what is prepared. {schenkest … voll ein} comes from {einschenken} "to pour a drink": you fill my cup.

## Verse 6

{Gutes} is an adjective turned into a noun: "what is good". {werden mir folgen} is future, with the dative. {im Hause} has an old dative {-e}; today, {im Haus}.`),
  vocab: [
    V('mangeln', 'mangeln', 'to be lacking'),
    V('weiden', 'weiden', 'to pasture'),
    V('die Aue', 'Aue', 'meadow'),
    V('führen', 'führen', 'to lead'),
    V('finster', 'finster', 'dark'),
    V('das Tal', 'Tal', 'valley'),
    V('das Unglück', 'Unglück', 'harm, misfortune'),
    V('der Stab', 'Stab', 'staff'),
    V('der Feind', 'Feind', 'enemy'),
    V('das Haupt', 'Haupt', 'head (elevated)'),
  ],
  rules: [
    { n: '1', text: T('{mangeln}: what is lacking is the subject, and the person is in the dative.') },
    { n: '2', text: T('Dependent clause first: the main verb follows at once.') },
    { n: '3', text: T('{um … willen} "for the sake of" takes the genitive.') },
  ],
  notes: [
    { label: T('Old forms in the psalm'), text: T('{führet}, {erquicket}, {salbest}, {schenkest} are now {führt}, {erquickt}, {salbst}, {schenkst}. {Stecken} is an old word for "stick, rod".') },
  ],
  examples: [
    { text: 'Der HERR ist mein Hirte; mir wird nichts mangeln.', gloss: T('The Lord is my shepherd; I shall lack nothing.') },
    { text: 'Er weidet mich auf grüner Aue und führet mich zum frischen Wasser.', gloss: T('He pastures me in a green meadow and leads me to fresh water.') },
    { text: 'fürchte ich kein Unglück; denn du bist bei mir', gloss: T('I fear no harm, for you are with me.') },
    { text: 'Gutes und Barmherzigkeit werden mir folgen mein Leben lang', gloss: T('Goodness and mercy will follow me all my life long.') },
  ],
  tables: [
    { caption: T('mich or mir in the psalm'), head: [T('Verse'), T('German'), T('Case'), T('Reason')], rows: [['1', 'mir wird nichts mangeln', T('dative'), 'mangeln'], ['2', 'er weidet mich', T('accusative'), T('direct object')], ['4', 'du bist bei mir', T('dative'), 'bei'], ['4', 'trösten mich', T('accusative'), T('direct object')], ['6', 'werden mir folgen', T('dative'), 'folgen']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the subject of {mir wird nichts mangeln}?'), options: [T('mir'), T('der HERR'), T('nichts')], answer: 2, explanation: T('{mir} is dative and cannot be the subject; what "will be lacking" is {nichts}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "denn du bist bei ___" ("for you are with me").'), answer: 'mir', hint: T('{bei} takes the dative.'), explanation: T('The dative of {ich} is {mir}; {mich} is accusative.') },
    { kind: 'choose', prompt: T('Which verb is in {du schenkest mir voll ein}?'), options: [T('schenken "to give as a gift"'), T('einschlafen "to fall asleep"'), T('einschenken "to pour a drink"')], answer: 2, explanation: T('The particle {ein} at the end belongs to the verb and changes its meaning.') },
    { kind: 'match', prompt: T('Match the noun with its meaning.'), pairs: [{ a: 'Hirte', b: T('shepherd') }, { a: 'Tal', b: T('valley') }, { a: 'Feind', b: T('enemy') }, { a: 'Stab', b: T('staff') }], answer: [0, 1, 2, 3], explanation: T('{der Hirte} is one of the masculines that gain {-n}: {den Hirten}.') },
  ],
};
