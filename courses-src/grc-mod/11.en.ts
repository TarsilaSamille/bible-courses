import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Reading: John 1:1-5'),
  subtitle: T('Ἐν ἀρχῇ ἦν ὁ λόγος · Στην αρχή ήταν ο Λόγος'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Open John 1:1-5 in ancient Greek and compare it with what you already know. The modern sentences here were written for this lesson.

## In the beginning

{Ἐν ἀρχῇ ἦν ὁ λόγος} "in the beginning was the Word". Today: {Στην αρχή ήταν ο Λόγος}. Ancient {ἐν} took the dative, a case that Modern Greek has lost. In its place stands {σε} with the accusative, here {στην αρχή}. The verb {ἦν} "was" is now {ήταν}.

## The accents

The ancient text is written with several marks: {ἦ}, {ὁ}, {ῇ}. Modern spelling keeps a single accent. The reading does not change because of that.

## Which word is the subject

In {θεὸς ἦν ὁ λόγος} the word {θεός} comes first, but the subject is {ὁ λόγος}, which has the article. {θεός}, without the article, says what the Word was: {Ο Λόγος ήταν Θεός}.

## The light

In verse 5, {τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει} "the light shines in the darkness" has its verb in the present. Today one says {λάμπει}: {Το φως λάμπει στο σκοτάδι}.

## False friends

The verb {φαίνομαι} exists today, but it means "seem, appear". The same word does not always keep the same meaning.`),
  vocab: [
    V('αρχή', 'αρχή', 'beginning'),
    V('σκοτάδι', 'σκοτάδι', 'darkness'),
    V('λάμπω', 'λάμπω', 'to shine'),
    V('φαίνομαι', 'φαίνομαι', 'to seem, to appear'),
    V('με', 'με', 'with'),
    V('γίνομαι', 'γίνομαι', 'to become, to happen'),
    V('χωρίς', 'χωρίς', 'without'),
    V('όλα', 'όλος', 'everything, all things'),
    V('αρχαίος', 'αρχαίος', 'ancient'),
  ],
  rules: [
    { n: '1', text: T('Ancient {ἐν} + dative; today {σε} + accusative.') },
    { n: '2', text: T('In {θεὸς ἦν ὁ λόγος}, the article points to the subject.') },
    { n: '3', text: T('{ἦν} is now {ήταν}.') },
  ],
  notes: [
    { label: T('What you can already read'), text: T('In John 1:4, {τὸ φῶς τῶν ἀνθρώπων} "the light of men" has the same words as today: {το φως των ανθρώπων}. The ending {-ων} is "of", in the plural.') },
  ],
  examples: [
    { text: 'Ἐν ἀρχῇ ἦν ὁ λόγος', translit: 'en arkhí in o lóghos', gloss: T('Ancient Greek: In the beginning was the Word.') },
    { text: 'Στην αρχή ήταν ο Λόγος.', translit: 'stin arkhí ítan o lóghos', gloss: T('Today\'s Greek: In the beginning was the Word.') },
    { text: 'τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', translit: 'to fos en ti skotía féni', gloss: T('Ancient Greek: The light shines in the darkness.') },
    { text: 'Το φως λάμπει στο σκοτάδι.', translit: 'to fos lámbi sto skotádhi', gloss: T('Today\'s Greek: The light shines in the darkness.') },
  ],
  tables: [
    { caption: T('Ancient and modern'), head: [T('John 1'), T('Today\'s Greek'), T('Meaning')], rows: [['ἐν ἀρχῇ', 'στην αρχή', T('in the beginning')], ['ἦν', 'ήταν', T('was')], ['ζωή', 'ζωή', T('life')], ['ἐν τῇ σκοτίᾳ', 'στο σκοτάδι', T('in the darkness')], ['φαίνει', 'λάμπει', T('shines')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What does Modern Greek use in place of {ἐν} + dative?'), options: [T('{σε} + nominative'), T('{με} + dative'), T('{σε} + accusative')], answer: 2, explanation: T('The dative left common use, and {σε} with the accusative took its place.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {ἦν} into today\'s Greek: "Στην αρχή ___ ο Λόγος".'), answer: 'ήταν', hint: T('Past of {είμαι}, with "he".'), explanation: T('{ήταν} is "was" or "were", for one or several.') },
    { kind: 'choose', prompt: T('In {θεὸς ἦν ὁ λόγος}, why is {λόγος} the subject?'), options: [T('because it comes first'), T('because it is accusative'), T('because it has the article')], answer: 2, explanation: T('Both nouns are nominative; the one with the article is the one being spoken about.') },
    { kind: 'match', prompt: T('Match the ancient with the modern.'), pairs: [{ a: 'ἦν', b: 'ήταν' }, { a: 'φαίνει', b: 'λάμπει' }, { a: 'ἐν ἀρχῇ', b: 'στην αρχή' }, { a: 'σκοτία', b: 'σκοτάδι' }], answer: [0, 1, 2, 3], explanation: T('Some words changed little, others were replaced.') },
  ],
};
