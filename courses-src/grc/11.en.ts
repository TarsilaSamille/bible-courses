import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The infinitive and a first participle'),
  subtitle: T('λύειν, λῦσαι; ὁ πιστεύων'),
  section: T('The verb'),
  bibleRef: ['MAT.6.24', 'MAT.5.17', 'JHN.3.30', 'JHN.6.47'],
  body: C(`The infinitive names the action without telling the person: "to loose". The participle is an adjective made from a verb: "loosing, who looses".

## The forms of the infinitive

The present ends in {-ειν}: {λύειν} "to loose", {ἀκούειν} "to hear". The aorist ends in {-σαι}, with no augment: {λῦσαι}, {ἀκοῦσαι}. From {εἰμί} it is {εἶναι}. Contract verbs merge: {ποιεῖν}, {ἀγαπᾶν}.

## Where it appears

After {δύναται} "is able", {θέλω} "I want" and {δεῖ} "it is necessary": {δύναται ἀκούειν} "he can hear". With a verb of motion it tells the purpose: {ἦλθον πληρῶσαι} "I came to fulfil".

## Who does the action

If the infinitive has its own subject, that is usually in the accusative: {ἐκεῖνον δεῖ αὐξάνειν} "he must increase".

## The participle with an article

{πιστεύων} is "believing". With an article it becomes a person: {ὁ πιστεύων} "the one who believes", {οἱ πιστεύοντες} "those who believe".

## The negative

Infinitive and participle are usually negated with {μή}: {ὁ μὴ πιστεύων} "the one who does not believe".`),
  vocab: [
    V('δύναμαι', 'δύναμαι', 'to be able'),
    V('θέλω', 'θέλω', 'to want'),
    V('δεῖ', 'δεῖ', 'it is necessary'),
    V('δουλεύω', 'δουλεύω', 'to serve (as a slave)'),
    V('καταλύω', 'καταλύω', 'to destroy, to abolish'),
    V('αὐξάνω', 'αὐξάνω', 'to grow, to increase'),
    V('ἦλθον', 'ἔρχομαι', 'I came'),
    V('ἀλλά', 'ἀλλά', 'but'),
    V('οὐδείς', 'οὐδείς', 'no one'),
  ],
  rules: [
    { n: '1', text: T('Active infinitive: present {-ειν}, aorist {-σαι}.') },
    { n: '2', text: T('In the infinitive, present and aorist differ in point of view, not in time.') },
    { n: '3', text: T('Article + participle: "the one who…".') },
  ],
  notes: [
    { label: T('A subject for the infinitive'), text: T('English says "it is necessary for us to grow", with "for". Greek needs no such word; the one who acts is in the accusative: {δεῖ ἡμᾶς αὐξάνειν}.') },
  ],
  examples: [
    { text: 'Οὐδεὶς δύναται δυσὶ κυρίοις δουλεύειν', translit: 'oudeis dynatai dysi kyriois douleuein', gloss: T('No one can serve two masters.') },
    { text: 'οὐκ ἦλθον καταλῦσαι ἀλλὰ πληρῶσαι', translit: 'ouk ēlthon katalysai alla plērōsai', gloss: T('I did not come to abolish but to fulfil.') },
    { text: 'ἐκεῖνον δεῖ αὐξάνειν', translit: 'ekeinon dei auxanein', gloss: T('He must increase.') },
    { text: 'ὁ πιστεύων ἔχει ζωὴν αἰώνιον', translit: 'ho pisteuōn echei zōēn aiōnion', gloss: T('The one who believes has eternal life.') },
  ],
  tables: [
    { caption: T('Active infinitives'), head: [T('Verb'), T('Present'), T('Aorist')], rows: [['λύω', 'λύειν', 'λῦσαι'], ['ἀκούω', 'ἀκούειν', 'ἀκοῦσαι'], ['γράφω', 'γράφειν', 'γράψαι'], ['ποιέω', 'ποιεῖν', 'ποιῆσαι'], ['ἀγαπάω', 'ἀγαπᾶν', 'ἀγαπῆσαι'], ['πληρόω', 'πληροῦν', 'πληρῶσαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {οὐκ ἦλθον καταλῦσαι}, the infinitive shows:'), options: [T('cause'), T('place'), T('purpose')], answer: 2, explanation: T('After a verb of motion, the infinitive tells what one came for.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {ἀκούω} in the present infinitive: "δύναται ___" ("he can hear").'), answer: 'ἀκούειν', hint: T('Take off {-ω} and add a three-letter ending.'), explanation: T('The present active infinitive ends in {-ειν}.') },
    { kind: 'choose', prompt: T('{ὁ μὴ πιστεύων} means:'), options: [T('do not believe!'), T('he did not believe'), T('the one who does not believe')], answer: 2, explanation: T('Article with participle points to a person, and {μή} negates the participle.') },
    { kind: 'match', prompt: T('Match the present infinitive with the aorist.'), pairs: [{ a: 'λύειν', b: 'λῦσαι' }, { a: 'γράφειν', b: 'γράψαι' }, { a: 'ποιεῖν', b: 'ποιῆσαι' }, { a: 'πληροῦν', b: 'πληρῶσαι' }], answer: [0, 1, 2, 3], explanation: T('The aorist shows its {σ}, which in {γράψαι} is inside the {ψ}.') },
  ],
};
