import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Subject and predicate'),
  subtitle: T('Jesus chorou. Disse Deus.'),
  section: T('The clause and its parts'),
  bibleRef: ['JHN.11.35', 'GEN.1.1', 'PSA.23.6'],
  body: C(`A clause is built around a verb. Its two essential parts are the subject and the predicate.

## The subject

It is the part the verb agrees with. Find the verb and ask who or what: in {a luz resplandece nas trevas} "the light shines in the darkness", what shines? {a luz}. The rest, {resplandece nas trevas}, is the predicate: what is said about it.

## The head

It is the main word of the subject. In {a tua palavra permanece} "your word remains", the head is {palavra}. With one head the subject is simple; with two or more it is compound: {a bondade e a misericórdia} "goodness and mercy".

## The subject after the verb

The order can change more freely than in English. In {criou Deus os céus} "God created the heavens", the one who created is {Deus}: it is the subject, although it comes after.

## The understood subject

Sometimes the verb ending already says who it is. In {pequei} "I sinned", it can only be {eu}. Schools call this subject "oculto" (hidden).`),
  vocab: [
    V('oração', 'oração', 'clause'),
    V('sujeito', 'sujeito', 'subject'),
    V('predicado', 'predicado', 'predicate'),
    V('núcleo', 'núcleo', 'head'),
    V('chorar', 'chorar', 'to weep'),
    V('criou', 'criar', 'created'),
    V('bondade', 'bondade', 'goodness'),
    V('misericórdia', 'misericórdia', 'mercy'),
    V('pequei', 'pecar', 'I sinned'),
  ],
  rules: [
    { n: '1', text: T('The subject is the part the verb agrees with, whether it comes before or after.') },
    { n: '2', text: T('One head: simple subject. Two or more: compound subject.') },
    { n: '3', text: T('Understood subject: it is not written, but the verb ending shows it.') },
  ],
  notes: [
    { label: T('What is not a rule'), text: T('The subject does not always perform the action. In {o mundo foi feito por ele} "the world was made by him", the subject is {o mundo}, which receives the action. What decides is agreement with the verb.') },
  ],
  examples: [
    { text: 'Jesus chorou', gloss: T('Jesus wept. Subject: "Jesus". Predicate: "chorou".') },
    { text: 'No princípio, criou Deus os céus e a terra', gloss: T('In the beginning God created the heavens and the earth. Subject: "Deus", after the verb. The rest is the predicate.') },
    { text: 'a bondade e a misericórdia me seguirão', gloss: T('Goodness and mercy will follow me. Compound subject with two heads: "bondade" and "misericórdia".') },
  ],
  tables: [
    { caption: T('Find the subject'), head: [T('Clause'), T('Subject'), T('Type')], rows: [['Jesus chorou.', 'Jesus', T('simple')], ['Disse Deus: Haja luz.', 'Deus', T('simple, after the verb')], ['O céu e a terra passarão.', 'o céu e a terra', T('compound')], ['Pequei contra o céu.', '(eu)', T('understood')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {perto está o Senhor} "the Lord is near", what is the subject?'), options: [T('o Senhor'), T('perto'), T('está')], answer: 0, explanation: T('Who is near? {o Senhor}. It comes after the verb, but the verb agrees with it.') },
  exercises: [
    { kind: 'fill', prompt: T('The understood subject of {cremos em Deus} "we believe in God" is the pronoun ___.'), answer: 'nós', hint: T('Look at the ending {-mos}.'), explanation: T('The ending {-mos} is first person plural.') },
    { kind: 'choose', prompt: T('The subject of {a fé e o amor permanecem} "faith and love remain" is:'), options: [T('compound'), T('simple'), T('understood')], answer: 0, explanation: T('There are two heads, {fé} and {amor}, and the verb is plural.') },
    { kind: 'match', prompt: T('Match the clause with its subject.'), pairs: [{ a: 'Disse Deus.', b: 'Deus' }, { a: 'Chegaram os pastores.', b: 'os pastores' }, { a: 'Creio na promessa.', b: T('eu, understood') }, { a: 'Vieste cedo.', b: T('tu, understood') }], answer: [0, 1, 2, 3], explanation: T('In the last two, only the verb ending shows the person.') },
  ],
};
