import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Reading: Romans 12:1-2'),
  subtitle: T('Vi esorto dunque, fratelli'),
  section: T('Readings and review'),
  bibleRef: ['ROM.12.1-2', 'ROM.8.31'],
  body: C(`Paul moves from teaching to appeal. The text brings together pronouns, commands and the {congiuntivo}.

## Verse 1

{Vi esorto dunque}: {vi} "you" before the verb, {dunque} "therefore" because the appeal comes from what he has already said. {a presentare i vostri corpi} "to present your bodies": {esortare a} + infinitive. {gradito a Dio} "pleasing to God".

## Verse 2

{Non conformatevi} is a prohibition with "voi": {non} + present, and the pronoun attached at the end. {ma siate trasformati} "but be transformed": {siate} is the "voi" command of {essere}, and the whole is passive. The change is received.

{mediante il rinnovamento} "through the renewal". {affinché conosciate} "so that you may know": {affinché} with the {congiuntivo}. {quale sia la volontà} "what the will is": an indirect question also uses the {congiuntivo}.`),
  vocab: [
    V('esortare', 'esortare', 'to urge'),
    V('corpo', 'corpo', 'body'),
    V('sacrificio', 'sacrificio', 'sacrifice'),
    V('vivente', 'vivente', 'living'),
    V('gradito', 'gradito', 'pleasing'),
    V('culto', 'culto', 'worship'),
    V('conformare', 'conformare', 'to conform'),
    V('trasformare', 'trasformare', 'to transform'),
    V('rinnovamento', 'rinnovamento', 'renewal'),
    V('mente', 'mente', 'mind'),
  ],
  rules: [
    { n: '1', text: T('{esortare a} + infinitive.') },
    { n: '2', text: T('{siate} + participle = passive command.') },
    { n: '3', text: T('Indirect question in careful writing: {congiuntivo}.') },
  ],
  notes: [
    { label: T('Mente and -mente'), text: T('{la mente} is a feminine noun, "the mind". The adverb ending {-mente} grew out of it.') },
  ],
  examples: [
    { text: 'Non conformatevi a questo mondo', gloss: T('Do not conform to this world.') },
    { text: 'ma siate trasformati mediante il rinnovamento della vostra mente', gloss: T('But be transformed by the renewal of your mind.') },
    { text: 'Se Dio è per noi chi sarà contro di noi?', gloss: T('If God is for us, who will be against us?') },
  ],
  tables: [
    { caption: T('The verbs of the text'), head: [T('Form'), T('What it is')], rows: [['vi esorto', T('present with pronoun')], ['non conformatevi', T('prohibition with "voi"')], ['siate trasformati', T('passive command')], ['affinché conosciate', T('purpose, congiuntivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{siate trasformati} shows that the change:'), options: [T('is already over'), T('is received'), T('is forbidden')], answer: 1, explanation: T('It is passive: someone else transforms, and the person lets it happen.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Vi esorto ___ presentare i vostri corpi".'), answer: 'a', hint: T('A one-letter preposition.'), explanation: T('{esortare} takes {a} before the infinitive.') },
    { kind: 'choose', prompt: T('{dunque} links the appeal:'), options: [T('to a condition'), T('to what came before'), T('to a contrast')], answer: 1, explanation: T('"Therefore" draws the consequence of what was said.') },
    { kind: 'match', prompt: T('Match the Italian with its meaning.'), pairs: [{ a: 'corpi', b: T('bodies') }, { a: 'gradito', b: T('pleasing') }, { a: 'mediante', b: T('by means of') }, { a: 'rinnovamento', b: T('renewal') }], answer: [0, 1, 2, 3], explanation: T('{rinnovamento} comes from {nuovo} "new".') },
  ],
};
