import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: the Beatitudes (Matthew 5:3-10)'),
  subtitle: T('μακάριοι οἱ πτωχοὶ τῷ πνεύματι'),
  section: T('Readings'),
  bibleRef: ['MAT.5.3-10'],
  body: C(`Eight sentences with one design: {μακάριοι} + article + who, then {ὅτι} "because" + a promise.

## The first part

{μακάριοι} "blessed, happy" comes first and outside the article: it is what is stated, and "are" is understood. Who are they? Sometimes adjectives with an article, {οἱ πτωχοί} "the poor", {οἱ πραεῖς} "the meek". Sometimes participles: {οἱ πενθοῦντες} "those who mourn", present active; {οἱ δεδιωγμένοι} "those who have been persecuted", perfect passive.

{τῷ πνεύματι} and {τῇ καρδίᾳ} are datives that tell in what respect: poor "in spirit", pure "in heart".

## The promise

The first and the last have a present: {αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν} "theirs is the kingdom of heaven". The six in between have a future. Four are passive, such as {χορτασθήσονται} "they will be filled" and {κληθήσονται} "they will be called". {κληρονομήσουσιν} "they will inherit" is active, and {ὄψονται} "they will see" is middle in form.

## The emphasis

{αὐτοί} was not needed. It adds force: "it is they who".`),
  vocab: [
    V('πτωχός', 'πτωχός', 'poor'),
    V('πραΰς', 'πραΰς', 'meek, gentle'),
    V('πενθέω', 'πενθέω', 'to mourn'),
    V('πεινάω', 'πεινάω', 'to be hungry'),
    V('διψάω', 'διψάω', 'to be thirsty'),
    V('δικαιοσύνη', 'δικαιοσύνη', 'righteousness, justice'),
    V('ἐλεήμων', 'ἐλεήμων', 'merciful'),
    V('καθαρός', 'καθαρός', 'clean, pure'),
    V('εἰρηνοποιός', 'εἰρηνοποιός', 'peacemaker'),
    V('κληρονομέω', 'κληρονομέω', 'to inherit'),
    V('χορτάζω', 'χορτάζω', 'to fill, to satisfy'),
    V('παρακαλέω', 'παρακαλέω', 'to comfort, to urge'),
  ],
  rules: [
    { n: '1', text: T('Adjective outside the article, with no verb: "are" is understood.') },
    { n: '2', text: T('Article + adjective or participle tells who is meant.') },
    { n: '3', text: T('The dative can tell in what respect: {καθαροὶ τῇ καρδίᾳ}.') },
  ],
  notes: [
    { label: T('The order of the verses'), text: T('In Tischendorf\'s edition, used here, the meek are in verse 4 and those who mourn in verse 5. Many Bibles have the opposite order, following other manuscripts. The wording of each sentence is the same.') },
  ],
  examples: [
    { text: 'μακάριοι οἱ πτωχοὶ τῷ πνεύματι, ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν', translit: 'makarioi hoi ptōchoi tō pneumati, hoti autōn estin hē basileia tōn ouranōn', gloss: T('Blessed are the poor in spirit, for theirs is the kingdom of heaven.') },
    { text: 'μακάριοι οἱ πενθοῦντες, ὅτι αὐτοὶ παρακληθήσονται', translit: 'makarioi hoi penthountes, hoti autoi paraklēthēsontai', gloss: T('Blessed are those who mourn, for they will be comforted.') },
    { text: 'μακάριοι οἱ καθαροὶ τῇ καρδίᾳ, ὅτι αὐτοὶ τὸν θεὸν ὄψονται', translit: 'makarioi hoi katharoi tē kardia, hoti autoi ton theon opsontai', gloss: T('Blessed are the pure in heart, for they will see God.') },
    { text: 'μακάριοι οἱ εἰρηνοποιοί, ὅτι υἱοὶ θεοῦ κληθήσονται', translit: 'makarioi hoi eirēnopoioi, hoti hyioi theou klēthēsontai', gloss: T('Blessed are the peacemakers, for they will be called children of God.') },
  ],
  tables: [
    { caption: T('The promises'), head: [T('Verb'), T('Dictionary form'), T('Form'), T('Meaning')], rows: [['κληρονομήσουσιν', 'κληρονομέω', T('future active'), T('they will inherit')], ['παρακληθήσονται', 'παρακαλέω', T('future passive'), T('they will be comforted')], ['χορτασθήσονται', 'χορτάζω', T('future passive'), T('they will be filled')], ['ἐλεηθήσονται', 'ἐλεέω', T('future passive'), T('they will receive mercy')], ['ὄψονται', 'ὁράω', T('future middle'), T('they will see')], ['κληθήσονται', 'καλέω', T('future passive'), T('they will be called')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{οἱ δεδιωγμένοι} is a participle of which tense and voice?'), options: [T('perfect passive'), T('present active'), T('aorist passive')], answer: 0, explanation: T('The reduplication {δε-} marks the perfect and {-μένοι} the passive, from {διώκω}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in {καλέω} in the future passive, "they": "υἱοὶ θεοῦ ___".'), answer: 'κληθήσονται', hint: T('The passive stem is {κλη-}.'), explanation: T('{κλη} + {θησ} + {ονται}: "they will be called".') },
    { kind: 'choose', prompt: T('What does the dative tell in {πτωχοὶ τῷ πνεύματι}?'), options: [T('in what respect they are poor'), T('to whom they give'), T('when they are poor')], answer: 0, explanation: T('It is the same use as {τῇ καρδίᾳ}: "in spirit", "in heart".') },
    { kind: 'match', prompt: T('Match the people with the promise.'), pairs: [{ a: 'οἱ πενθοῦντες', b: 'παρακληθήσονται' }, { a: 'οἱ ἐλεήμονες', b: 'ἐλεηθήσονται' }, { a: 'οἱ καθαροὶ τῇ καρδίᾳ', b: 'τὸν θεὸν ὄψονται' }, { a: 'οἱ πραεῖς', b: 'κληρονομήσουσιν τὴν γῆν' }], answer: [0, 1, 2, 3], explanation: T('Those who mourn will be comforted, the merciful receive mercy, the pure will see God and the meek will inherit the earth.') },
  ],
};
