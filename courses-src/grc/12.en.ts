import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Four irregular verbs: εἰμί, οἶδα, φημί, ἔρχομαι'),
  subtitle: T('ἦν, οἶδα, ἔφη, ἔρχεται'),
  section: T('The verb'),
  bibleRef: ['JHN.1.10', 'JHN.9.25', 'JHN.4.25', 'JHN.14.3'],
  body: C(`These verbs depart from the {λύω} pattern and appear everywhere.

## {εἰμί} in the past and the future

The imperfect is {ἤμην}, {ἦς}, {ἦν}, {ἦμεν}, {ἦτε}, {ἦσαν}: "I was, you were". This verb has no aorist; {ἦν} is simply "was". The future is {ἔσομαι} "I will be", {ἔσται} "he will be", {ἔσονται} "they will be".

## {οἶδα}

It means "I know". The form is a perfect but the meaning is present: {οἶδα}, {οἶδας}, {οἶδεν}, {οἴδαμεν}, {οἴδατε}, {οἴδασιν}.

## {φημί}

This is another verb for "say". You mostly meet {φησίν} "he says" and {ἔφη} "he said".

## {ἔρχομαι}

It means "come, go". Its endings are different: {ἔρχομαι}, {ἔρχῃ}, {ἔρχεται}, {ἐρχόμεθα}, {ἔρχεσθε}, {ἔρχονται}. These are the endings of the middle voice. Many verbs have only middle forms in the present and are translated as active: {γίνομαι} "become", {δύναμαι} "be able", {πορεύομαι} "go".`),
  vocab: [
    V('οἶδα', 'οἶδα', 'to know'),
    V('φημί', 'φημί', 'to say, to affirm'),
    V('ἔρχομαι', 'ἔρχομαι', 'to come, to go'),
    V('πορεύομαι', 'πορεύομαι', 'to go, to travel'),
    V('τυφλός', 'τυφλός', 'blind'),
    V('ἄρτι', 'ἄρτι', 'now'),
    V('πάλιν', 'πάλιν', 'again'),
    V('ἔσται', 'εἰμί', 'he, she, it will be'),
    V('ἦσαν', 'εἰμί', 'they were'),
  ],
  rules: [
    { n: '1', text: T('{ἦν} is "was"; {ἔσται} is "will be".') },
    { n: '2', text: T('{οἶδα} has a perfect form and a present meaning: "I know".') },
    { n: '3', text: T('Middle endings of the present: {-ομαι}, {-ῃ}, {-εται}, {-όμεθα}, {-εσθε}, {-ονται}.') },
  ],
  notes: [
    { label: T('Words that lean'), text: T('In the present, {εἰμί} leans on the word before it and often loses its accent: {κύριός ἐστιν}. Such a word is called enclitic. The form {εἶ} "you are" does not do this. After {οὐκ}, or when it means "exists", the "he" form is written {ἔστιν}.') },
  ],
  examples: [
    { text: 'ἐν τῷ κόσμῳ ἦν', translit: 'en tō kosmō ēn', gloss: T('He was in the world.') },
    { text: 'ἓν οἶδα, ὅτι τυφλὸς ὢν ἄρτι βλέπω', translit: 'hen oida, hoti typhlos ōn arti blepō', gloss: T('One thing I know: I was blind and now I see.') },
    { text: 'οἶδα ὅτι Μεσσίας ἔρχεται', translit: 'oida hoti Messias erchetai', gloss: T('I know that the Messiah is coming.') },
    { text: 'πάλιν ἔρχομαι', translit: 'palin erchomai', gloss: T('I am coming again.') },
  ],
  tables: [
    { caption: T('Forms to recognize'), head: [T('Person'), T('εἰμί, imperfect'), T('εἰμί, future'), 'οἶδα', 'ἔρχομαι'], rows: [[T('I'), 'ἤμην', 'ἔσομαι', 'οἶδα', 'ἔρχομαι'], [T('you (one)'), 'ἦς', 'ἔσῃ', 'οἶδας', 'ἔρχῃ'], [T('he, she, it'), 'ἦν', 'ἔσται', 'οἶδε(ν)', 'ἔρχεται'], [T('we'), 'ἦμεν', 'ἐσόμεθα', 'οἴδαμεν', 'ἐρχόμεθα'], [T('you (several)'), 'ἦτε', 'ἔσεσθε', 'οἴδατε', 'ἔρχεσθε'], [T('they'), 'ἦσαν', 'ἔσονται', 'οἴδασι(ν)', 'ἔρχονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{οἴδαμεν} means:'), options: [T('we know'), T('we saw'), T('we say')], answer: 0, explanation: T('{οἶδα} has a present meaning, and {-μεν} is "we".') },
  exercises: [
    { kind: 'fill', prompt: T('Put {ἔρχομαι} in the "he" form, present: "ὁ κύριος ___".'), answer: 'ἔρχεται', hint: T('The middle "he" ending has {τ}.'), explanation: T('The middle third-person ending is {-εται}: "the Lord comes".') },
    { kind: 'choose', prompt: T('Which form is future?'), options: [T('ἔσται'), T('ἦν'), T('ἐστίν')], answer: 0, explanation: T('{ἔσται} "will be". {ἦν} is past and {ἐστίν} is present.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'ἔφη', b: T('he said') }, { a: 'ἦσαν', b: T('they were') }, { a: 'οἶδας', b: T('you know') }, { a: 'ἔρχονται', b: T('they are coming') }], answer: [0, 1, 2, 3], explanation: T('The endings {-σαν}, {-ας} and {-ονται} show the person; {ἔφη} is learned whole.') },
  ],
};
