import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Comparing, and a reading: Mark 1:7-8'),
  subtitle: T('ἰσχυρός, ἰσχυρότερος; μέγας, μείζων'),
  section: T('The verb'),
  bibleRef: ['MRK.1.7-8', 'JHN.14.28', 'MAT.11.11'],
  body: C(`The comparative says "stronger", "greater".

## The form

The regular one is {-τερος}: {ἰσχυρός} "strong", {ἰσχυρότερος} "stronger". {μέγας} "great" has {μείζων} "greater", {πολύς} "much" has {πλείων} "more", {ἀγαθός} has {κρείττων} "better".

## "Than"

The second term goes in the genitive: {μείζων μου} "greater than I". Greek also uses {ἤ} "than", with the same case on both sides.

## The reading

John the Baptist speaks in Mark 1:7: {ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου}. The verb {ἔρχεται} comes first. The subject is the comparative with an article, "the stronger one". The first {μου} is the term of comparison, "than I"; the second depends on {ὀπίσω} "after".

Verse 8 has two contrasts. {ἐγώ} stands against {αὐτός}, and {ἐβάπτισα}, an aorist, against {βαπτίσει}, a future: the stem {βαπτι-}, a {σ} and the endings of the present. The means changes too: {ὕδατι} "with water", a dative without preposition, and {ἐν πνεύματι ἁγίῳ} "in the Holy Spirit".`),
  vocab: [
    V('ἰσχυρός', 'ἰσχυρός', 'strong'),
    V('μέγας', 'μέγας', 'great, large'),
    V('μείζων', 'μέγας', 'greater'),
    V('πολύς', 'πολύς', 'much, many'),
    V('μικρός', 'μικρός', 'small'),
    V('ὀπίσω', 'ὀπίσω', 'behind, after'),
    V('ἱκανός', 'ἱκανός', 'worthy, sufficient'),
    V('ἱμάς', 'ἱμάς', 'strap, thong'),
    V('ὑπόδημα', 'ὑπόδημα', 'sandal'),
    V('ἤ', 'ἤ', 'or; than'),
  ],
  rules: [
    { n: '1', text: T('Regular comparative: {-τερος}, {-τέρα}, {-τερον}.') },
    { n: '2', text: T('"Than": genitive, or {ἤ} with the same case.') },
    { n: '3', text: T('A dative without preposition can show the means: {ὕδατι} "with water".') },
  ],
  notes: [
    { label: T('Comparative with superlative sense'), text: T('In the New Testament the comparative sometimes stands for "the most… of all". In Mark 9:34 the disciples argue about {τίς μείζων}, "who was the greatest".') },
  ],
  examples: [
    { text: 'ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου', translit: 'erchetai ho ischyroteros mou opisō mou', gloss: T('After me comes the one who is stronger than I.') },
    { text: 'οὗ οὐκ εἰμὶ ἱκανὸς κύψας λῦσαι τὸν ἱμάντα τῶν ὑποδημάτων αὐτοῦ', translit: 'hou ouk eimi hikanos kypsas lysai ton himanta tōn hypodēmatōn autou', gloss: T('whose sandal strap I am not worthy to stoop down and untie') },
    { text: 'ἐγὼ ἐβάπτισα ὑμᾶς ὕδατι, αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ', translit: 'egō ebaptisa hymas hydati, autos de baptisei hymas en pneumati hagiō', gloss: T('I baptized you with water, but he will baptize you in the Holy Spirit.') },
    { text: 'ὁ πατὴρ μείζων μού ἐστιν', translit: 'ho patēr meizōn mou estin', gloss: T('The Father is greater than I.') },
  ],
  tables: [
    { caption: T('Comparatives'), head: [T('Adjective'), T('Comparative'), T('Meaning')], rows: [['ἰσχυρός', 'ἰσχυρότερος', T('stronger')], ['μικρός', 'μικρότερος', T('smaller')], ['μέγας', 'μείζων', T('greater')], ['πολύς', 'πλείων', T('more')], ['ἀγαθός', 'κρείττων', T('better')], ['κακός', 'χείρων', T('worse')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {ὁ πατὴρ μείζων μού ἐστιν}, why is {μου} in the genitive?'), options: [T('It is possession: "my".'), T('It is the object of the verb.'), T('It is the term of comparison: "than I".')], answer: 2, explanation: T('After a comparative, the genitive alone means "than".') },
  exercises: [
    { kind: 'fill', prompt: T('Form the comparative of {μικρός}, masculine nominative: ___'), answer: 'μικρότερος', hint: T('It is regular, like that of {ἰσχυρός}.'), explanation: T('Stem {μικρο-} + {-τερος}: "smaller".') },
    { kind: 'choose', prompt: T('In Mark 1:8, {βαπτίσει} is:'), options: [T('aorist, "he baptized"'), T('present, "he baptizes"'), T('future, "he will baptize"')], answer: 2, explanation: T('It has {σ} and the ending {-ει}, with no augment. The present would be {βαπτίζει}.') },
    { kind: 'match', prompt: T('Match the adjective with its comparative.'), pairs: [{ a: 'μέγας', b: 'μείζων' }, { a: 'πολύς', b: 'πλείων' }, { a: 'ἀγαθός', b: 'κρείττων' }, { a: 'ἰσχυρός', b: 'ἰσχυρότερος' }], answer: [0, 1, 2, 3], explanation: T('The first three are irregular, like "better" from "good"; the last follows the rule.') },
  ],
};
