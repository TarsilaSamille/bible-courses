import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: Psalm 23'),
  subtitle: T('O SENHOR é o meu pastor'),
  section: T('Reading'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`The psalm has six verses and changes voice in the middle. See how the verb shows it.

## Verses 1 to 3: speaking about God

{O SENHOR é o meu pastor; nada me faltará} "the LORD is my shepherd; I shall lack nothing": a present and a future. {Deitar-me faz} is an old order for "makes me lie down". {guia-me} "guides me" and {Refrigera} "refreshes" are present with the subject "he", the Lord. {guia-me} could look like a command, but here it tells what the shepherd does.

## Verse 4: speaking to God

{Ainda que eu andasse} "even if I walked" is imperfect subjunctive, and {não temeria} "I would not fear" is conditional: an imagined case. The reason comes in the present: {porque tu estás comigo} "for you are with me". Now God is {tu}. {a tua vara e o teu cajado me consolam} "your rod and your staff comfort me": two subjects, plural verb.

## Verse 5

{Preparas} "you prepare" and {unges} "you anoint" have {-s}, the mark of {tu}. {perante mim} is "before me". {transborda} "overflows" has {o meu cálice} "my cup" as its subject.

## Verse 6

The future returns: {me seguirão} "will follow me", plural because of {a bondade e a misericórdia}, and {habitarei} "I will dwell". {por longos dias} is "for long days, for a long time".`),
  vocab: [
    V('deitar', 'deitar', 'to lay down'),
    V('alma', 'alma', 'soul'),
    V('veredas', 'vereda', 'paths'),
    V('justiça', 'justiça', 'righteousness, justice'),
    V('vara', 'vara', 'rod'),
    V('cajado', 'cajado', 'staff'),
    V('perante', 'perante', 'before, in front of'),
    V('inimigos', 'inimigo', 'enemies'),
    V('óleo', 'óleo', 'oil'),
    V('cálice', 'cálice', 'cup'),
    V('transborda', 'transbordar', 'overflows'),
    V('habitar', 'habitar', 'to dwell'),
  ],
  rules: [
    { n: '1', text: T('{ele} in verses 1 to 3; {tu} in verses 4 and 5.') },
    { n: '2', text: T('The {-s} of {Preparas} and {unges} marks {tu}.') },
    { n: '3', text: T('Two subjects joined by {e} take a plural verb.') },
  ],
  notes: [
    { label: T('Certamente que'), text: T('In verse 6, the {que} after {Certamente} "surely" only strengthens the certainty. Without it the meaning is the same.') },
  ],
  examples: [
    { text: 'Refrigera a minha alma', gloss: T('He refreshes my soul.') },
    { text: 'a tua vara e o teu cajado me consolam', gloss: T('Your rod and your staff comfort me.') },
    { text: 'unges a minha cabeça com óleo, o meu cálice transborda', gloss: T('You anoint my head with oil, my cup overflows.') },
    { text: 'habitarei na Casa do SENHOR por longos dias', gloss: T('I will dwell in the house of the LORD for long days.') },
  ],
  tables: [
    { caption: T('The verbs of the psalm'), head: [T('Verse'), T('Form'), T('Who'), T('Tense')], rows: [['1', 'faltará', 'nada', T('future')], ['2', 'guia', T('he, the Lord'), T('present')], ['4', 'andasse', 'eu', T('imperfect subjunctive')], ['4', 'temeria', 'eu', T('conditional')], ['5', 'preparas', 'tu', T('present')], ['6', 'seguirão', 'a bondade e a misericórdia', T('future')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In which verse does the psalmist start speaking to God?'), options: [T('in 4'), T('in 2'), T('in 6')], answer: 0, explanation: T('In verse 4 {tu}, {tua} and {teu} appear.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "A paz e a alegria me ___" (seguir, future).'), answer: 'seguirão', hint: T('There are two subjects.'), explanation: T('Two subjects take the plural, as in verse 6.') },
    { kind: 'choose', prompt: T('Why is {temeria} in the conditional?'), options: [T('because it answers an imagined case'), T('because it tells a past event'), T('because it is a command')], answer: 0, explanation: T('{Ainda que eu andasse} imagines the situation, and {temeria} says what would happen.') },
    { kind: 'match', prompt: T('Match the verb with its subject in the psalm.'), pairs: [{ a: 'consolam', b: 'a tua vara e o teu cajado' }, { a: 'transborda', b: 'o meu cálice' }, { a: 'unges', b: 'tu' }, { a: 'habitarei', b: 'eu' }], answer: [0, 1, 2, 3], explanation: T('The verb ending and the plural show the subject of each.') },
  ],
};
