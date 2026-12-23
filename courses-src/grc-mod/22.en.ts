import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Reading: the Lord\'s Prayer'),
  subtitle: T('Πάτερ ἡμῶν · Πατέρα μας'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`In Greek Orthodox churches the Lord's Prayer is still said in ancient Greek. With what you know, you can already follow Matthew 6:9-13. The modern phrases here are explanations, not a published translation.

## The opening

{πάτερ ἡμῶν} "our Father": {πάτερ} is the ancient vocative; today, {Πατέρα μας}. {ὁ ἐν τοῖς οὐρανοῖς} "who are in the heavens" uses {ἐν} with the dative; today, {στους ουρανούς}.

## Three wishes

{ἁγιασθήτω}, {ἐλθάτω}, {γενηθήτω} are commands in the third person: "may it be made holy", "may it come", "may it be done". Modern Greek lost that form and uses {ας}: {ας έρθει η βασιλεία σου} "may your kingdom come".

## The bread

{τὸν ἄρτον ἡμῶν}: the ancient word for bread is {ἄρτος}, today's is {ψωμί}. {δὸς ἡμῖν} "give us" is now {δώσε μας}. {σήμερον} became {σήμερα}.

## Forgiveness

{ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν} "forgive us our debts". Today "forgive" is {συγχωρώ}, and "debt" is {χρέος}.

## The prohibition

{μὴ εἰσενέγκῃς ἡμᾶς} "do not lead us": {μή} with the subjunctive, like today's {μη}.`),
  vocab: [
    V('προσευχή', 'προσευχή', 'prayer'),
    V('συγχωρώ', 'συγχωρώ', 'to forgive'),
    V('χρέος', 'χρέος', 'debt'),
    V('πειρασμός', 'πειρασμός', 'temptation'),
    V('πονηρός', 'πονηρός', 'evil'),
    V('ἄρτος', 'ἄρτος', 'bread, in ancient Greek'),
    V('ορθόδοξος', 'ορθόδοξος', 'Orthodox'),
    V('Αμήν', 'αμήν', 'amen'),
    V('όπως', 'όπως', 'as, just as'),
  ],
  rules: [
    { n: '1', text: T('Ancient third-person command: {ἐλθάτω}. Today: {ας έρθει}.') },
    { n: '2', text: T('{ἡμῶν} "our" is now {μας}; {ἡμῖν} "to us" is {μας} too.') },
    { n: '3', text: T('{μή} forbids, then and now.') },
  ],
  notes: [
    { label: T('Our and your sounded alike'), text: T('In today\'s pronunciation {ἡμῶν} "our" and {ὑμῶν} "your" are read the same way, imón. {μας} and {σας} remove the confusion.') },
  ],
  examples: [
    { text: 'πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς', translit: 'páter imón o en tis uranís', gloss: T('Ancient Greek: Our Father, who are in the heavens.') },
    { text: 'ἐλθάτω ἡ βασιλεία σου', translit: 'eltháto i vasilía su', gloss: T('Ancient Greek: May your kingdom come.') },
    { text: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον', translit: 'ton árton imón ton epiúsion dhos imín símeron', gloss: T('Ancient Greek: Give us today our daily bread.') },
    { text: 'Δώσε μας σήμερα το ψωμί μας.', translit: 'dhóse mas símera to psomí mas', gloss: T('Today\'s Greek: Give us our bread today.') },
  ],
  tables: [
    { caption: T('Ancient and modern'), head: [T('Matthew 6'), T('Today\'s Greek'), T('Meaning')], rows: [['πάτερ ἡμῶν', 'Πατέρα μας', T('our Father')], ['τὸ ὄνομά σου', 'το όνομά σου', T('your name')], ['ἐλθάτω', 'ας έρθει', T('may it come')], ['δὸς ἡμῖν', 'δώσε μας', T('give us')], ['σήμερον', 'σήμερα', T('today')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How does today\'s Greek express {ἐλθάτω} "may it come"?'), options: [T('έλα'), T('ας έρθει'), T('ήρθε')], answer: 1, explanation: T('A wish about a third person uses {ας}; {έλα} speaks to someone, and {ήρθε} is past.') },
  exercises: [
    { kind: 'fill', prompt: T('Put the {ἡμῶν} of {πάτερ ἡμῶν} into today\'s Greek: "Πατέρα ___".'), answer: 'μας', hint: T('"Our", after the noun.'), explanation: T('The modern possessive for "we" is {μας}.') },
    { kind: 'choose', prompt: T('In {τὸν ἄρτον ἡμῶν … δὸς ἡμῖν}, what is asked for?'), options: [T('forgiveness'), T('bread'), T('a name')], answer: 1, explanation: T('{ἄρτον} is the accusative of {ἄρτος}, the object of "give".') },
    { kind: 'match', prompt: T('Match the ancient with the modern.'), pairs: [{ a: 'ἄρτος', b: 'ψωμί' }, { a: 'σήμερον', b: 'σήμερα' }, { a: 'πάτερ', b: 'πατέρα' }, { a: 'ἐν τοῖς οὐρανοῖς', b: 'στους ουρανούς' }], answer: [0, 1, 2, 3], explanation: T('Only "bread" is a different word; the others changed their form.') },
  ],
};
