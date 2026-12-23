import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Eight irregular verbs'),
  subtitle: T('aller, venir, faire, dire, pouvoir, vouloir, devoir, savoir'),
  section: T('Verbs'),
  bibleRef: ['JHN.14.2', 'JHN.14.5-6', 'JHN.15.5'],
  body: C(`These verbs appear on every page. It pays to memorize the present.

## Go and come

{je vais} "I go", {je viens} "I come". With another verb, both change the time of the sentence:

{aller} + infinitive speaks of the near future: {je vais parler} "I am going to speak". {venir de} + infinitive speaks of what has just happened: {je viens de parler} "I have just spoken".

## Do and say

{je fais} "I do, I make", {je dis} "I say". Watch the {vous} forms: {vous faites}, {vous dites}, with no {-ez}.

## Can, want, must

{je peux} "I can", {je veux} "I want", {je dois} "I must". The infinitive follows directly: {je veux lire} "I want to read". With {nous} and {vous} the vowel changes: {nous pouvons}, {nous voulons}, {nous devons}. With {ils} it does not: {ils peuvent}, {ils veulent}, {ils doivent}.

## Two verbs for to know

{je sais} comes from {savoir}: knowing a fact or knowing how. {je connais} comes from {connaître}: knowing a person or a place. {je sais lire} "I can read, I know how"; {je connais Marie} "I know Mary".`),
  vocab: [
    V('aller', 'aller', 'to go'),
    V('venir', 'venir', 'to come'),
    V('faire', 'faire', 'to do, to make'),
    V('dire', 'dire', 'to say'),
    V('pouvoir', 'pouvoir', 'can, to be able'),
    V('vouloir', 'vouloir', 'to want'),
    V('devoir', 'devoir', 'must, to have to'),
    V('savoir', 'savoir', 'to know (a fact)'),
    V('connaître', 'connaître', 'to know (a person)'),
    V('lire', 'lire', 'to read'),
    V('place', 'place', 'place'),
  ],
  rules: [
    { n: '1', text: T('{aller} + infinitive: near future. {venir de} + infinitive: recent past.') },
    { n: '2', text: T('{pouvoir}, {vouloir}, {devoir}, {savoir} + infinitive, with no preposition.') },
    { n: '3', text: T('{savoir} for facts; {connaître} for people and places.') },
  ],
  notes: [
    { label: T('ne on its own'), text: T('In literary style, {savoir} and {pouvoir} can be negated with {ne} alone. Thomas says {nous ne savons où tu vas} "we do not know where you are going", without {pas}.') },
  ],
  examples: [
    { text: 'Je vais vous préparer une place', gloss: T('I am going to prepare a place for you.') },
    { text: 'Nul ne vient au Père que par moi', gloss: T('No one comes to the Father except through me.') },
    { text: 'sans moi vous ne pouvez rien faire', gloss: T('Without me you can do nothing.') },
  ],
  tables: [
    { caption: T('Present of the irregular verbs'), head: [T('Verb'), 'je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles'], rows: [['aller', 'vais', 'vas', 'va', 'allons', 'allez', 'vont'], ['venir', 'viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], ['faire', 'fais', 'fais', 'fait', 'faisons', 'faites', 'font'], ['dire', 'dis', 'dis', 'dit', 'disons', 'dites', 'disent'], ['pouvoir', 'peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], ['vouloir', 'veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], ['devoir', 'dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], ['savoir', 'sais', 'sais', 'sait', 'savons', 'savez', 'savent']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Il vient de parler} means:'), options: [T('he is going to speak'), T('he wants to speak'), T('he has just spoken')], answer: 2, explanation: T('{venir de} + infinitive is a very recent past.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Vous ___ la vérité" (dire, present).'), answer: 'dites', hint: T('The form is irregular, as in {faire}.'), explanation: T('{vous dites}, {vous faites} and {vous êtes} do not end in {-ez}.') },
    { kind: 'choose', prompt: T('"I know Peter" is:'), options: [T('Je sais Pierre'), T('Je peux Pierre'), T('Je connais Pierre')], answer: 2, explanation: T('For people use {connaître}. {savoir} is for facts.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'vais', b: 'aller' }, { a: 'font', b: 'faire' }, { a: 'peux', b: 'pouvoir' }, { a: 'veulent', b: 'vouloir' }], answer: [0, 1, 2, 3], explanation: T('{aller}, {faire}, {pouvoir} and {vouloir} change the vowel or the root with the person.') },
  ],
};
