import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Reading: John 1:1-5'),
  subtitle: T('En el principio era el Verbo'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Five short verses, resting on three verb forms: {era}, {estaba} and {fue}.

## Verses 1 and 2

{En el principio era el Verbo}: {era} is the imperfect of {ser}. It describes what already existed, without saying when it began. The subject, {el Verbo} "the Word", comes after the verb. {era con Dios} uses {ser} for presence; today it would be {estaba con Dios}. {Este}, in verse 2, looks back to {el Verbo}, masculine.

## Verse 3

{Todas las cosas por él fueron hechas}: it is passive. {fueron hechas} is feminine plural because of {las cosas}. Then {sin él nada … fue hecho}: since {nada} comes before the verb, there is no {no}. {lo que ha sido hecho} is "what has been made", in the perfect.

## Verse 4

{En él estaba la vida}: {estar} tells where life is found. {la vida era la luz}: {ser} tells what it is. English has "was" for both.

## Verse 5

{resplandece} "shines" is in the present: the light keeps shining. {no prevalecieron} "did not prevail" is preterite, third person plural, and its subject is {las tinieblas}. {contra ella} looks back to {la luz}, feminine.`),
  vocab: [
    V('verbo', 'verbo', 'verb; Word'),
    V('principio', 'principio', 'beginning'),
    V('con', 'con', 'with'),
    V('todo', 'todo', 'all'),
    V('sin', 'sin', 'without'),
    V('nada', 'nada', 'nothing'),
    V('resplandecer', 'resplandecer', 'to shine'),
    V('tinieblas', 'tiniebla', 'darkness'),
    V('prevalecer', 'prevalecer', 'to prevail'),
    V('hombre', 'hombre', 'man'),
  ],
  rules: [
    { n: '1', text: T('{era} describes what already existed.') },
    { n: '2', text: T('In the passive, the participle agrees: {las cosas fueron hechas}.') },
    { n: '3', text: T('{él} looks back to {el Verbo}; {ella} looks back to {la luz}.') },
  ],
  notes: [
    { label: T('Why Verbo'), text: T('{Verbo} comes from Latin "verbum", which means "word". In everyday Spanish, {verbo} is the grammar term "verb".') },
  ],
  examples: [
    { text: 'En el principio era el Verbo', gloss: T('In the beginning was the Word.') },
    { text: 'En él estaba la vida, y la vida era la luz de los hombres.', gloss: T('In him was life, and the life was the light of men.') },
    { text: 'La luz en las tinieblas resplandece', gloss: T('The light shines in the darkness.') },
  ],
  tables: [
    { caption: T('What refers to what'), head: [T('Word in the text'), T('Refers to'), T('Verse')], rows: [['Este', 'el Verbo', '2'], ['por él, sin él', 'el Verbo', '3'], ['en él', 'el Verbo', '4'], ['contra ella', 'la luz', '5']] },
  ],
  exercise: { kind: 'choose', prompt: T('{era} in John 1:1 shows:'), options: [T('something that happened all at once'), T('something that already existed'), T('something still to come')], answer: 1, explanation: T('It is the imperfect: it describes without marking a beginning or an end.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the participle of {hacer}: "Todas las cosas fueron ___".'), answer: 'hechas', hint: T('It agrees with {las cosas}.'), explanation: T('With {ser}, the participle follows the subject, here feminine plural.') },
    { kind: 'choose', prompt: T('In {no prevalecieron contra ella}, {ella} is:'), options: [T('la vida'), T('la luz'), T('el Verbo')], answer: 1, explanation: T('In verse 5 it is {la luz} that shines, and the darkness did not prevail against it.') },
    { kind: 'match', prompt: T('Match the verb with its tense.'), pairs: [{ a: 'era', b: T('imperfect') }, { a: 'resplandece', b: T('present') }, { a: 'prevalecieron', b: T('preterite') }, { a: 'ha sido', b: T('perfect with {haber}') }], answer: [0, 1, 2, 3], explanation: T('The text moves from what already existed to what was made and to what still shines.') },
  ],
};
