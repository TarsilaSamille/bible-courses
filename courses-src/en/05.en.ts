import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Reading: John 1:1-5'),
  subtitle: T('In the beginning was the Word'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Let us read the opening of John's Gospel in the KJV. Almost everything is in the past simple of {be}: {was}.

## Verse 1

{In the beginning was the Word}: the verb {was} comes before the subject {the Word}. This gives the sentence weight. The usual order would be {the Word was in the beginning}. {the Word was with God} says who he was with. In {the Word was God}, the subject is {the Word}. {God} has no article, because it works as a proper name.

## Verses 2 and 3

{The same} means "this very one", that is, {he}. {All things were made by him} means that he made all things: {were made} looks at the things that received the action, and {by} shows who did it. {without him} is "apart from him". {was not any thing made} is the same as {nothing was made}.

## Verses 4 and 5

{In him was life}: once more the verb comes before the subject. {the light of men} is "the light that people have".

In verse 5 the tense changes. {shineth} is present, today {shines}: the light goes on shining. {comprehended} is past, and {not} comes after the verb: today we would say {did not comprehend it}. The margin of the KJV also suggests the meaning "receive".`),
  vocab: [
    V('beginning', 'beginning', 'start'),
    V('with', 'with', 'in the company of'),
    V('without', 'without', 'not having; apart from'),
    V('thing', 'thing', 'object, matter'),
    V('made', 'make', 'created, produced'),
    V('shine', 'shine', 'to give out light'),
    V('darkness', 'darkness', 'absence of light'),
    V('comprehend', 'comprehend', 'to understand; to take in'),
    V('by', 'by', 'shows who does the action'),
    V('nothing', 'nothing', 'not one thing'),
  ],
  rules: [
    { n: '1', text: T('The KJV can put the verb before the subject: {In him was life}.') },
    { n: '2', text: T('{were made by him}: {by} introduces the one who did the action.') },
    { n: '3', text: T('{shineth} is present; {comprehended} is past.') },
  ],
  notes: [
    { label: T('The capital letter'), text: T('{Word} has a capital letter because here it names a person. For an ordinary unit of speech we write {word}.') },
  ],
  examples: [
    { text: 'In the beginning was the Word, and the Word was with God, and the Word was God', gloss: T('The Word was there at the start; the Word was with God and was God.') },
    { text: 'All things were made by him', gloss: T('He made everything.') },
    { text: 'In him was life; and the life was the light of men', gloss: T('Life was in him, and that life gave light to people.') },
    { text: 'And the light shineth in darkness; and the darkness comprehended it not', gloss: T('The light shines in the dark, and the dark did not take it in.') },
  ],
  tables: [
    { caption: T('From the KJV to today\'s English'), head: ['KJV', T('Today')], rows: [['in the beginning was the Word', 'the Word was in the beginning'], ['was not any thing made', 'nothing was made'], ['the light shineth', 'the light shines'], ['comprehended it not', 'did not comprehend it']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {In him was life}, what is the subject?'), options: [T('him'), T('was'), T('life')], answer: 2, explanation: T('In the usual order it would be {life was in him}: {life} is what was in him.') },
  exercises: [
    { kind: 'fill', prompt: T('Write today\'s form: "the light ___ in darkness" (KJV: {shineth}).'), answer: 'shines', hint: T('Replace -eth with today\'s ending for {he, she, it}.'), explanation: T('{-eth} marks the present for {he, she, it}, today {-s}.') },
    { kind: 'choose', prompt: T('{comprehended it not} would be today:'), options: [T('does not comprehend it'), T('did not comprehended it'), T('did not comprehend it')], answer: 2, explanation: T('The past moves to {did}, and {comprehend} stays in the base form.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'the same', b: T('this very one') }, { a: 'without him', b: T('apart from him') }, { a: 'by him', b: T('done through his action') }, { a: 'with God', b: T('in God\'s company') }], answer: [0, 1, 2, 3], explanation: T('{with} and {without} are opposites, and {by} shows who did it.') },
  ],
};
