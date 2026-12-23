import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('The passive voice'),
  subtitle: T('amatur, amabitur, amatus est'),
  section: T('Verb tenses and moods'),
  bibleRef: ['JHN.1.6', 'JHN.3.18', 'JHN.14.21'],
  body: C(`In the passive voice the subject receives the action: {servus vocatur} "the servant is called".

## A single word

In the present, imperfect and future, the passive is made with the endings {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}, the same as the deponents: {amor} "I am loved", {amabatur} "he was being loved", {amabitur} "he will be loved". In the third and fourth conjugations the future is {mittetur}, {audietur}.

## Two words

The perfect uses the passive participle with {sum}: {amatus est} "he was loved, he has been loved". The participle comes from the fourth part of the verb and agrees with the subject: {Maria vocata est}, {verba audita sunt}.

## A common mistake

{vocatus est} is not "he is called", although {est} is "is". The meaning is past: "he was called".

## By whom

The person who acts goes in the ablative with {a} or {ab}: {a Deo missus}. {ab} appears before a vowel and {h}; {a} appears before many consonants. The thing used goes in the ablative with no preposition: {verbo vocatus est} "he was called with a word".`),
  vocab: [
    V('amatus', 'amo', 'loved'),
    V('missus', 'mitto', 'sent'),
    V('vocatus', 'voco', 'called'),
    V('judico', 'judico', 'to judge (inf. judicare)'),
    V('salvo', 'salvo', 'to save (inf. salvare)'),
    V('aperio', 'aperio', 'to open (inf. aperire)'),
    V('a', 'a', 'by, from (+ ablative)'),
    V('jam', 'jam', 'already, now'),
    V('altissimus', 'altus', 'most high'),
  ],
  rules: [
    { n: '1', text: T('Passive endings: {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}.') },
    { n: '2', text: T('Perfect passive: participle + {sum}, with past meaning.') },
    { n: '3', text: T('Person who acts: {a} or {ab} + ablative. Thing used: ablative alone.') },
  ],
  notes: [
    { label: T('The vowel of the future'), text: T('In {amabitur} there is an {i}, but the "you" form is {amaberis}, with {e}. In {mittitur} "he is sent" and {mittetur} "he will be sent", a single vowel separates present and future.') },
  ],
  examples: [
    { text: 'Fuit homo missus a Deo', gloss: T('There was a man sent by God.') },
    { text: 'Qui autem diligit me, diligetur a Patre meo', gloss: T('And whoever loves me will be loved by my Father.') },
    { text: 'qui autem non credit, jam judicatus est', gloss: T('But whoever does not believe has already been judged.') },
  ],
  tables: [
    { caption: T('The passive of amo'), head: [T('Person'), T('Present'), T('Imperfect'), T('Future'), T('Perfect')], rows: [[T('I'), 'amor', 'amabar', 'amabor', 'amatus sum'], [T('you (one)'), 'amaris', 'amabaris', 'amaberis', 'amatus es'], [T('he'), 'amatur', 'amabatur', 'amabitur', 'amatus est'], [T('we'), 'amamur', 'amabamur', 'amabimur', 'amati sumus'], [T('you (several)'), 'amamini', 'amabamini', 'amabimini', 'amati estis'], [T('they'), 'amantur', 'amabantur', 'amabuntur', 'amati sunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('{amatus est} is:'), options: [T('he will be loved'), T('he was loved'), T('he loved')], answer: 1, explanation: T('Passive participle with {est} forms the perfect passive. "He loved" is {amavit}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Servus a domino ___" ("the servant is called by the master"; use {voco}).'), answer: 'vocatur', hint: T('Present passive, a single word.'), explanation: T('In the present the passive changes {-t} into {-tur}.') },
    { kind: 'choose', prompt: T('"By the king", with a passive verb, is:'), options: [T('a regem'), T('a rege'), T('a regis')], answer: 1, explanation: T('{a} takes the ablative, and the ablative of {rex} is {rege}.') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'mittit', b: T('he sends') }, { a: 'mittitur', b: T('he is sent') }, { a: 'mittetur', b: T('he will be sent') }, { a: 'missus est', b: T('he was sent') }], answer: [0, 1, 2, 3], explanation: T('{-t} is active, {-tur} is passive, and the perfect passive has two words.') },
  ],
};
