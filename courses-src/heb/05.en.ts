import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Pronouns and the qatal'),
  subtitle: T('אֲנִי כָּתַבְתִּי'),
  section: T('Nouns, adjectives and pronouns'),
  bibleRef: ['GEN.3.10', 'GEN.4.9', 'PSA.23.4'],
  body: C(`The Hebrew verb grows from a root, usually of three consonants: {כתב} carries the idea of "writing". The dictionary gives the "he" form of the qatal: {כָּתַב} (katav) "he wrote".

## The qatal

The qatal, also called the perfect, presents the action as a whole. It is often translated with a past tense. The person is shown by an ending: {כָּתַבְתִּי} (katavti) "I wrote", {כָּתַבְתָּ} (katavta) "you wrote", said to a man, {כָּתַבְתְּ} (katavt), said to a woman.

## He and she

"He" has no ending: {כָּתַב}. "She" ends in {־ָה}: {כָּתְבָה} (kateva). "They" has one form for men and women, in {־וּ}: {כָּתְבוּ} (katevu).

## The pronouns

{אֲנִי} (ani) or {אָנֹכִי} (anokhi) is "I". For "you" there is {אַתָּה} (atta), masculine, and {אַתְּ} (att), feminine. {הוּא} (hu) is "he", {הִיא} (hi) is "she". Since the ending of the verb already shows the person, the pronoun appears for emphasis or in sentences without a verb: {אֲנִי יְהוָה} (ani Adonai) "I am the Lord".

## Not always past

With verbs of state or of knowing, the qatal can stand for the present: {יָדַעְתִּי} (yadaʿti) "I knew" or "I know".`),
  vocab: [
    V('כָּתַב', 'כָּתַב', 'to write'),
    V('שָׁמַע', 'שָׁמַע', 'to hear'),
    V('יָדַע', 'יָדַע', 'to know'),
    V('שָׁמַר', 'שָׁמַר', 'to keep, guard'),
    V('אָמַר', 'אָמַר', 'to say'),
    V('בָּרָא', 'בָּרָא', 'to create'),
    V('אֲנִי', 'אֲנִי', 'I'),
    V('אַתָּה', 'אַתָּה', 'you (masculine singular)'),
    V('הוּא', 'הוּא', 'he'),
    V('הִיא', 'הִיא', 'she'),
  ],
  rules: [
    { n: '1', text: T('In the qatal, the person comes at the end of the verb.') },
    { n: '2', text: T('The "he" form, without an ending, is the one in the dictionary.') },
    { n: '3', text: T('"You" has one form for a man and another for a woman.') },
  ],
  notes: [
    { label: T('Two words for "I"'), text: T('{אֲנִי} and {אָנֹכִי} mean the same. Both appear in the Bible.') },
  ],
  examples: [
    { text: 'אֶת־קֹלְךָ שָׁמַעְתִּי', translit: 'et qolekha shamaʿti', gloss: T('I heard your voice.') },
    { text: 'לֹא יָדַעְתִּי', translit: 'lo yadaʿti', gloss: T('I do not know.') },
    { text: 'כִּי־אַתָּה עִמָּדִי', translit: 'ki atta ʿimmadi', gloss: T('For you are with me.') },
  ],
  tables: [
    { caption: T('Pronouns and qatal of "to write"'), head: [T('Person'), T('Pronoun'), 'Qatal'], rows: [[T('I'), 'אֲנִי', 'כָּתַבְתִּי'], [T('you, masc. sing.'), 'אַתָּה', 'כָּתַבְתָּ'], [T('you, fem. sing.'), 'אַתְּ', 'כָּתַבְתְּ'], [T('he'), 'הוּא', 'כָּתַב'], [T('she'), 'הִיא', 'כָּתְבָה'], [T('we'), 'אֲנַחְנוּ', 'כָּתַבְנוּ'], [T('you, masc. pl.'), 'אַתֶּם', 'כְּתַבְתֶּם'], [T('you, fem. pl.'), 'אַתֵּן', 'כְּתַבְתֶּן'], [T('they, masc.'), 'הֵם', 'כָּתְבוּ'], [T('they, fem.'), 'הֵנָּה', 'כָּתְבוּ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Who wrote in {כָּתְבָה}?'), options: [T('he'), T('I'), T('she')], answer: 2, explanation: T('The ending {־ָה} in the qatal marks "she".') },
  exercises: [
    { kind: 'fill', prompt: T('Put {שָׁמַע} "to hear" in the "I" form of the qatal: ___'), answer: 'שָׁמַעְתִּי', hint: T('Use the ending found in "I wrote".'), explanation: T('The ending for "I" is {־תִּי}.') },
    { kind: 'choose', prompt: T('A man is speaking to a woman. Which "you" does he use?'), options: [T('אַתָּה'), T('אַתֶּם'), T('אַתְּ')], answer: 2, explanation: T('What counts is the gender of the person spoken to: {אַתְּ} is feminine singular.') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'שָׁמַרְתִּי', b: T('I') }, { a: 'שָׁמַר', b: T('he') }, { a: 'שָׁמַרְנוּ', b: T('we') }, { a: 'שָׁמְרוּ', b: T('they') }], answer: [0, 1, 2, 3], explanation: T('The endings are {־תִּי}, none, {־נוּ} and {־וּ}.') },
  ],
};
