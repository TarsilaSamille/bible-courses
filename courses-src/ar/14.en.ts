import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Saying "not": لَا، لَمْ، لَنْ'),
  subtitle: T('لَا يَكْتُبُ، لَمْ يَكْتُبْ، لَنْ يَكْتُبَ'),
  section: T('The verb'),
  bibleRef: ['JHN.1.7', 'JHN.1.10', 'JHN.10.28', 'PSA.23.4'],
  body: C(`The present has three possible endings, and the word before it chooses which one is used.

## The three forms

With u, the ordinary form: {يَكْتُبُ} (yaktubu) "he writes". With a, the form for what is wanted or expected, the subjunctive: {يَكْتُبَ} (yaktuba). Without a vowel, the cut form, the jussive: {يَكْتُبْ} (yaktub).

## Three ways to negate

{لَا} (lā) + ordinary form negates the present: {لَا يَكْتُبُ} (lā yaktubu) "he does not write".

{لَمْ} (lam) + cut form negates the past, though the verb looks present: {لَمْ يَكْتُبْ} (lam yaktub) "he did not write".

{لَنْ} (lan) + form in a negates the future: {لَنْ يَكْتُبَ} (lan yaktuba) "he will not write".

The past is also negated with {مَا} (mā): {مَا كَتَبَ} (mā kataba) "he did not write".

## What else calls for the form in a

{أَنْ} (an) "that", {لِ} (li) "to, in order to" and {لِكَيْ} (li-kay) "so that": after them the verb ends in a.

## Endings with n

{-ūna} and {-īna} lose the n both in the form in a and in the cut form: {يَكْتُبُونَ} (yaktubūna), {يَكْتُبُوا} (yaktubū), with a silent alif.

## Long vowel

In the cut form, the ū of {يَكُونُ} (yakūnu) shortens: {لَمْ يَكُنْ} (lam yakun) "was not".`),
  vocab: [
    V('لَا', 'لا', '(lā) not, no'),
    V('لَمْ', 'لم', '(lam) did not'),
    V('لَنْ', 'لن', '(lan) will not'),
    V('مَا', 'ما', '(mā) not; what'),
    V('أَنْ', 'أن', '(an) that, to'),
    V('خَافَ', 'خاف', '(khāfa) he feared'),
    V('شَرّ', 'شر', '(sharr) evil'),
    V('هَلَكَ', 'هلك', '(halaka) he perished'),
    V('أَبَد', 'أبد', '(abad) eternity'),
    V('شَهِدَ', 'شهد', '(shahida) he bore witness'),
  ],
  rules: [
    { n: '1', text: T('{لَا} + ending u: present. {لَمْ} + no vowel: past. {لَنْ} + ending a: future.') },
    { n: '2', text: T('After {أَنْ} and {لِكَيْ} the verb ends in a.') },
    { n: '3', text: T('{-ūna} becomes {-ū} after {لَمْ}, {لَنْ} and {أَنْ}.') },
  ],
  notes: [
    { label: T('Present in form, past in meaning'), text: T('John 1:10 says {لَمْ يَعْرِفْهُ} (lam yaʿrifhu) "did not know him". Translating the verb alone gives "knows"; it is {لَمْ} that moves the action into the past.') },
  ],
  examples: [
    { text: 'وَلَمْ يَعْرِفْهُ الْعَالَمُ', translit: 'wa-lam yaʿrifhu l-ʿālamu', gloss: T('And the world did not know him.') },
    { text: 'وَلَنْ تَهْلِكَ إِلَى الْأَبَدِ', translit: 'wa-lan tahlika ilā l-abadi', gloss: T('And they will never perish.') },
    { text: 'لَا أَخَافُ شَرًّا', translit: 'lā akhāfu sharran', gloss: T('I fear no evil.') },
    { text: 'لِيَشْهَدَ لِلنُّورِ', translit: 'li-yashhada li-n-nūri', gloss: T('To bear witness to the light.') },
  ],
  tables: [
    { caption: T('The three forms of the present'), head: [T('Person'), T('Ordinary (u)'), T('Subjunctive (a)'), T('Jussive (cut)')], rows: [[T('he'), 'يَكْتُبُ (yaktubu)', 'يَكْتُبَ (yaktuba)', 'يَكْتُبْ (yaktub)'], [T('I'), 'أَكْتُبُ (aktubu)', 'أَكْتُبَ (aktuba)', 'أَكْتُبْ (aktub)'], [T('they'), 'يَكْتُبُونَ (yaktubūna)', 'يَكْتُبُوا (yaktubū)', 'يَكْتُبُوا (yaktubū)'], [T('you (woman)'), 'تَكْتُبِينَ (taktubīna)', 'تَكْتُبِي (taktubī)', 'تَكْتُبِي (taktubī)'], [T('he was'), 'يَكُونُ (yakūnu)', 'يَكُونَ (yakūna)', 'يَكُنْ (yakun)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "he did not write"?'), options: [T('لَنْ يَكْتُبَ'), T('لَا يَكْتُبُ'), T('لَمْ يَكْتُبْ')], answer: 2, explanation: T('{لَمْ} negates the past. {لَنْ} negates the future, and {لَا} the present.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: {___ يَكْتُبَ} ("he will not write")'), answer: 'لن', hint: T('It is the negative of the future; the verb ends in a.'), explanation: T('The ending a and the future meaning call for {لَنْ}.') },
    { kind: 'choose', prompt: T('In {لَمْ يَعْرِفْهُ}, when does the action take place?'), options: [T('in the present'), T('in the future'), T('in the past')], answer: 2, explanation: T('The verb has a present form, but {لَمْ} gives it a past meaning.') },
    { kind: 'match', prompt: T('Match the word with what it negates.'), pairs: [{ a: 'لَمْ يَكْتُبْ', b: T('past') }, { a: 'لَنْ يَكْتُبَ', b: T('future') }, { a: 'لَا يَكْتُبُ', b: T('present') }, { a: 'لَيْسَ مَلِكًا', b: T('verbless sentence') }], answer: [0, 1, 2, 3], explanation: T('{لَيْسَ} negates the sentence "he is a king"; the other three negate a verb.') },
  ],
};
