import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('The four conjugations'),
  subtitle: T('amo, amabam, amabo; amaturus sum'),
  section: T('Verb tenses and moods'),
  bibleRef: ['JHN.14.16', 'JHN.14.26', 'REV.1.8'],
  body: C(`Latin verbs fall into four families, the conjugations. The infinitive shows which: {amare} "to love", {habere} "to have", {mittere} "to send", {audire} "to hear". The second and third are spelled alike in the infinitive, but the "I" form separates them: {habeo} has {-eo}, {mitto} does not.

## The imperfect

It is the past that lasted or was repeated. It has {-ba-}: {amabam} "I was loving, I used to love", {habebam}, {mittebam}, {audiebam}.

## The future in -bo

The first and second conjugations use {-bo}, {-bis}, {-bit}: {amabo} "I will love", {habebit} "he will have".

## The future in -am, -es

The third and fourth use {-am}, {-es}, {-et}: {mittam} "I will send", {mittet} "he will send", {audiet} "he will hear". Watch out: {mittit} is "he sends", and {mittet} is "he will send".

## About to do

The form in {-urus} with {sum} speaks of what is about to happen: {amaturus sum} "I am about to love", {venturus est} "he is to come". It agrees with the subject: {Maria ventura est}.`),
  vocab: [
    V('amo', 'amo', 'to love (inf. amare)'),
    V('laudo', 'laudo', 'to praise (inf. laudare)'),
    V('voco', 'voco', 'to call (inf. vocare)'),
    V('rogo', 'rogo', 'to ask (inf. rogare)'),
    V('timeo', 'timeo', 'to fear (inf. timere)'),
    V('mitto', 'mitto', 'to send (inf. mittere)'),
    V('credo', 'credo', 'to believe (inf. credere)'),
    V('audio', 'audio', 'to hear (inf. audire)'),
    V('venturus', 'venio', 'who is to come'),
    V('manifesto', 'manifesto', 'to show (inf. manifestare)'),
  ],
  rules: [
    { n: '1', text: T('Imperfect: {-bam}, {-bas}, {-bat}, {-bamus}, {-batis}, {-bant}.') },
    { n: '2', text: T('Future of the 1st and 2nd: {-bo}, {-bis}, {-bit}.') },
    { n: '3', text: T('Future of the 3rd and 4th: {-am}, {-es}, {-et}.') },
  ],
  notes: [
    { label: T('Verbs like facio'), text: T('{facio} has {-io} in the "I" form, but its infinitive is {facere}. It belongs to the third conjugation, with an extra {i} in some forms: {faciunt}, {faciebam}, {faciet}.') },
  ],
  examples: [
    { text: 'et ego rogabo Patrem', gloss: T('And I will ask the Father.') },
    { text: 'ille vos docebit omnia', gloss: T('He will teach you all things.') },
    { text: 'qui est, et qui erat, et qui venturus est', gloss: T('Who is, and who was, and who is to come.') },
  ],
  tables: [
    { caption: T('The present'), head: [T('Person'), 'amare', 'habere', 'mittere', 'audire'], rows: [[T('I'), 'amo', 'habeo', 'mitto', 'audio'], [T('you (one)'), 'amas', 'habes', 'mittis', 'audis'], [T('he, she, it'), 'amat', 'habet', 'mittit', 'audit'], [T('we'), 'amamus', 'habemus', 'mittimus', 'audimus'], [T('you (several)'), 'amatis', 'habetis', 'mittitis', 'auditis'], [T('they'), 'amant', 'habent', 'mittunt', 'audiunt']] },
    { caption: T('The future'), head: [T('Person'), 'amare', 'habere', 'mittere', 'audire'], rows: [[T('I'), 'amabo', 'habebo', 'mittam', 'audiam'], [T('you (one)'), 'amabis', 'habebis', 'mittes', 'audies'], [T('he, she, it'), 'amabit', 'habebit', 'mittet', 'audiet'], [T('we'), 'amabimus', 'habebimus', 'mittemus', 'audiemus'], [T('you (several)'), 'amabitis', 'habebitis', 'mittetis', 'audietis'], [T('they'), 'amabunt', 'habebunt', 'mittent', 'audient']] },
  ],
  exercise: { kind: 'choose', prompt: T('{mittet} is:'), options: [T('he will send'), T('he sends'), T('he was sending')], answer: 0, explanation: T('In the third conjugation, {-et} is future. The present is {mittit}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dominum semper ___" ("I will always praise the Lord"; use {laudo}).'), answer: 'laudabo', hint: T('Future of a verb in -are, first person.'), explanation: T('The first conjugation makes its future with {-bo}.') },
    { kind: 'choose', prompt: T('"We were hearing" is:'), options: [T('audiebamus'), T('audiemus'), T('audimus')], answer: 0, explanation: T('{-ba-} is the mark of the imperfect. {audiemus} is "we will hear".') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'amas', b: T('you love') }, { a: 'amabas', b: T('you used to love') }, { a: 'amabis', b: T('you will love') }, { a: 'amaturus es', b: T('you are about to love') }], answer: [0, 1, 2, 3], explanation: T('{-ba-} is past, {-bi-} is future, and {-urus} with {sum} speaks of what is about to happen.') },
  ],
};
