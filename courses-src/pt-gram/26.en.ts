import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Types of subject and predicate'),
  subtitle: T('Bateram à porta. Houve luz.'),
  section: T('The clause and its parts'),
  bibleRef: ['GEN.1.3', 'JHN.3.14', 'MAT.26.41'],
  body: C(`Besides the simple, compound and understood subjects, there are cases in which we do not know who the subject is, or in which there is none.

## The indefinite subject

Someone acts, but we are not told who. Use the third person plural with no reference, {bateram à porta} "someone knocked at the door", or {se} with a verb that has no direct object: {vive-se bem aqui} "people live well here", {precisa-se de ajuda} "help is needed".

## The clause without a subject

The verb is impersonal. So it is with weather, {choveu} "it rained"; with {haver} meaning "there is", {houve luz} "there was light"; and with {fazer} for time, {faz dez anos} "it has been ten years". English puts "it" or "there" here; Portuguese puts nothing.

## A clause as subject

In {convém orar} "it is fitting to pray", what is fitting? {orar}: the whole clause is the subject.

## The three predicates

The nominal has a linking verb, and its head is the subject complement: {a carne é fraca} "the flesh is weak". The verbal has as its head a verb of action or event: {Jesus chorou} "Jesus wept". The verbal-nominal has both heads: {ela voltou alegre} "she came back happy", that is, she came back and was happy.`),
  vocab: [
    V('indeterminado', 'indeterminado', 'indefinite'),
    V('convém', 'convir', 'it is fitting'),
    V('importa', 'importar', 'it is necessary'),
    V('chover', 'chover', 'to rain'),
    V('voltar', 'voltar', 'to come back'),
    V('alegre', 'alegre', 'happy'),
    V('levantado', 'levantar', 'lifted up'),
    V('pronto', 'pronto', 'ready'),
  ],
  rules: [
    { n: '1', text: T('Indefinite: someone acts, but we are not told who. Non-existent: nobody acts.') },
    { n: '2', text: T('Nominal predicate: linking verb plus subject complement.') },
    { n: '3', text: T('Verbal-nominal: an action and a description in the same predicate.') },
  ],
  notes: [
    { label: T('Understood is not indefinite'), text: T('In {os pastores vieram e viram o menino} "the shepherds came and saw the child", the subject of {viram} is understood, because the text has already said who they are. If nothing in the text shows who acted, the subject is indefinite.') },
  ],
  examples: [
    { text: 'E houve luz.', gloss: T('And there was light. A clause with no subject; "luz" is the direct object of "houve".') },
    { text: 'importa que o Filho do Homem seja levantado', gloss: T('It is necessary that the Son of Man be lifted up. What is necessary? The clause "que o Filho do Homem seja levantado" is the subject.') },
    { text: 'o espírito está pronto, mas a carne é fraca', gloss: T('The spirit is ready, but the flesh is weak. Two nominal predicates: "está pronto" and "é fraca".') },
  ],
  tables: [
    { caption: T('Types of subject'), head: [T('Type'), T('Example'), T('Sign')], rows: [[T('simple'), 'A luz veio.', T('one head')], [T('compound'), 'O céu e a terra passarão.', T('two heads')], [T('understood'), 'Pequei.', T('the ending shows the person')], [T('indefinite'), 'Bateram à porta.', T('we are not told who')], [T('non-existent'), 'Choveu muito.', T('impersonal verb')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {choveu muito} "it rained a lot", the subject is:'), options: [T('indefinite'), T('understood'), T('non-existent')], answer: 2, explanation: T('Weather: nobody performs the act, and the verb is impersonal.') },
  exercises: [
    { kind: 'fill', prompt: T('Make the subject indefinite with the present of {viver}: "___-se bem nesta terra" ("People live well in this land").'), answer: 'Vive', hint: T('The verb stays in the third person singular.'), explanation: T('With no direct object, {se} makes the subject indefinite, and the verb does not become plural.') },
    { kind: 'choose', prompt: T('The predicate of {os discípulos voltaram alegres} "the disciples came back happy" is:'), options: [T('verbal'), T('nominal'), T('verbal-nominal')], answer: 2, explanation: T('It has two heads: the action {voltaram} and the subject complement {alegres}.') },
    { kind: 'match', prompt: T('Match the clause with the type of subject.'), pairs: [{ a: 'Bateram à porta.', b: T('indefinite') }, { a: 'Houve festa.', b: T('non-existent') }, { a: 'Cremos em Deus.', b: T('understood') }, { a: 'O pai e o filho voltaram.', b: T('compound') }], answer: [0, 1, 2, 3], explanation: T('Ask whether anyone is acting and whether the text or the verb shows who.') },
  ],
};
