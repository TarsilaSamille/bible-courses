import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Reading: the Our Father'),
  subtitle: T('Pater noster, qui es in cælis'),
  section: T('Readings from the Vulgate'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`The prayer of Matthew 6:9-13 is made almost wholly of requests. The verbs of the requests are in the subjunctive or in the imperative, the form for commands and requests.

## The address

{Pater noster, qui es in cælis}: {qui} is "who", and {es} is "you are", because the Father is being spoken to. {in cælis} is ablative plural.

## Three wishes

{sanctificetur} "may it be made holy" is present subjunctive passive: note the ending {-tur}. The subject is {nomen tuum}. {adveniat} "may it come" and {fiat} "may it be done" are subjunctives too. {sicut in cælo et in terra} is "as in heaven, so also on earth".

## The requests

{da nobis} "give us" and {dimitte nobis} "forgive us" are imperatives: one asks directly. {nobis} is dative. {debita nostra} "our debts" is neuter plural, the direct object. {debitoribus nostris} is dative plural, "to our debtors".

## The end

{ne nos inducas} "do not lead us" uses {ne} with the subjunctive to ask that something not happen. {in tentationem} is accusative, because there is movement. {libera nos a malo}: {a} takes the ablative.`),
  vocab: [
    V('noster', 'noster', 'our'),
    V('sanctifico', 'sanctifico', 'to make holy'),
    V('advenio', 'advenio', 'to come, to arrive'),
    V('voluntas', 'voluntas', 'will (f., gen. voluntatis)'),
    V('sicut', 'sicut', 'just as'),
    V('panis', 'panis', 'bread (m., gen. panis)'),
    V('hodie', 'hodie', 'today'),
    V('dimitto', 'dimitto', 'to forgive, to let go'),
    V('debitum', 'debitum', 'debt (n.)'),
    V('debitor', 'debitor', 'debtor (m., gen. debitoris)'),
    V('induco', 'induco', 'to lead into'),
    V('libero', 'libero', 'to free'),
  ],
  rules: [
    { n: '1', text: T('A wish in the third person: subjunctive, {adveniat}, {fiat}.') },
    { n: '2', text: T('Direct request to one person: imperative, {da}, {dimitte}, {libera}.') },
    { n: '3', text: T('Negative request: {ne} + subjunctive, {ne inducas}.') },
  ],
  notes: [
    { label: T('The bread in Matthew and Luke'), text: T('In Matthew 6:11 the Vulgate has {panem nostrum supersubstantialem}, "supersubstantial". In Luke 11:3 it has {quotidianum} "daily", and this is the word used when the prayer is said in Latin.') },
  ],
  examples: [
    { text: 'Pater noster, qui es in cælis, sanctificetur nomen tuum.', gloss: T('Our Father, who are in heaven, may your name be made holy.') },
    { text: 'Adveniat regnum tuum; fiat voluntas tua, sicut in cælo et in terra.', gloss: T('May your kingdom come; may your will be done, on earth as in heaven.') },
    { text: 'et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris', gloss: T('And forgive us our debts, as we also forgive our debtors.') },
    { text: 'Et ne nos inducas in tentationem, sed libera nos a malo.', gloss: T('And do not lead us into temptation, but free us from evil.') },
  ],
  tables: [
    { caption: T('The verbs of the prayer'), head: [T('Verb'), T('Form'), T('Meaning')], rows: [['sanctificetur', T('passive subjunctive'), T('may it be made holy')], ['adveniat', T('subjunctive'), T('may it come')], ['fiat', T('subjunctive'), T('may it be done')], ['da', T('imperative'), T('give')], ['dimitte', T('imperative'), T('forgive')], ['ne inducas', T('ne + subjunctive'), T('do not lead')], ['libera', T('imperative'), T('free')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the subject of {sanctificetur}?'), options: [T('nomen tuum'), T('Pater noster'), T('cælis')], answer: 0, explanation: T('{nomen tuum} is a neuter nominative. The request is that the name be made holy.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Adveniat ___ tuum" ("may your kingdom come").'), answer: 'regnum', hint: T('Neuter nominative of the second declension.'), explanation: T('It is the subject of {adveniat}. The adjective {tuum} already shows that the noun is neuter.') },
    { kind: 'choose', prompt: T('Why {in tentationem} and not {in tentatione}?'), options: [T('there is movement into it'), T('it is the subject'), T('the word is plural')], answer: 0, explanation: T('{in} with the accusative shows where one is led. With the ablative it would show where one is.') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'adveniat', b: T('may it come') }, { a: 'fiat', b: T('may it be done') }, { a: 'libera', b: T('free') }, { a: 'dimitte', b: T('forgive') }], answer: [0, 1, 2, 3], explanation: T('The first two are subjunctives, a wish in the third person. The others are imperatives.') },
  ],
};
