import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The imperfect'),
  subtitle: T('έγραφα, μιλούσα, ήθελα'),
  section: T('The verb'),
  bibleRef: ['LUK.18.13'],
  body: C(`Greek has two simple past tenses. {έγραψα} is "I wrote", the whole action. {έγραφα} is "I was writing, I used to write", the action in progress or as a habit. This second one is called the imperfect.

## Verbs like γράφω

Take the present stem with the past endings: {έγραφα}, {έγραφες}, {έγραφε}, {γράφαμε}, {γράφατε}, {έγραφαν}. The stress moves back as in the aorist.

## Verbs in -άω

{-ούσ-} comes in: {μιλούσα} "I was speaking", {μιλούσες}, {μιλούσε}, {μιλούσαμε}, {μιλούσατε}, {μιλούσαν}. In conversation there is also {μίλαγα}, with the same meaning.

## Forms to remember

{ήθελα} "I wanted", {ήξερα} "I knew", {έλεγα} "I was saying", {πήγαινα} "I was going", {έβλεπα} "I was seeing". {ήμουν} and {είχα} already play this role.

## The two together

{Διάβαζα όταν ήρθε ο Πέτρος} "I was reading when Peter came". The imperfect paints the scene; the aorist brings the event.

## I would like

{θα} + imperfect is "would": {θα ήθελα νερό} "I would like water", a polite request.`),
  vocab: [
    V('ήθελα', 'θέλω', 'I wanted'),
    V('ήξερα', 'ξέρω', 'I knew'),
    V('έλεγα', 'λέω', 'I was saying'),
    V('πήγαινα', 'πηγαίνω', 'I was going'),
    V('όταν', 'όταν', 'when'),
    V('συχνά', 'συχνά', 'often'),
    V('χτυπάω', 'χτυπάω', 'to strike, to knock'),
    V('περπατάω', 'περπατάω', 'to walk'),
    V('λίμνη', 'λίμνη', 'lake'),
    V('στήθος', 'στήθος', 'chest'),
  ],
  rules: [
    { n: '1', text: T('Imperfect: present stem + {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.') },
    { n: '2', text: T('Verbs in {-άω}: {-ούσα}, {-ούσες}, {-ούσε}.') },
    { n: '3', text: T('Scene or habit: imperfect. Whole event: aorist.') },
  ],
  notes: [
    { label: T('The same choice in the New Testament'), text: T('In Luke 18:13 the tax collector {ἔτυπτεν τὸ στῆθος αὐτοῦ} "was beating his chest", in the imperfect: the action goes on or repeats. Today one would say {χτυπούσε το στήθος του}.') },
  ],
  examples: [
    { text: 'Ο Ιησούς περπατούσε κοντά στη λίμνη.', translit: 'o iisús perpatúse kondá sti límni', gloss: T('Jesus was walking near the lake.') },
    { text: 'ἔτυπτεν τὸ στῆθος αὐτοῦ', translit: 'étipten to stíthos aftú', gloss: T('Ancient Greek: He was beating his chest.') },
    { text: 'Τα παιδιά έτρωγαν ψωμί όταν ήρθε ο πατέρας.', translit: 'ta pedhyá étroghan psomí ótan írthe o patéras', gloss: T('The children were eating bread when the father came.') },
  ],
  tables: [
    { caption: T('The two pasts'), head: [T('Person'), T('Aorist'), T('Imperfect'), T('Imperfect in -άω')], rows: [['εγώ', 'έγραψα', 'έγραφα', 'μιλούσα'], ['εσύ', 'έγραψες', 'έγραφες', 'μιλούσες'], [T('he, she'), 'έγραψε', 'έγραφε', 'μιλούσε'], ['εμείς', 'γράψαμε', 'γράφαμε', 'μιλούσαμε'], ['εσείς', 'γράψατε', 'γράφατε', 'μιλούσατε'], [T('they'), 'έγραψαν', 'έγραφαν', 'μιλούσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Paul often used to write" is:'), options: [T('Ο Παύλος θα γράψει συχνά.'), T('Ο Παύλος γράφει συχνά.'), T('Ο Παύλος έγραφε συχνά.')], answer: 2, explanation: T('A past habit calls for the imperfect, {έγραφε}.') },
  exercises: [
    { kind: 'fill', prompt: T('Imperfect of {θέλω}: "Εγώ ___ να μάθω" ("I wanted to learn").'), answer: 'ήθελα', hint: T('Instead of {ε-}, {η-} appears.'), explanation: T('{θέλω} and {ξέρω} take {η-} in the past.') },
    { kind: 'choose', prompt: T('In {Διάβαζα όταν ήρθε ο Πέτρος}, which action was already going on?'), options: [T('coming'), T('neither'), T('reading')], answer: 2, explanation: T('{διάβαζα} is imperfect, the scene; {ήρθε} is the event that happens in it.') },
    { kind: 'match', prompt: T('Match the aorist with the imperfect of the same verb.'), pairs: [{ a: 'είπα', b: 'έλεγα' }, { a: 'είδα', b: 'έβλεπα' }, { a: 'μίλησα', b: 'μιλούσα' }, { a: 'έφαγα', b: 'έτρωγα' }], answer: [0, 1, 2, 3], explanation: T('The imperfect starts from the present: {λέω}, {βλέπω}, {μιλάω}, {τρώω}.') },
  ],
};
