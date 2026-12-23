import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Negation'),
  subtitle: T('לֹא, אַל, אֵין'),
  section: T('Adverb and negation'),
  bibleRef: ['GEN.2.18', 'PSA.14.1', 'GEN.5.24', 'GEN.28.16'],
  body: C(`Hebrew chooses its word for "not" according to what is being denied.

## Facts: לֹא

{לֹא} (lo) negates the verb in the qatal and the yiqtol: {לֹא יָדַע} (lo yadaʿ) "he did not know". It can also negate an adjective: {לֹא־טוֹב} (lo tov) "it is not good".

## Requests: אַל

{אַל} (al) goes with the short form of the yiqtol: {אַל־תִּירָא} (al tira) "do not fear".

## Existence: אֵין

{יֵשׁ} (yesh) means "there is". The opposite is {אֵין} (en) "there is not": {אֵין אֱלֹהִים} (en elohim) "there is no God", says the fool in Psalm 14. With {לְ}, {אֵין לִי} (en li) is "I do not have".

## Participles

{אֵין} also negates the participle. The subject often becomes a suffix: {אֵינֶנּוּ} (enennu) "he is not", {אֵינֶנִּי} (enenni) "I am not".

## Infinitives and fear

The construct infinitive is negated with {לְבִלְתִּי} (levilti) "so as not to". And {פֶּן} (pen) means "lest", when something is feared: {פֶּן־תְּמֻתוּן} (pen temutun) "lest you die".`),
  vocab: [
    V('לֹא', 'לֹא', 'not, no'),
    V('אַל', 'אַל', 'not (in requests)'),
    V('אַיִן', 'אַיִן', 'nothing, non-existence'),
    V('אֵין', 'אַיִן', 'there is not'),
    V('יֵשׁ', 'יֵשׁ', 'there is'),
    V('בִּלְתִּי', 'בִּלְתִּי', 'not, except'),
    V('פֶּן', 'פֶּן', 'lest'),
    V('לְבַד', 'לְבַד', 'alone, apart'),
    V('נָבָל', 'נָבָל', 'foolish, fool'),
  ],
  rules: [
    { n: '1', text: T('Verb in the qatal or yiqtol: {לֹא}.') },
    { n: '2', text: T('"There is not" and participles: {אֵין}.') },
    { n: '3', text: T('Negative request: {אַל}. Construct infinitive: {לְבִלְתִּי}.') },
  ],
  notes: [
    { label: T('One word to say that he was gone'), text: T('In Genesis 5:24 it is said of Enoch {וְאֵינֶנּוּ} (veenennu) "and he was no more". It is {אֵין} with the suffix "he": a single word makes the clause.') },
  ],
  examples: [
    { text: 'לֹא־טוֹב הֱיוֹת הָאָדָם לְבַדּוֹ', translit: 'lo tov heyot haadam levaddo', gloss: T('It is not good for the man to be alone.') },
    { text: 'אָמַר נָבָל בְּלִבּוֹ אֵין אֱלֹהִים', translit: 'amar naval belibbo en elohim', gloss: T('The fool said in his heart: There is no God.') },
    { text: 'אָכֵן יֵשׁ יְהוָה בַּמָּקוֹם הַזֶּה', translit: 'akhen yesh Adonai bammaqom hazze', gloss: T('Surely the Lord is in this place.') },
  ],
  tables: [
    { caption: T('Which "not" to use'), head: [T('What is negated'), T('Word'), T('Example')], rows: [[T('a fact'), 'לֹא', 'לֹא יָדַע'], [T('a request'), 'אַל', 'אַל־תִּירָא'], [T('existence'), 'אֵין', 'אֵין אֱלֹהִים'], [T('an infinitive'), 'לְבִלְתִּי', 'לְבִלְתִּי סוּר']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the opposite of {יֵשׁ}?'), options: [T('אֵין'), T('אַל'), T('פֶּן')], answer: 0, explanation: T('{יֵשׁ} is "there is", and {אֵין} is "there is not".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the "not" used in requests: ___ {תִּירָא} "do not fear".'), answer: 'אַל', hint: T('Two letters, and the first is alef.'), explanation: T('A request of the moment is negated with {אַל}.') },
    { kind: 'choose', prompt: T('How do you say "he did not know"?'), options: [T('לֹא יָדַע'), T('אַל יָדַע'), T('אֵין יָדַע')], answer: 0, explanation: T('The verb is in the qatal and reports a fact: {לֹא}.') },
    { kind: 'match', prompt: T('Match the Hebrew with its meaning.'), pairs: [{ a: 'אֵין לִי', b: T('I do not have') }, { a: 'לֹא־טוֹב', b: T('it is not good') }, { a: 'אֵינֶנּוּ', b: T('he is not') }, { a: 'יֵשׁ לִי', b: T('I have') }], answer: [0, 1, 2, 3], explanation: T('{יֵשׁ} and {אֵין} with {לְ} express having or lacking.') },
  ],
};
