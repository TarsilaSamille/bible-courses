import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Reading: the Lord\'s Prayer and the accessory parts'),
  subtitle: T('O pão nosso de cada dia dá-nos hoje'),
  section: T('The clause and its parts'),
  bibleRef: ['MAT.6.9-13', 'LUK.1.32'],
  body: C(`Matthew 6:9-13 shows clearly the modifiers, the vocative and the free order of the sentence.

## The vocative

{Pai nosso, que estás nos céus} "Our Father, who are in heaven" calls on God. It is neither subject nor object: it stands outside the structure of the clause.

## Subjects after the verb

In {venha o teu Reino} "your Kingdom come", what is to come? {o teu Reino} is the subject. In {santificado seja o teu nome} "hallowed be your name" and {seja feita a tua vontade} "your will be done", the voice is passive, and the subject also comes after.

## The object in front

{O pão nosso de cada dia dá-nos hoje} "Give us today our daily bread" begins with the direct object. The subject is understood, {tu}. {nos} is the indirect object. {hoje} is an adverbial of time.

## The noun modifiers

Inside the object, the head is {pão}. {o}, {nosso} and {de cada dia} revolve around it: they are noun modifiers.

## The apposition

The prayer has no apposition. Luke 1:32 has one: {o trono de Davi, seu pai} "the throne of David, his father". {seu pai} explains who David is.`),
  vocab: [
    V('pai', 'pai', 'father'),
    V('céus', 'céu', 'heavens'),
    V('santificado', 'santificar', 'hallowed'),
    V('venha', 'vir', 'may it come'),
    V('reino', 'reino', 'kingdom'),
    V('vontade', 'vontade', 'will'),
    V('dívida', 'dívida', 'debt'),
    V('trono', 'trono', 'throne'),
    V('nome', 'nome', 'name'),
  ],
  rules: [
    { n: '1', text: T('Noun modifier: goes with a noun. Adverbial: gives the circumstance of the verb.') },
    { n: '2', text: T('The apposition explains a noun and usually stands between commas.') },
    { n: '3', text: T('The vocative calls and belongs neither to the subject nor to the predicate.') },
  ],
  notes: [
    { label: T('{nos} and {nós} in the text'), text: T('In {perdoa-nos as nossas dívidas, assim como nós perdoamos} "forgive us our debts, as we forgive", {nos} completes the verb and {nós}, with an accent, is the subject. {perdoamos} is in the present indicative.') },
  ],
  examples: [
    { text: 'Pai nosso, que estás nos céus', gloss: T('Our Father, who are in heaven. Vocative; "nosso" is a noun modifier of "Pai".') },
    { text: 'O pão nosso de cada dia dá-nos hoje', gloss: T('Give us today our daily bread. Direct object before the verb; "hoje" is an adverbial.') },
    { text: 'lhe dará o trono de Davi, seu pai', gloss: T('He will give him the throne of David, his father. "Seu pai" is in apposition to "Davi".') },
  ],
  tables: [
    { caption: T('Matthew 6, part by part'), head: [T('Words'), T('Role')], rows: [['Pai nosso', T('vocative')], ['o teu Reino', T('subject of "venha"')], ['a tua vontade', T('subject of "seja feita"')], ['o pão nosso de cada dia', T('direct object of "dá"')], ['hoje', T('adverbial of time')], ['na terra', T('adverbial of place')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {venha o teu Reino}, {o teu Reino} is:'), options: [T('vocative'), T('subject'), T('direct object')], answer: 1, explanation: T('It is the Kingdom that is to come. The subject is after the verb.') },
  exercises: [
    { kind: 'fill', prompt: T('The understood subject of {livra-nos do mal} "deliver us from evil" is the pronoun ___.'), answer: 'tu', hint: T('The prayer addresses one person, in the second person singular.'), explanation: T('{livra} is the imperative of {tu}. With {vós} it would be {livrai}.') },
    { kind: 'choose', prompt: T('In {o pão nosso}, {nosso} is:'), options: [T('apposition'), T('noun modifier'), T('indirect object')], answer: 1, explanation: T('The possessive goes with the noun {pão}, inside the same part.') },
    { kind: 'match', prompt: T('Match the words with their role.'), pairs: [{ a: 'hoje (dá-nos hoje)', b: T('adverbial') }, { a: 'de cada dia (pão de cada dia)', b: T('noun modifier') }, { a: 'seu pai (Davi, seu pai)', b: T('apposition') }, { a: 'Pai nosso (Pai nosso, livra-nos)', b: T('vocative') }], answer: [0, 1, 2, 3], explanation: T('{hoje} goes with the verb; {de cada dia} and {seu pai} go with nouns; {Pai nosso} calls.') },
  ],
};
