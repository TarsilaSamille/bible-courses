import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Reading: John 1:1-5'),
  subtitle: T('فِي الْبَدْءِ كَانَ الْكَلِمَةُ'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`You already have what you need to read these five verses. Go slowly, one sentence at a time.

## Verse 1

{فِي الْبَدْءِ كَانَ الْكَلِمَةُ} (fī l-badʾi kāna l-kalimatu) "in the beginning was the Word". The noun {كَلِمَة} (kalima) is feminine, but the verb {كَانَ} (kāna) is masculine, because the "Word" here is a person, Christ. {عِنْدَ اللهِ} (ʿinda llāhi) is "with God". In {وَكَانَ الْكَلِمَةُ اللهَ} (wa-kāna l-kalimatu llāha), {اللهَ} ends in a: it is what is said of the subject, after {كَانَ}.

## Verse 3

{بِهِ كَانَ} (bihi kāna) is, word for word, "through him was": here {كَانَ} means "come into being". {لَمْ يَكُنْ شَيْءٌ} (lam yakun shayʾun) negates the past with the cut form: "nothing came to be". {مِمَّا} (mimmā) joins {مِنْ} (min) and {مَا} (mā): "of that which".

## Verse 4

Now the verb goes feminine, with "life": {كَانَتِ الْحَيَاةُ} (kānati l-ḥayātu). The final i just helps to link the t to the article. {نُورَ} ends in a, again after {كَانَ}: {كَانَتْ نُورَ النَّاسِ} (kānat nūra n-nāsi) "was the light of people".

## Verse 5

{يُضِيءُ} (yuḍīʾu) is present: the light still shines. {لَمْ تُدْرِكْهُ} (lam tudrikhu) comes from {أَدْرَكَ} (adraka) and is feminine because of {الظُّلْمَةُ} (aẓ-ẓulmatu). The {-hu} is the object and points to {النُّورُ} (an-nūru), masculine in Arabic.`),
  vocab: [
    V('بَدْء', 'بدء', '(badʾ) beginning'),
    V('كَلِمَة', 'كلمة', '(kalima) word'),
    V('عِنْدَ', 'عند', '(ʿinda) with, beside'),
    V('شَيْء', 'شيء', '(shayʾ) thing'),
    V('غَيْر', 'غير', '(ghayr) other than, without'),
    V('حَيَاة', 'حياة', '(ḥayāh) life'),
    V('نَاس', 'ناس', '(nās) people'),
    V('أَضَاءَ', 'أضاء', '(aḍāʾa) it shone'),
    V('ظُلْمَة', 'ظلمة', '(ẓulma) darkness'),
    V('أَدْرَكَ', 'أدرك', '(adraka) he reached, grasped'),
  ],
  rules: [
    { n: '1', text: T('After {كَانَ}, what is said of the subject goes into the accusative: {نُورَ}, {اللهَ}.') },
    { n: '2', text: T('{لَمْ} + cut form tells what did not happen.') },
    { n: '3', text: T('A final t without a vowel gains i before the article: {كَانَتِ الْحَيَاةُ}.') },
  ],
  notes: [
    { label: T('Two senses in one verb'), text: T('{أَدْرَكَ} is "to reach, overtake" and also "to grasp". Verse 5 may say that the darkness did not overcome the light or did not understand it. The Arabic translation leaves both open.') },
  ],
  examples: [
    { text: 'فِي الْبَدْءِ كَانَ الْكَلِمَةُ، وَالْكَلِمَةُ كَانَ عِنْدَ اللهِ', translit: 'fī l-badʾi kāna l-kalimatu, wa-l-kalimatu kāna ʿinda llāhi', gloss: T('In the beginning was the Word, and the Word was with God.') },
    { text: 'كُلُّ شَيْءٍ بِهِ كَانَ', translit: 'kullu shayʾin bihi kāna', gloss: T('All things came into being through him.') },
    { text: 'فِيهِ كَانَتِ الْحَيَاةُ، وَالْحَيَاةُ كَانَتْ نُورَ النَّاسِ', translit: 'fīhi kānati l-ḥayātu, wa-l-ḥayātu kānat nūra n-nāsi', gloss: T('In him was life, and the life was the light of people.') },
    { text: 'وَالظُّلْمَةُ لَمْ تُدْرِكْهُ', translit: 'wa-ẓ-ẓulmatu lam tudrikhu', gloss: T('And the darkness did not overcome it.') },
  ],
  tables: [
    { caption: T('The verbs of the passage'), head: [T('Verb'), T('Subject'), T('Tense')], rows: [['كَانَ (kāna)', 'الْكَلِمَةُ (al-kalimatu)', T('past')], ['لَمْ يَكُنْ (lam yakun)', 'شَيْءٌ (shayʾun)', T('negated past')], ['كَانَتْ (kānat)', 'الْحَيَاةُ (al-ḥayātu)', T('past, feminine')], ['يُضِيءُ (yuḍīʾu)', 'النُّورُ (an-nūru)', T('present')], ['لَمْ تُدْرِكْ (lam tudrik)', 'الظُّلْمَةُ (aẓ-ẓulmatu)', T('negated past, feminine')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Why is the verb masculine in {فِي الْبَدْءِ كَانَ الْكَلِمَةُ}?'), options: [T('Because the Word is Christ'), T('Because {كَلِمَة} is a masculine noun'), T('Because {كَانَ} has no feminine')], answer: 0, explanation: T('The noun is feminine, but the verb follows the person spoken of. The feminine of {كَانَ} appears in verse 4.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete verse 5: "وَالنُّورُ ___ فِي الظُّلْمَةِ" ("shines")'), answer: 'يضيء', hint: T('Present, "he", of the verb {أَضَاءَ}.'), explanation: T('{يُضِيءُ} is the present of {أَضَاءَ}, with {ي} at the start because "light" is masculine.') },
    { kind: 'choose', prompt: T('In {لَمْ تُدْرِكْهُ}, what does the final {-hu} refer to?'), options: [T('the light'), T('the darkness'), T('life')], answer: 0, explanation: T('{-hu} is masculine, like {النُّورُ}. "Darkness" and "life" are feminine in Arabic.') },
    { kind: 'match', prompt: T('Match the Arabic with its meaning.'), pairs: [{ a: 'فِي الْبَدْءِ', b: T('in the beginning') }, { a: 'عِنْدَ اللهِ', b: T('with God') }, { a: 'نُورُ النَّاسِ', b: T('the light of people') }, { a: 'كُلُّ شَيْءٍ', b: T('everything') }], answer: [0, 1, 2, 3], explanation: T('In all four, the last noun is in the genitive, ending in i.') },
  ],
};
