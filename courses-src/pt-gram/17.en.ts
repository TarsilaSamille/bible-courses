import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Reading: Psalm 23.1-4, part by part'),
  subtitle: T('nada me faltará'),
  section: T('The clause and its parts'),
  bibleRef: ['PSA.23.1-4'],
  body: C(`Analyse in the same order each time: find the verb, then the subject, then the complements and finally the adverbials.

## Verse 1

{O SENHOR é o meu pastor} "The LORD is my shepherd". {é} is a linking verb. The subject is {o SENHOR}, and {o meu pastor} is the subject complement. In {nada me faltará} "nothing will be lacking to me", the verb is {faltará}. What will not be lacking? {nada}: that is the subject. {me}, "to me", is the indirect object.

## Verse 2

{guia-me mansamente a águas tranquilas} "he gently leads me to quiet waters": the subject is understood, he, the LORD. The clause before it, {Deitar-me faz} "he makes me lie down", is a special construction with an infinitive and is left out of this analysis. {me} is the direct object. {mansamente} is an adverbial of manner, and {a águas tranquilas} of place.

## Verse 3

{Refrigera a minha alma} "He refreshes my soul". {a minha alma} is the direct object of {refrigera}.

## Verse 4

{não temeria mal algum} "I would fear no evil". The understood subject is {eu}, and {mal algum} is the direct object. In {a tua vara e o teu cajado me consolam} "your rod and your staff comfort me", the subject is compound and the verb is plural. {me} is the direct object: one comforts someone.`),
  vocab: [
    V('análise', 'análise', 'analysis'),
    V('nada', 'nada', 'nothing'),
    V('faltará', 'faltar', 'will be lacking'),
    V('guia', 'guiar', 'leads'),
    V('tranquilas', 'tranquilo', 'quiet'),
    V('refrigera', 'refrigerar', 'refreshes'),
    V('alma', 'alma', 'soul'),
    V('vale', 'vale', 'valley'),
    V('justiça', 'justiça', 'righteousness, justice'),
  ],
  rules: [
    { n: '1', text: T('Order of analysis: verb, subject, complements, adverbials.') },
    { n: '2', text: T('{me} can be a direct or an indirect object: the verb decides.') },
    { n: '3', text: T('A negative word such as {nada} can be the subject.') },
  ],
  notes: [
    { label: T('How to test {me}'), text: T('Change {me} to the third person. {guia-o} "he leads him": direct object. {nada lhe faltará} "nothing will be lacking to him": indirect object. Portuguese tells {o} from {lhe}, and that shows the role.') },
  ],
  examples: [
    { text: 'O SENHOR é o meu pastor; nada me faltará', gloss: T('The LORD is my shepherd; nothing will be lacking to me. Subject complement in the first clause; "nada" is the subject of the second.') },
    { text: 'Refrigera a minha alma', gloss: T('He refreshes my soul. Understood subject, direct transitive verb, direct object.') },
    { text: 'tu estás comigo', gloss: T('You are with me. "Comigo" shows company: an adverbial.') },
  ],
  tables: [
    { caption: T('Analysis chart'), head: [T('Clause'), T('Subject'), T('Complement')], rows: [['O SENHOR é o meu pastor', 'o SENHOR', T('o meu pastor, subject complement')], ['nada me faltará', 'nada', T('me, indirect object')], ['guia-me', '(ele)', T('me, direct object')], ['não temeria mal algum', '(eu)', T('mal algum, direct object')], ['a tua vara e o teu cajado me consolam', 'a tua vara e o teu cajado', T('me, direct object')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {nada me faltará}, {nada} is:'), options: [T('direct object'), T('adverbial'), T('subject')], answer: 2, explanation: T('What will not be lacking? {nada}. The verb agrees with it.') },
  exercises: [
    { kind: 'fill', prompt: T('If the psalm spoke about "him", {guia-me} would be "guia-___".'), answer: 'o', hint: T('It is the masculine direct object pronoun.'), explanation: T('{guiar} is a direct transitive verb and takes {o}, not {lhe}.') },
    { kind: 'choose', prompt: T('What is the subject of {Refrigera a minha alma}?'), options: [T('a minha alma'), T('understood: I'), T('understood: he, the LORD')], answer: 2, explanation: T('The verb is third person and refers back to {o SENHOR} in verse 1. {a minha alma} receives the action.') },
    { kind: 'match', prompt: T('Match the words of the psalm with their role.'), pairs: [{ a: 'o meu pastor', b: T('subject complement') }, { a: 'mansamente', b: T('adverbial of manner') }, { a: 'a tua vara e o teu cajado', b: T('compound subject') }, { a: 'mal algum', b: T('direct object') }], answer: [0, 1, 2, 3], explanation: T('Go back to the verb of each clause and ask the question from there.') },
  ],
};
