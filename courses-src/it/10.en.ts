import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The future and the condizionale'),
  subtitle: T('parlerò, parlerei'),
  section: T('Verb tenses'),
  bibleRef: ['JHN.8.32', 'REV.21.4', 'LUK.15.18'],
  body: C(`Both come from the same stem, nearly the infinitive. Only the ending changes.

## The future

{-ò}, {-ai}, {-à}, {-emo}, {-ete}, {-anno}. Verbs in {-are} change the {a} to {e}: {parlerò} "I will speak", {leggerò}, {dormirò}. The accent on {-ò} and {-à} is compulsory.

## The condizionale

{-ei}, {-esti}, {-ebbe}, {-emmo}, {-este}, {-ebbero}: {parlerei} "I would speak". It is for what would depend on something and for polite requests: {vorrei} "I would like".

## Short stems

{sarò} "I will be", {avrò} "I will have", {andrò} "I will go", {farò} "I will do", {verrò} "I will come", {vedrò} "I will see", {potrò}, {dovrò}, {vorrò}. The condizionale has the same stem: {sarei}, {avrei}, {andrei}.

## One letter matters

{parleremo} "we will speak" has one {m}; {parleremmo} "we would speak" has two. {farò} is "I will do"; {farei} is "I would do".`),
  vocab: [
    V('conoscerete', 'conoscere', 'you will know'),
    V('farà', 'fare', 'will do, will make'),
    V('libero', 'libero', 'free'),
    V('asciugare', 'asciugare', 'to wipe, to dry'),
    V('lacrima', 'lacrima', 'tear'),
    V('morte', 'morte', 'death'),
    V('alzarsi', 'alzare', 'to get up'),
    V('vorrei', 'volere', 'I would like'),
    V('domani', 'domani', 'tomorrow'),
  ],
  rules: [
    { n: '1', text: T('Future: {-ò}, {-ai}, {-à}, {-emo}, {-ete}, {-anno}.') },
    { n: '2', text: T('Condizionale: {-ei}, {-esti}, {-ebbe}, {-emmo}, {-este}, {-ebbero}.') },
    { n: '3', text: T('"Would have said" = condizionale of the auxiliary + participle: {avrei detto}, {sarei andato}.') },
  ],
  notes: [
    { label: T('The future of guessing'), text: T('{sarà} can also mean "it must be, I suppose": {sarà vero?} "can it be true?".') },
  ],
  examples: [
    { text: 'conoscerete la verità e la verità vi farà liberi', gloss: T('You will know the truth, and the truth will set you free.') },
    { text: 'Egli asciugherà ogni lacrima dai loro occhi', gloss: T('He will wipe every tear from their eyes.') },
    { text: 'Vorrei leggere il Vangelo.', gloss: T('I would like to read the Gospel.') },
  ],
  tables: [
    { caption: T('Future and condizionale'), head: [T('Person'), T('Future'), 'Condizionale'], rows: [['io', 'parlerò', 'parlerei'], ['tu', 'parlerai', 'parleresti'], ['lui, lei', 'parlerà', 'parlerebbe'], ['noi', 'parleremo', 'parleremmo'], ['voi', 'parlerete', 'parlereste'], ['loro', 'parleranno', 'parlerebbero']] },
  ],
  exercise: { kind: 'choose', prompt: T('{farei} is:'), options: [T('I will do'), T('I would do'), T('I was doing')], answer: 1, explanation: T('The future "I will do" is {farò}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dio ___ con noi" (essere, future).'), answer: 'sarà', hint: T('The stem is sar-, with a final accent.'), explanation: T('{essere} has a short stem in the future: {sarò}, {sarai}, {sarà}.') },
    { kind: 'choose', prompt: T('"We would speak" is spelled:'), options: [T('parleremo'), T('parleremmo'), T('parlaremmo')], answer: 1, explanation: T('With double m it is condizionale. And the {a} of the infinitive becomes {e}.') },
    { kind: 'match', prompt: T('Match the infinitive with the future.'), pairs: [{ a: 'venire', b: 'verrò' }, { a: 'vedere', b: 'vedrò' }, { a: 'avere', b: 'avrò' }, { a: 'andare', b: 'andrò' }], answer: [0, 1, 2, 3], explanation: T('All lose a vowel; {venire} also turns n into r.') },
  ],
};
