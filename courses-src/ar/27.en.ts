import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Who, which and questions'),
  subtitle: T('الَّذِي، مَنْ، هَلْ، أَيْنَ'),
  section: T('The small words'),
  bibleRef: ['GEN.3.9', 'JHN.18.38', 'JHN.21.16', 'JHN.20.2', 'PHP.4.13'],
  body: C(`To attach a description to a noun, Arabic uses a word that agrees with it.

## {الَّذِي} and company

{الَّذِي} (alladhī) is "who, which" for a masculine, {الَّتِي} (allatī) for a feminine, {الَّذِينَ} (alladhīna) for several men. {الرَّجُلُ الَّذِي جَاءَ} (ar-rajulu lladhī jāʾa) "the man who came".

When it goes with a noun, that noun is definite. On its own it means "the one who", as in John 15:5. With an indefinite noun, the sentence follows directly: {رَجُلٌ جَاءَ} (rajulun jāʾa) "a man who came".

## The pronoun that returns

If the noun is the object of the sentence that follows, a pronoun usually recalls it: {الْكِتَابُ الَّذِي كَتَبْتُهُ} (al-kitābu lladhī katabtuhu) "the book that I wrote", word for word "the book which I wrote it".

## {مَنْ} and {مَا}

{مَنْ} (man) is "who, the one who"; {مَا} (mā) is "what, that which". They serve to link and to ask.

## Asking

A yes-or-no question begins with {هَلْ} (hal) or with attached {أَ} (a): {هَلْ تُحِبُّنِي؟} (hal tuḥibbunī?), {أَتُحِبُّنِي؟} (a-tuḥibbunī?) "do you love me?". The word order does not change.

Other questions: {مَاذَا} (mādhā) "what?", {لِمَاذَا} (li-mādhā) "why?", {أَيْنَ} (ayna) "where?", {مَتَى} (matā) "when?", {كَيْفَ} (kayfa) "how?". The question mark is turned round: {؟}.`),
  vocab: [
    V('الَّذِي', 'الذي', '(alladhī) who, which'),
    V('الَّتِي', 'التي', '(allatī) who, which (feminine)'),
    V('مَنْ', 'من', '(man) who'),
    V('مَاذَا', 'ماذا', '(mādhā) what?'),
    V('هَلْ', 'هل', '(hal) (opens a yes-or-no question)'),
    V('أَيْنَ', 'أين', '(ayna) where?'),
    V('مَتَى', 'متى', '(matā) when?'),
    V('كَيْفَ', 'كيف', '(kayfa) how?'),
    V('أَحَبَّ', 'أحب', '(aḥabba) he loved'),
    V('قَوَّى', 'قوى', '(qawwā) he strengthened'),
  ],
  rules: [
    { n: '1', text: T('{الَّذِي} goes with a definite noun, not an indefinite one, and agrees with it.') },
    { n: '2', text: T('The object is usually recalled by a pronoun: {الْكِتَابُ الَّذِي كَتَبْتُهُ}.') },
    { n: '3', text: T('Yes or no: {هَلْ} or {أَ} at the start, with no change of order.') },
  ],
  notes: [
    { label: T('Two uses of {مَا}'), text: T('Before a past verb, {مَا} can be "not" or "what". In John 19:22, {مَا كَتَبْتُ} (mā katabtu) is "what I have written", because the sentence goes on with another verb.') },
  ],
  examples: [
    { text: 'أَيْنَ أَنْتَ؟', translit: 'ayna anta?', gloss: T('Where are you?') },
    { text: 'مَا هُوَ الْحَقُّ؟', translit: 'mā huwa l-ḥaqqu?', gloss: T('What is truth?') },
    { text: 'أَتُحِبُّنِي؟', translit: 'a-tuḥibbunī?', gloss: T('Do you love me?') },
    { text: 'فِي الْمَسِيحِ الَّذِي يُقَوِّينِي', translit: 'fī l-masīḥi lladhī yuqawwīnī', gloss: T('In Christ, who strengthens me.') },
  ],
  tables: [
    { caption: T('The question words'), head: [T('Word'), T('Meaning'), T('Example')], rows: [['مَنْ (man)', T('who?'), 'مَنْ أَنْتَ (man anta)'], ['مَا (mā)', T('what is?'), 'مَا هذَا (mā hādhā)'], ['مَاذَا (mādhā)', T('what?'), 'مَاذَا فَعَلْتَ (mādhā faʿalta)'], ['أَيْنَ (ayna)', T('where?'), 'أَيْنَ الْبَيْتُ (ayna l-baytu)'], ['مَتَى (matā)', T('when?'), 'مَتَى جِئْتَ (matā jiʾta)'], ['كَيْفَ (kayfa)', T('how?'), 'كَيْفَ عَرَفْتَ (kayfa ʿarafta)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "a man who came"?'), options: [T('رَجُلٌ جَاءَ'), T('رَجُلٌ الَّذِي جَاءَ'), T('الرَّجُلُ الَّذِي جَاءَ')], answer: 0, explanation: T('After an indefinite noun {الَّذِي} is not used. The third option is "the man who came".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "___ أَنْتَ؟" ("where are you?")'), answer: ['أين', 'اين'], hint: T('It is God\'s question to Adam.'), explanation: T('{أَيْنَ} asks about place; the verb "to be" does not appear.') },
    { kind: 'choose', prompt: T('In {الْكِتَابُ الَّذِي كَتَبْتُهُ}, what does the {-hu} on the verb refer to?'), options: [T('the book'), T('the writer'), T('the reader')], answer: 0, explanation: T('The pronoun recalls the object, "book", which came first.') },
    { kind: 'match', prompt: T('Match the question word with its meaning.'), pairs: [{ a: 'مَنْ', b: T('who?') }, { a: 'مَتَى', b: T('when?') }, { a: 'كَيْفَ', b: T('how?') }, { a: 'لِمَاذَا', b: T('why?') }], answer: [0, 1, 2, 3], explanation: T('{لِمَاذَا} is {لِ} "for" plus {مَاذَا} "what".') },
  ],
};
