import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Commanding, asking and forbidding'),
  subtitle: T('audi! audite! noli timere!'),
  section: T('Verb tenses and moods'),
  bibleRef: ['PSA.21.2', 'LUK.2.10', 'JHN.4.7', 'EXO.20.13'],
  body: C(`The imperative gives a command or makes a request. The vocative says who is being addressed.

## The forms

For one person, take {-re} off the infinitive: {amare}, {ama}; {audire}, {audi}; {mittere}, {mitte}. For several, add {-te}: {amate}, {audite}. In the third conjugation {e} becomes {i}: {mittite}.

## The short ones

Four verbs lose the final vowel for one person: {dic} "say", {duc} "lead", {fac} "do", {fer} "carry". The verb {sum} has {esto} "be" and {estote} "be", to several.

## Deponents

The form for one person looks like an infinitive: {sequere me} "follow me". For several it is {sequimini}.

## Forbidding

The most common way is {noli}, to one, or {nolite}, to several, with an infinitive: {noli timere} "do not be afraid". {ne} is also used with the present subjunctive or with a form in {-eris}: {ne timeas}, {ne discesseris} "do not go away".

## The commandments

They use {non} with the future: {non occides} "you shall not kill".`),
  vocab: [
    V('noli', 'nolo', 'do not (+ infinitive), to one person'),
    V('nolite', 'nolo', 'do not (+ infinitive), to several'),
    V('estote', 'sum', 'be, to several'),
    V('duco', 'duco', 'to lead (inf. ducere)'),
    V('fero', 'fero', 'to carry, to bear (inf. ferre)'),
    V('occido', 'occido', 'to kill (inf. occidere)'),
    V('derelinquo', 'derelinquo', 'to forsake (perf. dereliqui)'),
    V('discedo', 'discedo', 'to go away (perf. discessi)'),
    V('quare', 'quare', 'why'),
    V('auxilium', 'auxilium', 'help (n.)'),
  ],
  rules: [
    { n: '1', text: T('Imperative to one: infinitive without {-re}. To several: with {-te}.') },
    { n: '2', text: T('{noli} or {nolite} + infinitive forbids.') },
    { n: '3', text: T('{dic}, {duc}, {fac}, {fer} have no final vowel.') },
  ],
  notes: [
    { label: T('The numbering of the Psalms'), text: T('The psalm that begins {Deus, Deus meus} is 21 in the Vulgate and 22 in most modern Bibles. Through much of the book the difference is one number.') },
  ],
  examples: [
    { text: 'Deus, Deus meus, respice in me: quare me dereliquisti?', gloss: T('God, my God, look at me: why have you forsaken me?') },
    { text: 'Da mihi bibere.', gloss: T('Give me something to drink.') },
    { text: 'Nolite timere', gloss: T('Do not be afraid.') },
    { text: 'Non occides.', gloss: T('You shall not kill.') },
  ],
  tables: [
    { caption: T('The imperative'), head: [T('Verb'), T('To one'), T('To several'), T('Meaning')], rows: [['amo', 'ama', 'amate', T('love')], ['habeo', 'habe', 'habete', T('have')], ['mitto', 'mitte', 'mittite', T('send')], ['audio', 'audi', 'audite', T('hear')], ['facio', 'fac', 'facite', T('do')], ['dico', 'dic', 'dicite', T('say')], ['sum', 'es, esto', 'este, estote', T('be')], ['sequor', 'sequere', 'sequimini', T('follow')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"Come!", to several, is:'), options: [T('Venite!'), T('Veni!'), T('Venitis!')], answer: 0, explanation: T('The imperative to several ends in {-te}. {venitis} is the present, "you come".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in, speaking to one person: "___ timere, Maria" ("do not be afraid, Mary").'), answer: 'Noli', hint: T('It comes before the infinitive and is singular.'), explanation: T('To forbid one person use {noli} with the infinitive; several, {nolite}.') },
    { kind: 'choose', prompt: T('{Sequere me!} is:'), options: [T('Follow me!'), T('He follows me.'), T('I follow.')], answer: 0, explanation: T('{sequor} is deponent, and its command form to one person ends in {-re}.') },
    { kind: 'match', prompt: T('Match the command with its meaning.'), pairs: [{ a: 'dic', b: T('say') }, { a: 'fac', b: T('do') }, { a: 'audi', b: T('hear') }, { a: 'duc', b: T('lead') }], answer: [0, 1, 2, 3], explanation: T('{dic}, {fac} and {duc} are short forms; {audi} is the infinitive without {-re}.') },
  ],
};
