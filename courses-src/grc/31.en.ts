import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: the Lord\'s Prayer (Matthew 6:9-13)'),
  subtitle: T('πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`The prayer brings together nearly everything: cases, imperatives, aorists and pronouns.

## The address

{πάτερ} is the vocative of {πατήρ}. {ὁ ἐν τοῖς οὐρανοῖς} "the one in heaven": the article turns a phrase with a preposition into a description.

## Three requests in "let it"

{ἁγιασθήτω τὸ ὄνομά σου}, {ἐλθάτω ἡ βασιλεία σου}, {γενηθήτω τὸ θέλημά σου}. These are third-person aorist imperatives, with {-τω}. The verb comes first, and the subject ends in {σου} "your". {ἁγιασθήτω} is passive: "may it be made holy".

## The requests to "you"

{δὸς ἡμῖν} "give us" and {ἄφες ἡμῖν} "forgive us" are aorist imperatives. {ὡς καὶ ἡμεῖς ἀφήκαμεν}: the aorist says "as we too have forgiven".

{μὴ εἰσενέγκῃς} is the prohibition with {μή} and the aorist subjunctive, from {εἰσφέρω} "bring in". {ῥῦσαι} "rescue" is an aorist middle imperative of {ῥύομαι}.

## The end

{ἀπὸ τοῦ πονηροῦ} can be "from evil" or "from the evil one": the genitive is the same in the neuter and the masculine.`),
  vocab: [
    V('ἁγιάζω', 'ἁγιάζω', 'to make holy'),
    V('θέλημα', 'θέλημα', 'will'),
    V('ἐπιούσιος', 'ἐπιούσιος', 'daily (meaning uncertain)'),
    V('σήμερον', 'σήμερον', 'today'),
    V('ὀφείλημα', 'ὀφείλημα', 'debt'),
    V('ὀφειλέτης', 'ὀφειλέτης', 'debtor'),
    V('εἰσφέρω', 'εἰσφέρω', 'to bring in'),
    V('πειρασμός', 'πειρασμός', 'temptation, testing'),
    V('ῥύομαι', 'ῥύομαι', 'to rescue'),
    V('ὡς', 'ὡς', 'as, like'),
  ],
  rules: [
    { n: '1', text: T('{-θήτω} is the aorist passive imperative for "he, it": {ἁγιασθήτω}.') },
    { n: '2', text: T('The positive requests are imperatives; the negative one is {μή} + aorist subjunctive.') },
    { n: '3', text: T('Article + phrase with a preposition describes the noun: {ὁ ἐν τοῖς οὐρανοῖς}.') },
  ],
  notes: [
    { label: T('The bread {ἐπιούσιος}'), text: T('{ἐπιούσιος} is an extremely rare word and its meaning is debated: "for today", "for tomorrow", "necessary". Old Latin tradition helped to fix "daily".') },
  ],
  examples: [
    { text: 'πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς, ἁγιασθήτω τὸ ὄνομά σου', translit: 'pater hēmōn ho en tois ouranois, hagiasthētō to onoma sou', gloss: T('Our Father in heaven, may your name be made holy.') },
    { text: 'ἐλθάτω ἡ βασιλεία σου, γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ γῆς', translit: 'elthatō hē basileia sou, genēthētō to thelēma sou, hōs en ouranō kai epi gēs', gloss: T('May your kingdom come, may your will be done, as in heaven, so on earth.') },
    { text: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον', translit: 'ton arton hēmōn ton epiousion dos hēmin sēmeron', gloss: T('Give us today our daily bread.') },
    { text: 'ἀλλὰ ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ', translit: 'alla rhysai hēmas apo tou ponērou', gloss: T('But rescue us from evil.') },
  ],
  tables: [
    { caption: T('The verbs of the prayer'), head: [T('Form'), T('Verb'), T('Parsing'), T('Meaning')], rows: [['ἁγιασθήτω', 'ἁγιάζω', T('aorist passive imperative, "it"'), T('may it be made holy')], ['ἐλθάτω', 'ἔρχομαι', T('aorist active imperative, "it"'), T('may it come')], ['γενηθήτω', 'γίνομαι', T('aorist imperative, passive in form, "it"'), T('may it be done')], ['δός', 'δίδωμι', T('aorist active imperative, "you"'), T('give')], ['ἄφες', 'ἀφίημι', T('aorist active imperative, "you"'), T('forgive')], ['εἰσενέγκῃς', 'εἰσφέρω', T('aorist active subjunctive, "you"'), T('(do not) bring in')], ['ῥῦσαι', 'ῥύομαι', T('aorist middle imperative, "you"'), T('rescue')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why is {εἰσενέγκῃς} in the subjunctive?'), options: [T('It comes after {ἵνα}.'), T('It is a negative request with {μή} in the aorist.'), T('It is a question.')], answer: 1, explanation: T('To forbid in the aorist, Greek uses {μή} with the subjunctive in the second person.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "to us", dative: "τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ___ σήμερον".'), answer: 'ἡμῖν', hint: T('"We" begins with {η}, not {υ}.'), explanation: T('The one who receives the bread is in the dative plural: {ἡμῖν}.') },
    { kind: 'choose', prompt: T('The subject of {ἐλθάτω ἡ βασιλεία σου} is:'), options: [T('"you", the Father'), T('ἡ βασιλεία σου'), T('"we"')], answer: 1, explanation: T('{-τω} is third person, and {ἡ βασιλεία} is nominative: "may your kingdom come".') },
    { kind: 'match', prompt: T('Match the verb with its object or subject in the prayer.'), pairs: [{ a: 'ἁγιασθήτω', b: 'τὸ ὄνομά σου' }, { a: 'γενηθήτω', b: 'τὸ θέλημά σου' }, { a: 'δός', b: 'τὸν ἄρτον' }, { a: 'ἄφες', b: 'τὰ ὀφειλήματα' }], answer: [0, 1, 2, 3], explanation: T('The first two have a subject, in the "it" form; the last two have an object, in the accusative.') },
  ],
};
