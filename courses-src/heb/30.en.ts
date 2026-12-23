import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('The order of the sentence'),
  subtitle: T('בָּרָא אֱלֹהִים; יְהוָה הוּא הָאֱלֹהִים'),
  section: T('The sentence'),
  bibleRef: ['GEN.1.5', 'GEN.27.22', 'GEN.13.12', '1KI.18.39'],
  body: C(`There are two kinds of sentence in Hebrew: the one with a verb and the one without.

## The sentence with a verb

The verb usually comes first, then the subject and the object: {בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם} (bara elohim et hashshamayim) "God created the heavens". The verb already carries the person in its form, so the subject may be missing: {וַיֹּאמֶר} (vayyomer) is "and he said".

## When something else comes first

If the subject or the object moves to the front, there is a reason: emphasis, contrast or a new topic. In Genesis 13:12, {אַבְרָם יָשַׁב … וְלוֹט יָשַׁב} (avram yashav … velot yashav) sets Abram and Lot face to face: "Abram lived here, but Lot lived there".

## The sentence without a verb

It links two terms and is usually translated with "to be": {הַקֹּל קוֹל יַעֲקֹב} (haqqol qol yaʿaqov) "the voice is the voice of Jacob". Sometimes a pronoun comes in the middle: {יְהוָה הוּא הָאֱלֹהִים} (Adonai hu haelohim) "the Lord, he is God".

## The time

A sentence without a verb does not tell the time. For the past or the future one can use {הָיָה} (haya).`),
  vocab: [
    V('קוֹל', 'קוֹל', 'voice, sound'),
    V('יָשַׁב', 'יָשַׁב', 'to sit, dwell'),
    V('קָרָא', 'קָרָא', 'to call, read'),
    V('הֵם', 'הֵם', 'they'),
    V('אֲנַחְנוּ', 'אֲנַחְנוּ', 'we'),
    V('צֹאן', 'צֹאן', 'flock, sheep'),
    V('לֵב', 'לֵב', 'heart'),
    V('פֶּה', 'פֶּה', 'mouth'),
  ],
  rules: [
    { n: '1', text: T('Most common order with a verb: verb, subject, object.') },
    { n: '2', text: T('Subject or object before the verb: look for emphasis, contrast or a new topic.') },
    { n: '3', text: T('Sentence without a verb: usually translate with "is", "are", "was", according to context.') },
  ],
  notes: [
    { label: T('Calling it what?'), text: T('With {קָרָא} (qara), "to call", the one who receives the name comes with {לְ}: {וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם} (vayyiqra elohim laor yom) is "and God called the light day".') },
  ],
  examples: [
    { text: 'וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה', translit: 'vayyiqra elohim laor yom velaḥoshekh qara layela', gloss: T('And God called the light day, and the darkness he called night.') },
    { text: 'הַקֹּל קוֹל יַעֲקֹב', translit: 'haqqol qol yaʿaqov', gloss: T('The voice is the voice of Jacob.') },
    { text: 'אַבְרָם יָשַׁב בְּאֶרֶץ־כְּנָעַן וְלוֹט יָשַׁב בְּעָרֵי הַכִּכָּר', translit: 'avram yashav beerets kenaʿan velot yashav beʿare hakkikkar', gloss: T('Abram lived in the land of Canaan, and Lot lived in the cities of the plain.') },
    { text: 'יְהוָה הוּא הָאֱלֹהִים', translit: 'Adonai hu haelohim', gloss: T('The Lord, he is God.') },
  ],
  tables: [
    { caption: T('Two kinds of sentence'), head: [T('Kind'), T('Example'), T('Meaning')], rows: [[T('with a verb'), 'בָּרָא אֱלֹהִים', T('God created')], [T('no verb, noun + noun'), 'אַתָּה הָאִישׁ', T('you are the man')], [T('no verb, noun + adjective'), 'הָאִישׁ טוֹב', T('the man is good')], [T('with a pronoun in the middle'), 'יְהוָה הוּא הָאֱלֹהִים', T('the Lord, he is God')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In Genesis 1:5, why does {לַחֹשֶׁךְ} come before {קָרָא}?'), options: [T('to contrast it with the light'), T('because it is the subject'), T('because it is a question')], answer: 0, explanation: T('The sentence sets light against darkness, day against night; the subject is still God.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the pronoun "he": {יְהוָה} ___ {הָאֱלֹהִים}'), answer: 'הוּא', hint: T('Three letters, between the two terms of the sentence.'), explanation: T('The pronoun picks up the subject and links it to the other term.') },
    { kind: 'choose', prompt: T('Which of these sentences has no verb?'), options: [T('אַתָּה הָאִישׁ'), T('בָּרָא אֱלֹהִים'), T('וַיֵּלֶךְ אַבְרָם')], answer: 0, explanation: T('"You are the man": a pronoun and a noun, with no verb "to be".') },
    { kind: 'match', prompt: T('Match the sentence with its meaning.'), pairs: [{ a: 'וַיֵּלֶךְ אַבְרָם', b: T('and Abram went') }, { a: 'הָאִישׁ טוֹב', b: T('the man is good') }, { a: 'אֲנִי יְהוָה', b: T('I am the Lord') }, { a: 'בָּרָא אֱלֹהִים', b: T('God created') }], answer: [0, 1, 2, 3], explanation: T('With a verb, the subject comes after it; without one, the terms stand side by side.') },
  ],
};
