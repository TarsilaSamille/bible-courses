import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('When, where and how'),
  subtitle: T('الْيَوْمَ، هُنَا، أَيْضًا'),
  section: T('The small words'),
  bibleRef: ['PSA.1.2', 'MAT.2.10', 'JHN.8.36', 'JHN.9.25'],
  body: C(`Arabic has no ending like English "-ly". It uses three ways.

## A noun in the accusative

This is the commonest. The ending a or {-an} turns the noun into "when" or "how": {يَوْم} (yawm) "day", {الْيَوْمَ} (al-yawma) "today"; {نَهَارًا وَلَيْلًا} (nahāran wa-laylan) "by day and by night"; {غَدًا} (ghadan) "tomorrow". So too {أَيْضًا} (ayḍan) "also", {مَعًا} (maʿan) "together", {أَوَّلًا} (awwalan) "first", {كَثِيرًا} (kathīran) "a lot", {جِدًّا} (jiddan) "very".

{أَبَدًا} (abadan) is "for ever"; with {لَا} (lā), "never".

## Fixed words

Some do not change: {الْآنَ} (al-āna) "now", {هُنَا} (hunā) "here", {هُنَاكَ} (hunāka) "there", {ثُمَّ} (thumma) "then, afterwards".

## {بِ} and a noun

{بِ} (bi) "with" plus a noun gives the manner: {بِالْحَقِيقَةِ} (bi-l-ḥaqīqati) "truly", {بِقُوَّةٍ} (bi-quwwatin) "with strength".

## The verb and its noun

To strengthen a verb, the noun of the same action is repeated in the accusative, with an adjective. Matthew 2:10 says of the wise men {فَرِحُوا فَرَحًا عَظِيمًا} (fariḥū faraḥan ʿaẓīman) "they rejoiced greatly", word for word "they rejoiced a great rejoicing".

The adverb usually comes after the verb, or first when it is to stand out.`),
  vocab: [
    V('الْيَوْمَ', 'اليوم', '(al-yawma) today'),
    V('الْآنَ', 'الآن', '(al-āna) now'),
    V('غَدًا', 'غد', '(ghadan) tomorrow'),
    V('أَبَدًا', 'أبدا', '(abadan) for ever; never (with "not")'),
    V('أَيْضًا', 'أيضا', '(ayḍan) also'),
    V('جِدًّا', 'جدا', '(jiddan) very'),
    V('مَعًا', 'معا', '(maʿan) together'),
    V('هُنَا', 'هنا', '(hunā) here'),
    V('هُنَاكَ', 'هناك', '(hunāka) there'),
    V('ثُمَّ', 'ثم', '(thumma) then'),
  ],
  rules: [
    { n: '1', text: T('A noun in a or {-an} serves as an adverb: {الْيَوْمَ}, {غَدًا}.') },
    { n: '2', text: T('{بِ} + noun gives the manner: {بِالْحَقِيقَةِ}.') },
    { n: '3', text: T('{أَبَدًا} with a negative is "never".') },
  ],
  notes: [
    { label: T('An article that changes the meaning'), text: T('{الْيَوْمَ} is "today", but it can also be "the day" as an object, in the accusative. The verb helps: in Matthew 6:11, "give us today", the object is the bread, so the word can just say when.') },
  ],
  examples: [
    { text: 'وَفِي نَامُوسِهِ يَلْهَجُ نَهَارًا وَلَيْلًا', translit: 'wa-fī nāmūsihi yalhaju nahāran wa-laylan', gloss: T('And on his law he meditates day and night.') },
    { text: 'فَرِحُوا فَرَحًا عَظِيمًا جِدًّا', translit: 'fariḥū faraḥan ʿaẓīman jiddan', gloss: T('They rejoiced with very great joy.') },
    { text: 'فَبِالْحَقِيقَةِ تَكُونُونَ أَحْرَارًا', translit: 'fa-bi-l-ḥaqīqati takūnūna aḥrāran', gloss: T('Then you will be truly free.') },
    { text: 'كُنْتُ أَعْمَى وَالْآنَ أُبْصِرُ', translit: 'kuntu aʿmā wa-l-āna ubṣiru', gloss: T('I was blind and now I see.') },
  ],
  tables: [
    { caption: T('From noun to adverb'), head: [T('Noun'), T('Adverb'), T('Meaning')], rows: [['يَوْم (yawm)', 'الْيَوْمَ (al-yawma)', T('today')], ['لَيْل (layl)', 'لَيْلًا (laylan)', T('by night')], ['نَهَار (nahār)', 'نَهَارًا (nahāran)', T('by day')], ['أَبَد (abad)', 'أَبَدًا (abadan)', T('for ever')], ['كَثِير (kathīr)', 'كَثِيرًا (kathīran)', T('a lot')], ['أَوَّل (awwal)', 'أَوَّلًا (awwalan)', T('first')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What turns {لَيْل} "night" into "by night"?'), options: [T('The ending {-an}'), T('The article {ال}'), T('The ending {-in}')], answer: 0, explanation: T('The accusative says when: {لَيْلًا}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "today": "أَعْطِنَا ___" ("give us today")'), answer: 'اليوم', hint: T('It is the word "day" with the article.'), explanation: T('"The day", in the accusative, means "today": {الْيَوْمَ}.') },
    { kind: 'choose', prompt: T('What does {لَا أَخَافُ أَبَدًا} mean?'), options: [T('I never fear'), T('I do not fear now'), T('I do not fear much')], answer: 0, explanation: T('With a negative, {أَبَدًا} is "never".') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'الْآنَ', b: T('now') }, { a: 'غَدًا', b: T('tomorrow') }, { a: 'هُنَا', b: T('here') }, { a: 'هُنَاكَ', b: T('there') }], answer: [0, 1, 2, 3], explanation: T('Two say when, two say where.') },
  ],
};
