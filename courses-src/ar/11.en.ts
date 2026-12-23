import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The main prepositions'),
  subtitle: T('مِنْ، إِلَى، فِي، عَلَى، عَنْ، مَعَ'),
  section: T('The small words'),
  bibleRef: ['MAT.28.20', 'PSA.23.3', 'JHN.10.11', 'JHN.8.23'],
  body: C(`The preposition comes before the noun and puts it into the genitive, ending in i: {عَلَى الْأَرْضِ} (ʿalā l-arḍi) "on the earth".

## What each one means

{مِنْ} (min) is "from", the starting point. {إِلَى} (ilā) is "to, towards", direction. {فِي} (fī) is "in, inside". {عَلَى} (ʿalā) is "on, upon", and sometimes "against". {عَنْ} (ʿan) is "from" in the sense of moving away, and also "about". {مَعَ} (maʿa) is "with", in company. {حَتَّى} (ḥattā) is "until, as far as", a limit.

## Meeting the article

{مِنْ} ends in a consonant. Before the article it gains a helping a: {مِنَ الْبَيْتِ} (mina l-bayti) "from the house".

## With a pronoun

Pronouns attach to the preposition: {فِيهِ} (fīhi) "in him", {مَعِي} (maʿī) "with me". In {إِلَى} and {عَلَى} the ending becomes {-ay}: {إِلَيْهِ} (ilayhi) "to him", {عَلَيْكَ} (ʿalayka) "on you". With "me", {مِنْ} and {عَنْ} double the n: {مِنِّي} (minnī) "from me", {عَنِّي} (ʿannī) "about me".

As with nouns, {-hu} sounds {-hi} after i or {-ay}.`),
  vocab: [
    V('مِنْ', 'من', '(min) from'),
    V('إِلَى', 'إلى', '(ilā) to, towards'),
    V('فِي', 'في', '(fī) in'),
    V('عَلَى', 'على', '(ʿalā) on; against'),
    V('عَنْ', 'عن', '(ʿan) away from; about'),
    V('مَعَ', 'مع', '(maʿa) with'),
    V('حَتَّى', 'حتى', '(ḥattā) until'),
    V('خَرُوف', 'خروف', '(kharūf) sheep, lamb'),
    V('بَذَلَ', 'بذل', '(badhala) he gave up'),
    V('بِرّ', 'بر', '(birr) righteousness'),
  ],
  rules: [
    { n: '1', text: T('After a preposition the noun ends in i (or in, without the article).') },
    { n: '2', text: T('{مِنْ} + article: {مِنَ}. {عَنْ} + article: {عَنِ}.') },
    { n: '3', text: T('With a pronoun, {إِلَى} and {عَلَى} take {-ay}.') },
  ],
  notes: [
    { label: T('"To me" with two y\'s'), text: T('The {-ay} of {إِلَى} plus the {-ī} of "me" gives {-ayya}, with shadda: {إِلَيَّ} (ilayya) "to me", {عَلَيَّ} (ʿalayya) "on me".') },
  ],
  examples: [
    { text: 'أَنَا مَعَكُمْ كُلَّ الْأَيَّامِ', translit: 'anā maʿakum kulla l-ayyāmi', gloss: T('I am with you all the days.') },
    { text: 'يَهْدِينِي إِلَى سُبُلِ الْبِرِّ', translit: 'yahdīnī ilā subuli l-birri', gloss: T('He guides me to paths of righteousness.') },
    { text: 'وَالرَّاعِي الصَّالِحُ يَبْذِلُ نَفْسَهُ عَنِ الْخِرَافِ', translit: 'wa-r-rāʿī ṣ-ṣāliḥu yabdhilu nafsahu ʿani l-khirāfi', gloss: T('And the good shepherd gives his life for the sheep.') },
    { text: 'أَنْتُمْ مِنْ هذَا الْعَالَمِ', translit: 'antum min hādhā l-ʿālami', gloss: T('You are of this world.') },
  ],
  tables: [
    { caption: T('Preposition with pronoun'), head: [T('Preposition'), T('me'), T('you'), T('him'), T('her')], rows: [['مِنْ (min)', 'مِنِّي (minnī)', 'مِنْكَ (minka)', 'مِنْهُ (minhu)', 'مِنْهَا (minhā)'], ['إِلَى (ilā)', 'إِلَيَّ (ilayya)', 'إِلَيْكَ (ilayka)', 'إِلَيْهِ (ilayhi)', 'إِلَيْهَا (ilayhā)'], ['عَلَى (ʿalā)', 'عَلَيَّ (ʿalayya)', 'عَلَيْكَ (ʿalayka)', 'عَلَيْهِ (ʿalayhi)', 'عَلَيْهَا (ʿalayhā)'], ['فِي (fī)', 'فِيَّ (fiyya)', 'فِيكَ (fīka)', 'فِيهِ (fīhi)', 'فِيهَا (fīhā)'], ['مَعَ (maʿa)', 'مَعِي (maʿī)', 'مَعَكَ (maʿaka)', 'مَعَهُ (maʿahu)', 'مَعَهَا (maʿahā)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "on the earth"?'), options: [T('إِلَى الْأَرْضِ'), T('مِنَ الْأَرْضِ'), T('عَلَى الْأَرْضِ')], answer: 2, explanation: T('{عَلَى} is "on". {إِلَى} is "to", and {مِنْ} is "from".') },
  exercises: [
    { kind: 'fill', prompt: T('Write "with me", starting from {مَعَ}: ___'), answer: 'معي', hint: T('Attach the pronoun for "I" at the end.'), explanation: T('The final a gives way to {-ī}: {مَعِي}.') },
    { kind: 'choose', prompt: T('How do you say "to him"?'), options: [T('إِلَى هُوَ'), T('إِلَيْهَا'), T('إِلَيْهِ')], answer: 2, explanation: T('The pronoun is attached, and {إِلَى} takes {-ay}. {إِلَيْهَا} is "to her".') },
    { kind: 'match', prompt: T('Match the preposition with its meaning.'), pairs: [{ a: 'مِنْ', b: T('from') }, { a: 'مَعَ', b: T('with') }, { a: 'فِي', b: T('in, inside') }, { a: 'حَتَّى', b: T('until') }], answer: [0, 1, 2, 3], explanation: T('All of these call for the genitive in the noun that follows.') },
  ],
};
