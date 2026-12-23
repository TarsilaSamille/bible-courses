import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The past and aspect'),
  subtitle: T('писал — написал'),
  section: T('The verb: present and aspect'),
  bibleRef: ['JHN.11.35', 'MAT.26.75', 'JHN.16.33'],
  body: C(`The Russian past is easy in form and subtle in meaning.

## The form

Take off {-ть} and add {-л}. The ending shows gender and number, not the person: {он читал} "he was reading, he read", {она читала}, {оно читало}, {они читали}. A man says {я читал}; a woman says {я читала}. Some verbs have no {-л} in the masculine: {он мог} "he could", {она могла}.

## Two verbs for one action

Almost every Russian verb belongs to one of two aspects. Aspect tells how the action is viewed.

The imperfective views the action in progress, repeated, or merely says that it took place: {он писал} "he was writing, he used to write". The perfective views it whole, with its limit or result: {он написал} "he wrote, he finished writing".

English "was writing" and "wrote" are forms of one verb. In Russian there are two verbs: {читать} and {прочитать} "to read".

## No present

The perfective has no present: an action seen whole is not in progress. Its forms with present endings refer to the future: {я напишу} "I will write".`),
  vocab: [
    V('написать', 'написать', 'to write (to the end)'),
    V('прочитать', 'прочитать', 'to read (to the end)'),
    V('сделать', 'сделать', 'to do, make (with a result)'),
    V('плакать', 'плакать', 'to weep'),
    V('прослезиться', 'прослезиться', 'to shed tears'),
    V('победить', 'победить', 'to overcome, defeat'),
    V('горько', 'горько', 'bitterly'),
    V('письмо', 'письмо', 'letter'),
    V('каждый', 'каждый', 'each, every'),
    V('вчера', 'вчера', 'yesterday'),
  ],
  rules: [
    { n: '1', text: T('Past: {-л}, {-ла}, {-ло}, {-ли}, by gender and number.') },
    { n: '2', text: T('Imperfective: action in progress or repeated. Perfective: whole action, with a limit or result.') },
    { n: '3', text: T('The perfective has no present.') },
  ],
  notes: [
    { label: T('Clues in the sentence'), text: T('{каждый день} "every day" goes with the imperfective in the past. {вдруг} "suddenly" often goes with the perfective.') },
  ],
  examples: [
    { text: 'Иисус прослезился', translit: 'Iisus proslezilsya', gloss: T('Jesus wept (tears came to his eyes).') },
    { text: 'плакал горько', translit: 'plakal gor’ko', gloss: T('He wept bitterly.') },
    { text: 'Я победил мир', translit: 'Ya pobedil mir', gloss: T('I have overcome the world.') },
    { text: 'Вчера она писала письмо.', translit: 'Vchera ona pisala pis’mo.', gloss: T('Yesterday she was writing a letter.') },
  ],
  tables: [
    { caption: T('The two aspects'), head: [T('Tense'), T('Imperfective'), T('Perfective')], rows: [[T('infinitive'), 'писать', 'написать'], [T('present'), 'я пишу', T('none')], [T('past'), 'я писал', 'я написал'], [T('future'), 'я буду писать', 'я напишу']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He wrote the letter to the end" is:'), options: [T('Он писал письмо.'), T('Он пишет письмо.'), T('Он написал письмо.')], answer: 2, explanation: T('The result calls for the perfective {написал}. {писал} does not say whether the letter was finished.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {читать} in the past: "она ___" ("she was reading").'), answer: 'читала', hint: T('The subject is feminine.'), explanation: T('Feminine past: {-ла}.') },
    { kind: 'choose', prompt: T('Complete: "Каждый день он ___ книгу" ("Every day he used to read the book").'), options: [T('прочитал'), T('прочитать'), T('читал')], answer: 2, explanation: T('A repeated action in the past: imperfective.') },
    { kind: 'match', prompt: T('Match the subject with the past of {быть}.'), pairs: [{ a: 'Иисус', b: 'был' }, { a: 'жизнь', b: 'была' }, { a: 'Слово', b: 'было' }, { a: 'люди', b: 'были' }], answer: [0, 1, 2, 3], explanation: T('Masculine, feminine, neuter and plural each have their own ending.') },
  ],
};
