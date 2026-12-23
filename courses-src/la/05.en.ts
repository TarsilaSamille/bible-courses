import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Essential verbs'),
  subtitle: T('eo, venio, habeo, facio, dico, possum, volo'),
  section: T('Verb tenses and moods'),
  bibleRef: ['JHN.14.28', 'JHN.15.5', 'JHN.4.17'],
  body: C(`The ending of a Latin verb says who acts, so the pronoun can be left out: {venio} "I come", {venis} "you come".

## The personal endings

They come back in nearly all verbs: {-o} or {-m} "I", {-s} "you" for one person, {-t} "he, she, it", {-mus} "we", {-tis} "you" for several, {-nt} "they".

## Go and come

{eo} "I go" is short and irregular: {eo}, {is}, {it}, {imus}, {itis}, {eunt}. The Vulgate often uses {vado}, with the same meaning. {venio} is "I come".

## Have, do, say

{habeo} "I have", {facio} "I do, I make", {dico} "I say". A Latin dictionary lists the verb under this "I" form, not under the infinitive.

## Can and want

{possum} "I can" is related to {sum}: {potes}, {potest}, {possumus}. {volo} is "I want", {vis} "you want", {vult} "he wants". Both take an infinitive: {venire possum} "I can come".

## Where and where to

{in} + ablative is place: {in terra} "on the land". {in} + accusative is movement: {in terram} "onto the land".`),
  vocab: [
    V('eo', 'eo', 'to go (inf. ire)'),
    V('vado', 'vado', 'to go (inf. vadere)'),
    V('venio', 'venio', 'to come (inf. venire)'),
    V('habeo', 'habeo', 'to have (inf. habere)'),
    V('facio', 'facio', 'to do, to make (inf. facere)'),
    V('dico', 'dico', 'to say (inf. dicere)'),
    V('possum', 'possum', 'to be able, can (inf. posse)'),
    V('volo', 'volo', 'to want (inf. velle)'),
    V('scio', 'scio', 'to know (inf. scire)'),
    V('nihil', 'nihil', 'nothing'),
    V('quo', 'quo', 'where to'),
  ],
  rules: [
    { n: '1', text: T('Endings: {-o} or {-m}, {-s}, {-t}, {-mus}, {-tis}, {-nt}.') },
    { n: '2', text: T('{possum} and {volo} + infinitive.') },
    { n: '3', text: T('{in} + ablative: where. {in} + accusative: where to.') },
  ],
  notes: [
    { label: T('Venit has two tenses'), text: T('{venit} can be "comes" or "came". The spelling is the same, and the context decides.') },
  ],
  examples: [
    { text: 'Vado, et venio ad vos.', gloss: T('I go, and I come to you.') },
    { text: 'sine me nihil potestis facere', gloss: T('Without me you can do nothing.') },
    { text: 'Non habeo virum.', gloss: T('I have no husband.') },
  ],
  tables: [
    { caption: T('The present of the essential verbs'), head: [T('Verb'), T('I'), T('you (one)'), T('he, she'), T('we'), T('you (several)'), T('they')], rows: [[T('go'), 'eo', 'is', 'it', 'imus', 'itis', 'eunt'], [T('come'), 'venio', 'venis', 'venit', 'venimus', 'venitis', 'veniunt'], [T('have'), 'habeo', 'habes', 'habet', 'habemus', 'habetis', 'habent'], [T('do, make'), 'facio', 'facis', 'facit', 'facimus', 'facitis', 'faciunt'], [T('say'), 'dico', 'dicis', 'dicit', 'dicimus', 'dicitis', 'dicunt'], [T('can'), 'possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'], [T('want'), 'volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We can" is:'), options: [T('potestis'), T('possunt'), T('possumus')], answer: 2, explanation: T('{-mus} is the "we" ending. In {possum}, as in {sum}, it appears in {-umus}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Servi ad dominum ___" ("the servants come to the master"; use {venio}).'), answer: 'veniunt', hint: T('Present, third person plural.'), explanation: T('"They" ends in {-nt}, and {venio} puts {-u-} before it.') },
    { kind: 'choose', prompt: T('{Servus in terram venit} speaks of:'), options: [T('staying on the land'), T('leaving the land'), T('movement to the land')], answer: 2, explanation: T('{in} with the accusative {terram} shows where one goes.') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'eunt', b: T('they go') }, { a: 'dicunt', b: T('they say') }, { a: 'volunt', b: T('they want') }, { a: 'faciunt', b: T('they do') }], answer: [0, 1, 2, 3], explanation: T('All end in {-nt}, "they". The stem shows the verb.') },
  ],
};
