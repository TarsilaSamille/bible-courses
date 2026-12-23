import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Four look-alikes: أَنْ، أَنَّ، إِنَّ، إِنْ'),
  subtitle: T('أَنْ، أَنَّ، إِنَّ، إِنْ'),
  section: T('The small words'),
  bibleRef: ['PSA.46.10', 'JHN.20.17', 'JHN.20.31', 'MAT.24.35'],
  body: C(`These four words have the same letters, {ان}. The hamza, the vowels and the shadda keep them apart, and each asks for something different.

## {أَنْ}: that, to, before a verb

{أَنْ} (an) comes before a verb in the subjunctive: {أُرِيدُ أَنْ أَكْتُبَ} (urīdu an aktuba) "I want to write", word for word "I want that I write".

## {أَنَّ}: that, before a noun

{أَنَّ} (anna) comes before a noun or pronoun, after "know, see, hear": {عَلِمْتُ أَنَّ الرَّبَّ مَعَكَ} (ʿalimtu anna r-rabba maʿaka) "I knew that the Lord is with you". From it comes {لِأَنَّ} (li-anna) "because"; {لكِنَّ} (lākinna) "but" behaves in the same way.

## {إِنَّ}: at the start and after "say"

{إِنَّ} (inna) opens the sentence and gives it firmness: {إِنَّ اللهَ مَحَبَّةٌ} (inna llāha maḥabbatun). Often it is not translated at all. It is also used after {قَالَ} (qāla): {قَالَ إِنَّهُ مَلِكٌ} (qāla innahu malikun) "he said that he was a king".

## What they do to the noun

{أَنَّ}, {إِنَّ}, {لِأَنَّ} and {لكِنَّ} put the subject into the accusative. What is said about it stays in the nominative: {اللهُ مَحَبَّةٌ} (Allāhu maḥabbatun) becomes {إِنَّ اللهَ مَحَبَّةٌ}. The subject can be an attached pronoun: {أَنَّهُ} (annahu), {إِنِّي} (innī), {لِأَنَّكَ} (li-annaka).

## {إِنْ}: if

{إِنْ} (in) opens a condition, the subject of the lesson after next.`),
  vocab: [
    V('أَنْ', 'أن', '(an) that, to (before a verb)'),
    V('أَنَّ', 'أن', '(anna) that (before a noun)'),
    V('إِنَّ', 'إن', '(inna) indeed; that'),
    V('إِنْ', 'إن', '(in) if'),
    V('لِأَنَّ', 'لأن', '(li-anna) because'),
    V('لكِنْ', 'لكن', '(lākin) but'),
    V('أَرَادَ', 'أراد', '(arāda) he wanted'),
    V('صَعِدَ', 'صعد', '(ṣaʿida) he went up'),
    V('زَالَ', 'زال', '(zāla) it passed away'),
    V('عَلِمَ', 'علم', '(ʿalima) he knew'),
  ],
  rules: [
    { n: '1', text: T('{أَنْ} + verb in a. {أَنَّ} + noun in a.') },
    { n: '2', text: T('After {قَالَ}, "that" is {إِنَّ}.') },
    { n: '3', text: T('With {إِنَّ}, {أَنَّ}, {لِأَنَّ}, {لكِنَّ}: subject in the accusative, the rest in the nominative.') },
  ],
  notes: [
    { label: T('Light "but" and heavy "but"'), text: T('{لكِنْ} (lākin), without shadda, does not change the case and can come before a verb. {لكِنَّ}, with shadda, calls for a noun or pronoun in the accusative, as in Matthew 24:35.') },
  ],
  examples: [
    { text: 'وَاعْلَمُوا أَنِّي أَنَا اللهُ', translit: 'wa-ʿlamū annī anā llāhu', gloss: T('And know that I am God.') },
    { text: 'إِنِّي أَصْعَدُ إِلَى أَبِي', translit: 'innī aṣʿadu ilā abī', gloss: T('I am going up to my Father.') },
    { text: 'لِتُؤْمِنُوا أَنَّ يَسُوعَ هُوَ الْمَسِيحُ', translit: 'li-tuʾminū anna yasūʿa huwa l-masīḥu', gloss: T('So that you may believe that Jesus is the Messiah.') },
    { text: 'وَلكِنَّ كَلَامِي لَا يَزُولُ', translit: 'wa-lākinna kalāmī lā yazūlu', gloss: T('But my word does not pass away.') },
  ],
  tables: [
    { caption: T('The four side by side'), head: [T('Word'), T('Meaning'), T('What follows')], rows: [['أَنْ (an)', T('that, to'), T('verb in a')], ['أَنَّ (anna)', T('that'), T('noun in the accusative')], ['إِنَّ (inna)', T('indeed; that, after "say"'), T('noun in the accusative')], ['إِنْ (in)', T('if'), T('verb')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which word completes "عَلِمْتُ ___ الرَّبَّ مَعَكَ" ("I knew that the Lord is with you")?'), options: [T('أَنْ'), T('إِنْ'), T('أَنَّ')], answer: 2, explanation: T('A noun in the accusative follows, {الرَّبَّ}. {أَنْ} calls for a verb, and {إِنْ} is "if".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "because", in one word: "___ اللهَ مَعَنَا" ("because God is with us")'), answer: ['لأن', 'لان'], hint: T('{لِ} attached to one of the four words.'), explanation: T('{لِ} + {أَنَّ} gives {لِأَنَّ}, and {اللهَ} is in the accusative.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('إِنَّ اللهُ مَحَبَّةٌ'), T('إِنَّ اللهَ مَحَبَّةً'), T('إِنَّ اللهَ مَحَبَّةٌ')], answer: 2, explanation: T('The subject goes into the accusative, and what is said of it stays in the nominative.') },
    { kind: 'match', prompt: T('Match the word with its use.'), pairs: [{ a: 'أَنْ', b: T('that + verb') }, { a: 'أَنَّ', b: T('that + noun') }, { a: 'إِنْ', b: T('if') }, { a: 'لكِنَّ', b: T('but') }], answer: [0, 1, 2, 3], explanation: T('The shadda announces a noun; without it a verb usually follows.') },
  ],
};
