import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Pronouns and the sentence without "to be"'),
  subtitle: T('اللهُ مَحَبَّةٌ'),
  section: T('Noun and sentence'),
  bibleRef: ['1JN.4.8', 'JHN.15.5', 'MAT.5.14', 'JHN.10.30'],
  body: C(`In the present, Arabic does not use the verb "to be". Put the subject, put what is said about it, and the sentence is ready: {اللهُ مَحَبَّةٌ} (Allāhu maḥabbatun) "God is love", word for word "God love".

## How to spot the sentence

The subject is usually definite (a noun with the article, a proper name or a pronoun), and the other part is usually indefinite, with final n: {الْمَلِكُ مُؤْمِنٌ} (al-maliku muʾminun) "the king is a believer". If both parts have the article, it is no longer a sentence: {الْمَلِكُ الْمُؤْمِنُ} (al-maliku l-muʾminu) "the believing king".

## The pronouns

{أَنَا} (anā) is "I" and {نَحْنُ} (naḥnu) is "we". "You" separates man and woman: {أَنْتَ} (anta) and {أَنْتِ} (anti). {أَنْتُمْ} (antum) is "you" for several people, and {هُمْ} (hum) is "they".

## When both sides are definite

{هُوَ} (huwa) or {هِيَ} (hiya) usually comes in between, as a bridge: {أَنَا هُوَ خُبْزُ الْحَيَاةِ} (anā huwa khubzu l-ḥayāti) "I am the bread of life". Here {هُوَ} does not mean "he"; it just links the two parts.

## Saying that it is not

The negative is {لَيْسَ} (laysa) "is not". With "I" it becomes {لَسْتُ} (lastu) "I am not".`),
  vocab: [
    V('مَحَبَّة', 'محبة', '(maḥabba) love'),
    V('كَرْمَة', 'كرمة', '(karma) vine'),
    V('غُصْن', 'غصن', '(ghuṣn) branch'),
    V('وَاحِد', 'واحد', '(wāḥid) one'),
    V('خُبْز', 'خبز', '(khubz) bread'),
    V('أَنَا', 'أنا', '(anā) I'),
    V('أَنْتَ', 'أنت', '(anta) you (to a man)'),
    V('نَحْنُ', 'نحن', '(naḥnu) we'),
    V('هُمْ', 'هم', '(hum) they'),
    V('لَيْسَ', 'ليس', '(laysa) is not'),
  ],
  rules: [
    { n: '1', text: T('Definite subject + indefinite part is a sentence: "X is Y".') },
    { n: '2', text: T('With both sides definite, {هُوَ} or {هِيَ} usually serves as a bridge.') },
    { n: '3', text: T('"Is not" is {لَيْسَ}; "I am not", {لَسْتُ}.') },
  ],
  notes: [
    { label: T('Definite or not'), text: T('The difference between {الْمَلِكُ مُؤْمِنٌ} and {الْمَلِكُ الْمُؤْمِنُ} lies only in the article of the second word. One more {ال} turns the whole sentence into "the believing king".') },
  ],
  examples: [
    { text: 'أَنَا وَالْآبُ وَاحِدٌ', translit: 'anā wa-l-ābu wāḥidun', gloss: T('I and the Father are one.') },
    { text: 'أَنْتُمْ نُورُ الْعَالَمِ', translit: 'antum nūru l-ʿālami', gloss: T('You are the light of the world.') },
    { text: 'أَنَا الْكَرْمَةُ وَأَنْتُمُ الْأَغْصَانُ', translit: 'anā l-karmatu wa-antumu l-aghṣānu', gloss: T('I am the vine and you are the branches.') },
  ],
  tables: [
    { caption: T('The pronouns'), head: [T('Person'), 'Singular', 'Plural'], rows: [[T('I, we'), 'أَنَا (anā)', 'نَحْنُ (naḥnu)'], [T('you (men)'), 'أَنْتَ (anta)', 'أَنْتُمْ (antum)'], [T('you (women)'), 'أَنْتِ (anti)', 'أَنْتُنَّ (antunna)'], [T('he, they'), 'هُوَ (huwa)', 'هُمْ (hum)'], [T('she, they (women)'), 'هِيَ (hiya)', 'هُنَّ (hunna)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "God is love"?'), options: [T('اللهُ مَحَبَّةٌ'), T('مَحَبَّةُ اللهِ'), T('اللهُ وَالْمَحَبَّةُ')], answer: 0, explanation: T('Subject and predicate are enough, with no verb. {مَحَبَّةُ اللهِ} is "the love of God", and the third option is "God and love".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the pronoun: "___ نُورُ الْعَالَمِ" ("you are the light of the world", said to several men)'), answer: ['أنتم', 'انتم'], hint: T('It is the plural of {أَنْتَ}.'), explanation: T('{أَنْتُمْ} is "you" for several people; the verb "to be" does not appear.') },
    { kind: 'choose', prompt: T('What does {هُوَ} do in {أَنَا هُوَ خُبْزُ الْحَيَاةِ}?'), options: [T('It links the two parts'), T('It is the subject "he"'), T('It negates the sentence')], answer: 0, explanation: T('The subject is {أَنَا}. As "the bread of life" is definite, {هُوَ} comes in as a bridge.') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning.'), pairs: [{ a: 'نَحْنُ', b: T('we') }, { a: 'هُمْ', b: T('they') }, { a: 'هِيَ', b: T('she') }, { a: 'أَنْتِ', b: T('you (to a woman)') }], answer: [0, 1, 2, 3], explanation: T('{أَنْتِ}, with i, speaks to a woman; {أَنْتَ}, with a, to a man.') },
  ],
};
