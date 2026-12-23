import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Personal pronouns'),
  subtitle: T('yo te amo, se lo doy'),
  section: T('Pronouns'),
  bibleRef: ['JHN.10.27', 'JHN.21.15', 'LUK.10.35', 'JHN.1.10'],
  body: C(`A pronoun stands in for a noun. It changes with its role in the sentence.

## The doer

{yo}, {tú}, {él}, {ella}, {usted}, {nosotros}, {vosotros}, {ellos}, {ellas}, {ustedes}. A group of women says {nosotras}.

## The one who receives the action

{me}, {te}, {lo}, {la}, {nos}, {os}, {los}, {las}: {te amo} "I love you", {las conozco} "I know them". This is the direct object. A thing is {lo} or {la}, never a separate word for "it".

## To whom

Only the third person changes: {le}, {les}: {le doy pan} "I give him bread". This is the indirect object.

## The two together

The person first, then the thing: {me lo da} "he gives it to me". {le} and {les} become {se} before {lo}, {la}, {los}, {las}: {se lo doy} "I give it to him".

## The place

Before the conjugated verb, unlike English; at the end of an infinitive, a gerund or an order: {quiero verte} "I want to see you", {dímelo} "tell it to me". {Me llama} is "he calls me".

## After a preposition

{mí}, {ti}, {él}, {ella}: {para mí}, {a ti}. Often both appear, for emphasis: {a mí me ama} "it is me he loves".`),
  vocab: [
    V('yo', 'yo', 'I'),
    V('tú', 'tú', 'you'),
    V('él', 'él', 'he'),
    V('ella', 'ella', 'she'),
    V('nosotros', 'nosotros', 'we'),
    V('ellos', 'ellos', 'they'),
    V('me', 'me', 'me'),
    V('te', 'te', 'you'),
    V('lo', 'lo', 'him, it'),
    V('le', 'le', 'to him, to her'),
  ],
  rules: [
    { n: '1', text: T('Order: person + thing: {me lo}, {te la}, {nos los}.') },
    { n: '2', text: T('{le} or {les} + {lo} becomes {se lo}.') },
    { n: '3', text: T('Before a conjugated verb; attached to an infinitive, a gerund or an order.') },
  ],
  notes: [
    { label: T('le in place of lo'), text: T('The Reina-Valera uses {le} as a direct object for a man: {el mundo no le conoció} "the world did not know him". It is common in Spain and accepted in the singular. In the Americas it is {no lo conoció}.') },
  ],
  examples: [
    { text: 'y yo las conozco, y me siguen', gloss: T('And I know them, and they follow me.') },
    { text: 'tú sabes que te amo', gloss: T('You know that I love you.') },
    { text: 'yo te lo pagaré cuando regrese', gloss: T('I will repay you when I return.') },
  ],
  tables: [
    { caption: T('The pronouns'), head: [T('Doer'), T('Direct'), T('Indirect'), T('After preposition')], rows: [['yo', 'me', 'me', 'mí'], ['tú', 'te', 'te', 'ti'], ['él', 'lo', 'le', 'él'], ['ella', 'la', 'le', 'ella'], ['nosotros', 'nos', 'nos', 'nosotros'], ['vosotros', 'os', 'os', 'vosotros'], ['ellos', 'los', 'les', 'ellos'], ['ellas', 'las', 'les', 'ellas']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I give the bread to Peter", with two pronouns, is:'), options: [T('Le lo doy'), T('Lo le doy'), T('Se lo doy')], answer: 2, explanation: T('{le} becomes {se} before {lo}, and the person comes first.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {el libro} with a pronoun: "Leo el libro. ___ leo cada día".'), answer: 'lo', hint: T('Direct object, masculine singular.'), explanation: T('The pronoun agrees with the noun it replaces, in gender and number.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Quiero ver tú'), T('Quiero ver ti'), T('Quiero verte')], answer: 2, explanation: T('The pronoun is attached to the infinitive. {tú} is the doer, and {ti} goes only after a preposition.') },
    { kind: 'match', prompt: T('Match the subject with the direct object pronoun.'), pairs: [{ a: 'yo', b: 'me' }, { a: 'tú', b: 'te' }, { a: 'ella', b: 'la' }, { a: 'ellos', b: 'los' }], answer: [0, 1, 2, 3], explanation: T('Only in the third person does the direct object show gender.') },
  ],
};
