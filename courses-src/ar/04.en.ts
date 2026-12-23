import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('The article: sun and moon letters'),
  subtitle: T('الشَّمْس، الْقَمَر'),
  section: T('Letters and sounds'),
  bibleRef: ['JHN.1.5', 'GEN.1.1', 'PSA.23.1'],
  body: C(`Arabic has a single article: {ال} (al). It serves masculine and feminine, singular and plural, and is written attached to the word: {بَيْت} (bayt) "house", {الْبَيْت} (al-bayt) "the house".

## Moon letters

Before half of the letters the {ل} is heard. These are the moon letters, after {الْقَمَر} (al-qamar) "the moon".

## Sun letters

Before the other half the {ل} is written but not said: the next letter doubles in its place. These are the sun letters, after {الشَّمْس} (ash-shams) "the sun". So too {النُّور} (an-nūr) "the light" and {الرَّبّ} (ar-rabb) "the Lord". Notice the shadda: it warns you.

They are the letters said with the tip of the tongue, close to l itself. The tongue is already there and moves straight on.

## The a that drops

After a vowel, the a of the article is not pronounced: {فِي الْبَيْتِ} (fī l-bayti) "in the house", {وَالنُّور} (wa-n-nūr) "and the light". The spelling keeps its alif.

## "A" is not said

There is no indefinite article. The final n plays that part: {كِتَابٌ} (kitābun) "a book", {الْكِتَاب} (al-kitāb) "the book". The article and the final n do not appear together.`),
  vocab: [
    V('شَمْس', 'شمس', '(shams) sun'),
    V('قَمَر', 'قمر', '(qamar) moon'),
    V('نُور', 'نور', '(nūr) light'),
    V('ظُلْمَة', 'ظلمة', '(ẓulma) darkness'),
    V('بَدْء', 'بدء', '(badʾ) beginning'),
    V('حَيَاة', 'حياة', '(ḥayāh) life'),
    V('سَمَاء', 'سماء', '(samāʾ) heaven, sky'),
    V('أَرْض', 'أرض', '(arḍ) earth'),
    V('وَ', 'و', '(wa) and'),
    V('الله', 'الله', '(Allāh) God'),
  ],
  rules: [
    { n: '1', text: T('Moon letter: say al-. Sun letter: the l turns into the next letter.') },
    { n: '2', text: T('The article is written the same way each time, {ال}, attached to the word.') },
    { n: '3', text: T('After a vowel, the initial a of the article drops in speech.') },
  ],
  notes: [
    { label: T('The name of God'), text: T('{الله} (Allāh) has a form of its own: the l is double and the next vowel is long, though its alif is not written. It is the word "God" in the Arabic Bible, from Genesis 1:1 on.') },
  ],
  examples: [
    { text: 'وَالنُّورُ يُضِيءُ فِي الظُّلْمَةِ', translit: 'wa-n-nūru yuḍīʾu fī ẓ-ẓulmati', gloss: T('And the light shines in the darkness.') },
    { text: 'فِي الْبَدْءِ', translit: 'fī l-badʾi', gloss: T('In the beginning.') },
    { text: 'الشَّمْسُ وَالْقَمَرُ', translit: 'ash-shamsu wa-l-qamaru', gloss: T('The sun and the moon.') },
  ],
  tables: [
    { caption: T('The two halves of the alphabet'), head: [T('Group'), T('Letters'), T('Examples')], rows: [[T('sun'), 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن', 'الشَّمْس (ash-shams)'], [T('sun'), 'د', 'الدَّم (ad-dam)'], [T('sun'), 'س', 'السَّلَام (as-salām)'], [T('moon'), 'ا ب ج ح خ ع غ ف ق ك م ه و ي', 'الْقَمَر (al-qamar)'], [T('moon'), 'ح', 'الْحَيَاة (al-ḥayāh)'], [T('moon'), 'ا', 'الْأَرْض (al-arḍ)']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you read {السَّمَاء}?'), options: [T('al-samāʾ'), T('as-samāʾ'), T('samāʾ-al')], answer: 1, explanation: T('{س} is a sun letter: the l is not heard and the s doubles.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the article to {بَيْت} ("the house"): ___'), answer: 'البيت', hint: T('The article is attached, making one word.'), explanation: T('{ب} is a moon letter, and the l is heard: {الْبَيْت}, al-bayt.') },
    { kind: 'choose', prompt: T('In which word is the l of the article heard?'), options: [T('النُّور'), T('الْقَمَر'), T('الرَّبّ')], answer: 1, explanation: T('{ق} is a moon letter. {ن} and {ر} are sun letters and carry shadda.') },
    { kind: 'match', prompt: T('Match the word with its reading.'), pairs: [{ a: 'النُّور', b: 'an-nūr' }, { a: 'السَّلَام', b: 'as-salām' }, { a: 'الدَّم', b: 'ad-dam' }, { a: 'الْحَيَاة', b: 'al-ḥayāh' }], answer: [0, 1, 2, 3], explanation: T('Only before {ح}, a moon letter, does the l still sound.') },
  ],
};
