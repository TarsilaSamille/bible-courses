import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('The present tense'),
  subtitle: T('amo, creo, vivo'),
  section: T('Verbs'),
  bibleRef: ['JHN.11.26', 'MAT.6.12', '1JN.4.7'],
  body: C(`Spanish verbs fall into three families by the ending of the infinitive, the dictionary form: {-ar}, {-er}, {-ir}. Take that ending off and add the one for the person.

## The endings

"I" ends in {-o} in all three: {amo} "I love", {creo} "I believe", {vivo} "I live". "You" ends in {-s}: {amas}, {crees}, {vives}. "They" ends in {-n}: {aman}, {creen}, {viven}. The {-er} and {-ir} families part only in "we" and plural "you": {creemos}, {vivimos}; {creéis}, {vivís}.

## The pronoun is optional

The ending already says who acts. {yo} and {tú} appear for emphasis or contrast: {yo creo} "I do believe".

## What it expresses

What one does regularly, {ama a Dios} "he loves God"; what is happening now, {¿lloras?} "are you crying?"; and sometimes the near future: {mañana canto} "I am singing tomorrow".

## Negation

Just put {no} before the verb: {no creo} "I do not believe". There is no helping verb like "do".`),
  vocab: [
    V('amar', 'amar', 'to love'),
    V('creer', 'creer', 'to believe'),
    V('vivir', 'vivir', 'to live'),
    V('hablar', 'hablar', 'to speak'),
    V('comer', 'comer', 'to eat'),
    V('escribir', 'escribir', 'to write'),
    V('llorar', 'llorar', 'to weep'),
    V('leer', 'leer', 'to read'),
    V('perdonar', 'perdonar', 'to forgive'),
    V('deuda', 'deuda', 'debt'),
  ],
  rules: [
    { n: '1', text: T('"I" in {-o}, "you" in {-s}, "we" in {-mos}, "they" in {-n}.') },
    { n: '2', text: T('{-ar} keeps {a}; {-er} and {-ir} use {e} in "you, he, they".') },
    { n: '3', text: T('Negation is {no} before the verb.') },
  ],
  notes: [
    { label: T('vosotros and ustedes'), text: T('{vosotros amáis} "you love", to several people, is used in Spain and in the Reina-Valera 1960. In the Americas people say {ustedes aman}, with the "they" form.') },
  ],
  examples: [
    { text: '¿Crees esto?', gloss: T('Do you believe this?') },
    { text: 'como también nosotros perdonamos a nuestros deudores', gloss: T('as we also forgive our debtors') },
    { text: 'Todo aquel que ama, es nacido de Dios', gloss: T('Everyone who loves is born of God.') },
  ],
  tables: [
    { caption: T('The regular present'), head: [T('Person'), 'amar', 'creer', 'vivir'], rows: [['yo', 'amo', 'creo', 'vivo'], ['tú', 'amas', 'crees', 'vives'], ['él, ella, usted', 'ama', 'cree', 'vive'], ['nosotros', 'amamos', 'creemos', 'vivimos'], ['vosotros', 'amáis', 'creéis', 'vivís'], ['ellos, ustedes', 'aman', 'creen', 'viven']] },
  ],
  exercise: { kind: 'choose', prompt: T('"We write" ({escribir}) is:'), options: [T('escribemos'), T('escribimos'), T('escriben')], answer: 1, explanation: T('Verbs in {-ir} make "we" in {-imos}. {-emos} belongs to verbs in {-er}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ellos ___ en Dios" ({creer}, present).'), answer: 'creen', hint: T('Third person plural.'), explanation: T('"They" ends in {-n}: {cre-} + {-en}.') },
    { kind: 'choose', prompt: T('Who acts in {hablas}?'), options: [T('yo'), T('tú'), T('ellos')], answer: 1, explanation: T('The final {-s} is the mark of {tú}.') },
    { kind: 'match', prompt: T('Match the verb with the person.'), pairs: [{ a: 'vivo', b: 'yo' }, { a: 'vivimos', b: 'nosotros' }, { a: 'vivís', b: 'vosotros' }, { a: 'viven', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('The verb ending is enough to recognize the person.') },
  ],
};
